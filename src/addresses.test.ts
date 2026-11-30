import { getAddress, isAddress } from "viem";
import { describe, expect, it } from "vitest";

import * as abis from "./generated/abis.js";
import { chains, deploymentBlock, isSupportedChain, supportedChainIds } from "./chains.js";
import { addresses, type SupportedChainId } from "./generated/addresses.js";

/**
 * Shape checks on the generated address map.
 *
 * These are cheap and they guard the generator, not the deployment. Nothing here can
 * confirm an address holds the right contract -- only the chain can, and
 * `contracts/verification/` is where that lives. What these catch is a generator change
 * that quietly drops a chain, publishes a zero address, emits a lowercase address that
 * then fails a strict `Address` comparison somewhere downstream, or lets a superseded
 * contract back into the published set.
 */

const chainIds = Object.keys(addresses).map(Number) as SupportedChainId[];

/** Contracts a consumer can rely on being present on every supported chain. */
const UNIVERSAL = [
  "v2Factory",
  "v2Router",
  "v3Factory",
  "v3PoolDeployer",
  "swapRouter02",
  "positionManager",
  "quoterV2",
  "lockerERC20",
  "lockerERC721",
  "feeRouter",
  "weth9",
] as const;

/** PeddleSwap's own, retired token factory. Launches now run on Peddles (`@peddles/sdk`). */
const LAUNCHPAD_CHAINS = [4663, 11155111] as const;

