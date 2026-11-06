/**
 * Check every shipped address against the live chain, using the ABI shipped for it.
 *
 * WHY THIS IS A SCRIPT AND NOT A TEST
 *
 * It needs network access. A unit test that fails when an RPC has a bad minute trains
 * people to ignore test failures, which costs more than this check earns. So it is a
 * command you run deliberately -- before publishing, and after any redeploy.
 *
 *     npm run build && node scripts/verify-live.mjs        # both chains
 *     npm run build && node scripts/verify-live.mjs 4663   # one chain
 *
 * Each chain is read through the first endpoint in its shipped list. `VERIFY_RPC_URL`
 * names another one, for a single chain: to check the same addresses through a second
 * endpoint, or because the first cannot be reached from this machine (Gully Chain
 * Testnet's canonical endpoint failed its TLS handshake from the network this was written
 * on, and answered from the production host). The chain id the endpoint reports is still
 * checked against the one asked for, so a wrong URL fails rather than verifying the wrong
 * chain.
 *
 *     VERIFY_RPC_URL=https://rpc2.gullychain.xyz node scripts/verify-live.mjs 485590
 *
 * WHAT IT ACTUALLY PROVES
 *
 * The generator guarantees the ABIs match the compiled artifacts. It cannot guarantee the
 * artifacts match what is at the addresses -- that would need a redeploy to go wrong, or a
 * deployment record to name the wrong address, and neither is hypothetical. Two things are
 * checked here that nothing offline can:
 *
 *  1. A distinctive read on each contract using the ABI this package ships for it. A
 *     mismatch either fails to encode or returns something undecodable.
 *
 *  2. The cross-references AGREE with the shipped addresses. Every periphery contract
 *     stores the factory it was constructed against, so `v2Router.factory()` must equal
 *     `addresses[id].v2Factory`. That is the check that catches a deployment record which
 *     lists a router from one deploy and a factory from another -- both addresses hold
 *     real, working contracts, every ABI matches, and quotes still come back. They are
 *     just quotes from a different exchange than the one being pointed at.
 */

import { createPublicClient, http } from "viem";

// Imported from the BUILT package, not from src: plain node cannot load TypeScript, and
// more to the point, dist is what gets published. Checking the sources would leave the
// bundler between the thing verified and the thing shipped. Run `npm run build` first.
import * as sdk from "../dist/index.js";

const { addresses, chains } = sdk;
/** The ABIs sit on the same namespace as everything else; PROBES looks them up by name. */
const abis = sdk;

/**
 * `[addressKey, abiName, functionName, expectedAddressKey?]`
 *
 * When the fourth element is present the returned value must equal that address in the
 * shipped map; otherwise the read only has to succeed.
 */
const PROBES = [
  ["v2Factory", "v2FactoryAbi", "feeToSetter"],
  ["v2Router", "v2RouterAbi", "factory", "v2Factory"],
  ["v2Router", "v2RouterAbi", "WETH", "weth9"],
  ["v3Factory", "v3FactoryAbi", "poolDeployer", "v3PoolDeployer"],
  ["swapRouter", "swapRouterAbi", "factory", "v3Factory"],
  ["swapRouter", "swapRouterAbi", "WETH9", "weth9"],
  ["swapRouter02", "swapRouter02Abi", "factoryV2", "v2Factory"],
  ["swapRouter02", "swapRouter02Abi", "factory", "v3Factory"],
  ["swapRouter02", "swapRouter02Abi", "positionManager", "positionManager"],
  ["positionManager", "positionManagerAbi", "factory", "v3Factory"],
  ["positionManager", "positionManagerAbi", "WETH9", "weth9"],
  ["quoter", "quoterAbi", "factory", "v3Factory"],
  ["quoterV2", "quoterV2Abi", "factory", "v3Factory"],
  ["mixedRouteQuoter", "mixedRouteQuoterAbi", "factory", "v3Factory"],
  ["tokenValidator", "tokenValidatorAbi", "factoryV2", "v2Factory"],
  ["tokenValidator", "tokenValidatorAbi", "positionManager", "positionManager"],
  ["dynamicFeeModule", "dynamicFeeModuleAbi", "factory", "v3Factory"],
  ["dynamicFeeModule", "dynamicFeeModuleAbi", "defaultFeeCap"],
  ["lockerERC20", "lockerERC20Abi", "lockFee"],
  ["lockerERC721", "lockerERC721Abi", "lockFee"],
  ["feeRouter", "feeRouterAbi", "owner"],
  ["tokenFactory", "tokenFactoryAbi", "allTokensLength"],
  // Sepolia-only. `skip` handles their absence on 4663 rather than this list branching.
  ["limitOrders", "limitOrdersAbi", "orderCount"],
  ["limitOrders", "limitOrdersAbi", "router", "swapRouter02"],
  // `factory()` here is the TOKEN factory, not the V3 factory -- this splitter sits on
  // launchpad token deployments. Asserting v3Factory failed, which is the cross-reference
  // check doing its job on a wrong assumption of mine rather than a bad deployment.
  ["launchpadFee", "launchpadFeeAbi", "factory", "tokenFactory"],
  ["launchpadFee", "launchpadFeeAbi", "launchFee"],
  // Both chains. v3PoolDeployer.factory() closes the loop the other way: the factory
  // names the deployer AND the deployer names the factory, so a mismatched pair of
  // addresses cannot pass both.
  ["v3PoolDeployer", "v3PoolDeployerAbi", "factory", "v3Factory"],
  ["weth9", "weth9Abi", "decimals"],
  ["weth9", "weth9Abi", "symbol"],
  // Anubis only: the token its lockers charge their fee in. Absent, and skipped, wherever
  // the fee is native value.
  ["lockFeeToken", "lockFeeTokenAbi", "symbol"],
  ["lockFeeToken", "lockFeeTokenAbi", "decimals"],
];