describe("addresses", () => {
  it("ships every deployed chain", () => {
    // Numeric comparator, not the default: `sort()` stringifies, and as strings
    // "11155111" sorts before "4663". The same trap `sortTokens` exists to avoid.
    expect([...chainIds].sort((a, b) => a - b)).toEqual([56, 4663, 5042, 6714, 8453, 99901, 485590, 11155111]);
  });

  it.each(chainIds)("chain %i has every universal contract", (id) => {
    for (const key of UNIVERSAL) {
      expect(addresses[id], `${id} is missing ${key}`).toHaveProperty(key);
    }
  });

  it("has the launchpad exactly where PeddleSwap runs launches", () => {
    for (const id of chainIds) {
      const has = "tokenFactory" in addresses[id];
      expect(has, `${id} tokenFactory`).toBe((LAUNCHPAD_CHAINS as readonly number[]).includes(id));
    }
  });

  it.each(chainIds)("chain %i has only valid, checksummed, non-zero addresses", (id) => {
    for (const [key, value] of Object.entries(addresses[id])) {
      expect(isAddress(value), `${id}.${key} is not an address: ${value}`).toBe(true);
      // Checksummed, because consumers compare these to values read off the chain with
      // `===`. A lowercase entry here would mismatch a checksummed one from viem.
      expect(getAddress(value), `${id}.${key} is not checksummed`).toBe(value);
    }
  });

  it("publishes no superseded contract", () => {
    // The deploy record keeps `feeRouterLegacy` and `lockerERC721Legacy` so the assets
    // locked in them are never orphaned, but this package must not ship them: the ABI it
    // ships does not decode the older locker. See the note in scripts/generate.mjs.
    for (const id of chainIds) {
      expect(Object.keys(addresses[id]).filter((k) => /Legacy$/.test(k))).toEqual([]);
    }
  });

  it("publishes a V2 NFT locker only as a second, distinct locker", () => {
    // `lockerERC721V2` is where new NFT locks go once deployed; `lockerERC721` keeps the
    // locks it already holds. The same address under both keys would be a bad record.
    for (const id of chainIds) {
      const a = addresses[id] as Record<string, string>;
      if (!a.lockerERC721V2) continue;
      expect(a.lockerERC721V2.toLowerCase(), `${id}`).not.toBe(a.lockerERC721?.toLowerCase());
    }
  });

  it("gives every chain a viem definition and a deployment block", () => {
    for (const id of chainIds) {
      expect(chains[id].id).toBe(id);
      expect(chains[id].rpcUrls.default.http.length).toBeGreaterThan(0);
      expect(deploymentBlock[id]).toBeGreaterThan(0n);
    }
  });

  it("exports an ABI for every address it publishes", () => {
    // The invariant that replaced a judgement call. An earlier version shipped ABIs only
    // for contracts an integrator was assumed likely to call, and left six addresses with
    // no way to call them -- including `limitOrders`, which is the contract the per-chain
    // typing exists to protect, and `weth9`, where wrapping is the first thing anyone
    // does. A documented exception list needed the same upkeep and would have rotted
    // quietly, so it is asserted instead.
    const missing: string[] = [];
    for (const id of chainIds) {
      for (const key of Object.keys(addresses[id])) {
        if (!(`${key}Abi` in abis)) missing.push(`${id}.${key}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("starts each backfill at or before the earliest contract", () => {
    // Sepolia's deploy record says 11672286, which is the superseded locker's creation
    // block, carried forward on purpose so the indexer can still reach its events. Every
    // contract published here was created at 11680694 or later, verified against the
    // broadcast receipts. Too early only wastes a scan; too late silently loses events,
    // so this asserts the direction as well as the value.
    expect(deploymentBlock[11155111]).toBe(11680694n);
    expect(deploymentBlock[4663]).toBe(61044184n);
    expect(deploymentBlock[8453]).toBe(51852486n);
    expect(deploymentBlock[5042]).toBe(23924361n);
    // Anubis: the V2 factory, the first CREATE of the broadcast. The record says 18380937,
    // eleven blocks earlier, which is the block the script read before sending anything.
    expect(deploymentBlock[6714]).toBe(18380948n);
    // Gully Chain Testnet: the V2 factory, the first CREATE of the broadcast, one block
    // after the record's 4462. Small because the chain was twelve days old, not because
    // it is `block.number`, which there is Ethereum Sepolia's and in the millions.
    expect(deploymentBlock[485590]).toBe(4463n);
  });

  it("narrows a plain number through isSupportedChain", () => {
    // Without this guard the only way to use a chainId from useChainId() is a cast, and
    // `addresses[chainId as SupportedChainId]` puts back exactly the undefined this
    // package's typing exists to prevent.
    const fromWallet: number = 4663;
    expect(isSupportedChain(fromWallet)).toBe(true);
    expect(isSupportedChain(1)).toBe(false);
    expect(isSupportedChain(46630)).toBe(false);
    if (isSupportedChain(fromWallet)) {
      expect(addresses[fromWallet].swapRouter02).toMatch(/^0x[0-9a-fA-F]{40}$/);
    }
    expect([...supportedChainIds].sort((a, b) => a - b)).toEqual([56, 4663, 5042, 6714, 8453, 99901, 485590, 11155111]);
  });

  it("declares multicall3 so viem can batch", () => {
    // viem only batches readContract through multicall when the chain object says where
    // multicall lives. Robinhood Chain has it at the canonical address; omitting it made
    // twenty pool reads twenty round trips, with nothing to warn the caller.
    expect(chains[4663].contracts?.multicall3?.address).toBe(
      "0xcA11bde05977b3631167028862bE2a173976CA11",
    );
    expect(chains[11155111].contracts?.multicall3?.address).toBeDefined();
  });

  it("ships Anubis with DAI as the gas coin and its own Multicall3", () => {
    // Deployed 2026-11-05. Until then this test asserted the opposite: registered, with
    // no addresses.
    expect(chains[6714].id).toBe(6714);
    expect(isSupportedChain(6714)).toBe(true);
    expect(chains[6714].rpcUrls.default.http).toEqual([
      "https://rpc.anubispace.org",
      "https://rpc1.anubispace.org",
    ]);
    // Anubis pays gas in DAI, and its Multicall3 is not at the canonical address.
    expect(chains[6714].nativeCurrency).toMatchObject({ symbol: "DAI", decimals: 18 });
    expect(chains[6714].contracts?.multicall3?.address).toBe(
      "0x2BaB36196519Ce9Cc31Bc4899FCBB8124A413b02",
    );
    expect(chains[8453].contracts?.multicall3?.address.toLowerCase()).toBe(
      "0xca11bde05977b3631167028862be2a173976ca11",
    );
    expect(addresses[6714]).toHaveProperty("limitOrders");
    expect(addresses[6714]).not.toHaveProperty("tokenFactory");
    expect(addresses[6714]).not.toHaveProperty("launchpadFee");
  });

  it("names the token Anubis's lockers charge their fee in, and on no other chain", () => {
    // DAI, the gas coin, as the ERC-20 it also is: native value cannot be sent on Anubis,
    // so the lockers take the fee as a token. Everywhere else the fee is native value and
    // the key is absent, which the per-chain typing turns into a compile error.
    expect(addresses[6714].lockFeeToken).toBe("0x83fd06F0846d9D90B3016bF670Efe2E0B11cDe14");
    for (const id of chainIds) {
      expect("lockFeeToken" in addresses[id], `${id} lockFeeToken`).toBe(id === 6714);
    }
    // It is not the wrapped native the routers were built with.
    expect(addresses[6714].weth9).not.toBe(addresses[6714].lockFeeToken);
    const names = abis.lockFeeTokenAbi.map((item) => ("name" in item ? item.name : ""));
    for (const fn of ["approve", "allowance", "balanceOf", "decimals", "symbol"]) {
      expect(names, fn).toContain(fn);
    }
  });

  it("ships Gully Chain Testnet as a testnet, with ETH as the gas coin", () => {
    // Deployed 2026-11-06, the second testnet after Sepolia.
    expect(chains[485590].id).toBe(485590);
    expect(isSupportedChain(485590)).toBe(true);
    expect(chains[485590].testnet).toBe(true);
    expect(chains[11155111].testnet).toBe(true);
    for (const id of [4663, 8453, 5042, 6714] as const) expect(chains[id].testnet, `${id}`).not.toBe(true);
    expect(chains[485590].nativeCurrency).toEqual({ name: "Ether", symbol: "ETH", decimals: 18 });
    // The canonical endpoint first, the rate-limited gateway last, and never the hostname
    // the chain keeps for its mainnet.
    expect(chains[485590].rpcUrls.default.http).toEqual([
      "https://testnet-rpc.gullychain.xyz",
      "https://rpc2.gullychain.xyz",
      "https://rpc.gullyrpc.xyz/gullychain/evm/485590",
    ]);
    expect(chains[485590].rpcUrls.default.http.map((u) => new URL(u).hostname)).not.toContain(
      "rpc.gullychain.xyz",
    );
    expect(chains[485590].contracts?.multicall3?.address).toBe(
      "0xcA11bde05977b3631167028862bE2a173976CA11",
    );
    // The chain's own WETH9, at par with ETH, and the fee is native value: no fee token.
    expect(addresses[485590].weth9).toBe("0x26aCCCb2e98ca9e067E58668Aa3B101beF432754");
    expect(addresses[485590]).toHaveProperty("limitOrders");
    expect(addresses[485590]).not.toHaveProperty("lockFeeToken");
    expect(addresses[485590]).not.toHaveProperty("tokenFactory");
    expect(addresses[485590]).not.toHaveProperty("launchpadFee");
  });

  it("ships Kinetiq Elysium (99901), and Elysium 1339 not at all", () => {
    // Deployed 2026-11-28 (contracts/deployments/99901.json).
    expect(chains[99901].id).toBe(99901);
    expect(isSupportedChain(99901)).toBe(true);
    expect(Object.keys(addresses).map(Number)).toContain(99901);
    // The V2 factory's block, from the broadcast receipts.
    expect(deploymentBlock[99901]).toBe(12498731n);
    expect(chains[99901].rpcUrls.default.http[0]).toBe("https://rpc.elysium.kinetiq.xyz");
    expect(chains[99901].nativeCurrency).toEqual({ name: "HYPE", symbol: "HYPE", decimals: 18 });
    // Read on 2026-11-28: 3,808 bytes of code at the canonical Multicall3 address.
    expect(chains[99901].contracts?.multicall3?.address).toBe("0xcA11bde05977b3631167028862bE2a173976CA11");
    // Elysium 1339 (PYR) was dropped the same day.
    expect(Object.keys(chains).map(Number)).not.toContain(1339);
  });

  it("ships BNB Chain (56) with WBNB as its wrapped native", () => {
    // Deployed 2026-11-28 (contracts/deployments/56.json).
    expect(chains[56].id).toBe(56);
    expect(isSupportedChain(56)).toBe(true);
    // The V2 factory's block, from the broadcast receipts.
    expect(deploymentBlock[56]).toBe(136324011n);
    expect(chains[56].nativeCurrency).toMatchObject({ symbol: "BNB", decimals: 18 });
    expect(chains[56].rpcUrls.default.http[0]).toBe("https://bsc-rpc.publicnode.com");
    expect(chains[56].blockExplorers?.default.url).toBe("https://bscscan.com");
    // Read on 2026-11-28 on two endpoints: 3,808 bytes of code at the canonical Multicall3 address.
    expect(chains[56].contracts?.multicall3?.address.toLowerCase()).toBe("0xca11bde05977b3631167028862be2a173976ca11");
    // WBNB: symbol() "WBNB", name() "Wrapped BNB", decimals() 18 on two endpoints.
    expect(addresses[56].weth9).toBe("0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c");
    // The fee is native value, and there is no launchpad.
    expect(addresses[56]).not.toHaveProperty("lockFeeToken");
    expect(addresses[56]).not.toHaveProperty("tokenFactory");
    expect(addresses[56]).not.toHaveProperty("launchpadFee");
    // The same deployer sent the same transactions from the same nonce on Kinetiq Elysium,
    // so every PeddleSwap contract from that first run has the same address on both; only the
    // wrapped native differs. The recurring-buys contracts (twap*) were deployed on 2026-11-30,
    // by which time the two nonces had moved apart, so those three differ.
    for (const [key, value] of Object.entries(addresses[56])) {
      if (key === "weth9" || key.startsWith("twap")) continue;
      expect((addresses[99901] as Record<string, string>)[key], key).toBe(value);
    }
    expect(addresses[99901].weth9).not.toBe(addresses[56].weth9);
  });

  it("keeps a contract off chains that do not have it", () => {
    // Sepolia carries `launchpadFee`; the mainnets do not. The per-chain object literals
    // make `addresses[4663].launchpadFee` a compile error rather than an undefined that
    // becomes a transaction to the zero address. This asserts the runtime half of that;
    // the type half is checked by `tsc` over this file.
    expect(addresses[11155111]).toHaveProperty("launchpadFee");
    expect(addresses[4663]).not.toHaveProperty("launchpadFee");
  });

  it("has a limit-order book on every chain since Robinhood Chain got one (2026-10-03)", () => {
    for (const id of [4663, 8453, 5042, 6714, 56, 99901, 485590, 11155111] as const) expect(addresses[id]).toHaveProperty("limitOrders");
  });

  it("ships Arc with its own wrapped native and USDC as the gas coin", () => {
    expect(isSupportedChain(5042)).toBe(true);
    expect(chains[5042].nativeCurrency).toMatchObject({ symbol: "USDC", decimals: 18 });
    expect(chains[5042].contracts?.multicall3?.address).toBe("0xcA11bde05977b3631167028862bE2a173976CA11");
    // PeddleSwap's WrappedNative, deployed 2026-10-02; Arc has no chain-provided wrapper.
    expect(addresses[5042].weth9).toBe("0x0482B678A56c65Bb96Aa82576d8B50a178a35613");
    expect(addresses[5042]).toHaveProperty("limitOrders");
    expect(addresses[5042]).not.toHaveProperty("tokenFactory");
  });
});