/** No zero-argument views to read, so the most that can be checked is that code exists. */
const CODE_ONLY = ["tickLens", "interfaceMulticall", "tokenDescriptor", "v3FeeAdapter"];

const requested = process.argv[2];
const chainIds = requested ? [Number(requested)] : Object.keys(addresses).map(Number);

/** One endpoint cannot stand in for several chains, so the override needs a chain named. */
const rpcOverride = process.env.VERIFY_RPC_URL || undefined;
if (rpcOverride && !requested) {
  console.error("VERIFY_RPC_URL is for one chain: name it, e.g. `node scripts/verify-live.mjs 485590`.");
  process.exit(1);
}

let failures = 0;

for (const id of chainIds) {
  const a = addresses[id];
  if (!a) {
    console.error(`no addresses for chain ${id}`);
    process.exitCode = 1;
    continue;
  }
  const client = createPublicClient({ chain: chains[id], transport: http(rpcOverride) });

  const live = await client.getChainId();
  console.log(`\n=== chain ${id} (${chains[id].name}) via ${rpcOverride ?? chains[id].rpcUrls.default.http[0]} ===`);
  if (live !== id) {
    console.log(`FAIL  endpoint reports chain ${live}, not ${id}`);
    failures++;
    continue;
  }

  let pass = 0;
  for (const [key, abiName, fn, expectKey] of PROBES) {
    const address = a[key];
    if (!address) {
      console.log(`skip  ${key.padEnd(17)} not deployed on ${id}`);
      continue;
    }
    try {
      const value = await client.readContract({ address, abi: abis[abiName], functionName: fn });
      if (expectKey) {
        const expected = a[expectKey];
        if (String(value).toLowerCase() !== String(expected).toLowerCase()) {
          console.log(`FAIL  ${key.padEnd(17)} ${fn}() = ${value}, expected ${expectKey} ${expected}`);
          failures++;
          continue;
        }
        console.log(`ok    ${key.padEnd(17)} ${fn}() == ${expectKey}`);
      } else {
        console.log(`ok    ${key.padEnd(17)} ${fn}() = ${value}`);
      }
      pass++;
    } catch (error) {
      console.log(`FAIL  ${key.padEnd(17)} ${fn}() -> ${String(error).split("\n")[0]}`);
      failures++;
    }
  }

  for (const key of CODE_ONLY) {
    const address = a[key];
    if (!address) continue;
    const code = await client.getCode({ address });
    if (code && code !== "0x") {
      console.log(`ok    ${key.padEnd(17)} has code`);
      pass++;
    } else {
      console.log(`FAIL  ${key.padEnd(17)} NO CODE at ${address}`);
      failures++;
    }
  }

  console.log(`${pass} passed`);
}

if (failures > 0) {
  console.error(`\n${failures} check(s) failed. Do not publish.`);
  process.exit(1);
}
console.log("\nall live checks passed");
