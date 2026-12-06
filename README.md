<a href="https://peddleswap.xyz">
  <img src="https://raw.githubusercontent.com/peddleswap/core-sdk/main/assets/og.png" alt="PeddleSwap TypeScript SDK" width="100%" />
</a>

<h3 align="center">Swap. Earn. Lock.</h3>

<p align="center">
  The official TypeScript SDK for <a href="https://peddleswap.xyz">PeddleSwap</a>: every address, ABI and chain definition you need to build on it.<br/>
  Live on <b>Robinhood Chain</b>, <b>Base</b>, <b>Arc</b> and <b>Anubis Chain</b>.
</p>

<p align="center">
  <a href="https://peddleswap.xyz"><b>Open the app</b></a> ·
  <a href="https://docs.peddleswap.xyz">Docs</a> ·
  <a href="https://docs.peddleswap.xyz/contracts">Contracts</a> ·
  <a href="https://testnet.peddleswap.xyz">Testnet</a> ·
  <a href="https://peddleswap.xyz/brand">Brand kit</a> ·
  <a href="https://github.com/peddleswap/core-sdk/blob/main/CLAUDE-PROMPT.md">Integrate with Claude</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@peddleswap/sdk"><img alt="npm" src="https://img.shields.io/npm/v/@peddleswap/sdk?style=flat-square&labelColor=000000&color=c4f44a&label=npm" /></a>
  <a href="https://docs.peddleswap.xyz/robinhood-chain"><img alt="Live on Robinhood Chain" src="https://img.shields.io/badge/live-Robinhood%20Chain-c4f44a?style=flat-square&labelColor=000000" /></a>
  <a href="https://docs.peddleswap.xyz/base"><img alt="Live on Base" src="https://img.shields.io/badge/live-Base-c4f44a?style=flat-square&labelColor=000000" /></a>
  <a href="https://docs.peddleswap.xyz/arc"><img alt="Live on Arc" src="https://img.shields.io/badge/live-Arc-c4f44a?style=flat-square&labelColor=000000" /></a>
  <a href="https://docs.peddleswap.xyz/contracts"><img alt="Contracts verified" src="https://img.shields.io/badge/contracts-verified-c4f44a?style=flat-square&labelColor=000000" /></a>
  <a href="https://github.com/peddleswap/core-sdk/blob/main/LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-c4f44a?style=flat-square&labelColor=000000" /></a>
</p>

---

```sh
npm install @peddleswap/sdk viem
```

## What you can build

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://peddleswap.xyz/swap">Swap</a></h3>
      Quote and route trades across every V2 and V3 pool.<br/>
      <code>swapRouter02</code> · <code>quoterV2</code> · <code>mixedRouteQuoter</code> · <code>v2Router</code>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://peddleswap.xyz/pools">Pools</a></h3>
      V2 pairs and V3 concentrated liquidity, with dynamic fees on V3.<br/>
      <code>v2Factory</code> · <code>v3Factory</code> · <code>positionManager</code> · <code>dynamicFeeModule</code>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://peddleswap.xyz/locker">Locker</a></h3>
      Lock tokens, LP tokens or V3 positions until a date, with a public proof.<br/>
      <code>lockerERC20</code> · <code>lockerERC721</code> · <code>v3FeeAdapter</code>
    </td>
    <td width="50%" valign="top">
      <h3>Limit orders and fees</h3>
      Limit orders on every chain, and swap fee routing. New token launches run on the Peddles launch contracts
      (<a href="https://www.npmjs.com/package/@peddles/sdk"><code>@peddles/sdk</code></a>); <code>tokenFactory</code> is PeddleSwap's earlier, retired launchpad.<br/>
      <code>limitOrders</code> · <code>feeRouter</code>
    </td>
  </tr>
</table>

## Deployments

| Chain | Id | Deployed at block | Explorer |
|---|---|---|---|
| Robinhood Chain | `4663` | `61044184` | [robin.etherscan.io](https://robin.etherscan.io) |
| Base | `8453` | `51852486` | [basescan.org](https://basescan.org) |
| Arc | `5042` | `23924361` | [arc.etherscan.io](https://arc.etherscan.io) |
| Anubis Chain | `6714` | `18380948` | [anubisscan.io](https://anubisscan.io) |
| BNB Chain | `56` | `136324011` | [bscscan.com](https://bscscan.com) |
| Kinetiq Elysium | `99901` | `12498731` | [elysium.kinetiq.xyz](https://elysium.kinetiq.xyz) |
| Sepolia (testnet) | `11155111` | `11680694` | [sepolia.etherscan.io](https://sepolia.etherscan.io) |
| Gully Chain Testnet (testnet) | `485590` | `4463` | [testnet.gullyscan.xyz](https://testnet.gullyscan.xyz) |

Everything is generated from the contracts repo's own build output — addresses from the
deploy broadcast's record, ABIs from solc, CREATE2 init code hashes from the deployed
creation bytecode. Nothing is transcribed by hand, so nothing here can drift from the
chain without the build failing.

```sh
npm install @peddleswap/sdk viem
```

`viem` is a peer dependency; bring your own so you don't end up with two copies.

Eight chains ship addresses: Robinhood Chain (`4663`), Base (`8453`), Arc (`5042`), Anubis
Chain (`6714`), BNB Chain (`56`), Kinetiq Elysium (`99901`) and two testnets, Sepolia
(`11155111`) and Gully Chain Testnet (`485590`). `tokenFactory` (Robinhood Chain and Sepolia only) is PeddleSwap's earlier launchpad and is
retired: token launches now run on the Peddles launch contracts (`@peddles/sdk`).

On Arc the gas coin is USDC (18 decimals natively) and the same balance is the ERC-20 at
`0x3600000000000000000000000000000000000000` (6 decimals): trade the ERC-20, and never mix
the two precisions. `addresses[5042].weth9` is PeddleSwap's own wrapped USDC, because Arc
ships none.

On Anubis Chain the gas coin is DAI, and the same balance is the ERC-20 at
`0x83fd06F0846d9D90B3016bF670Efe2E0B11cDe14` (18 decimals). Three things follow, each read
from the chain on 2026-11-05:

- **Trade DAI as the token, and send no native value.** A call carrying value from an
  account that holds DAI fails with "insufficient funds for transfer", so the routers'
  `...ETH` functions and `weth9.deposit()` cannot be used there. `addresses[6714].weth9` is
  only the address the routers were built with; nothing is paired against it.
- **The lock fee is paid in DAI as a token.** `addresses[6714].lockFeeToken` is that token
  (no other chain has the key, because everywhere else the fee is native value): approve
  the locker for `lockFee()` of it, using `lockFeeTokenAbi`.
- **Page logs in block numbers, 5,000 at a time.** Both endpoints refuse a wider
  `eth_getLogs`, and refuse `toBlock: "latest"`.

Its Multicall3 is not at the usual address; `chains[6714]` declares the right one.

Gully Chain Testnet is a testnet: everything on it is test money, and its docs say it may
be reset. Gas is ETH and `addresses[485590].weth9` is the chain's own WETH9, so it is used
like Base. If you index it or measure time on it, see
[Indexing Gully Chain Testnet](#indexing-gully-chain-testnet) first.

BNB Chain (`56`, gas in BNB) and Kinetiq Elysium (`99901`, gas in HYPE) were deployed on
2026-11-28 and ship from **0.2.2**: `addresses[56]` and `addresses[99901]` carry their
contracts, `isSupportedChain` returns `true` for both, and `bsc` is a new export. The gas
coin is an ordinary native coin on both, wrapped 1:1 by `weth9` (WBNB on BNB Chain, WHYPE on
Elysium), so they are used like Base. Two things to know:

- **USDT and USDC have 18 decimals on BNB Chain**, not 6. Read `decimals()`, never assume it.
- **Logs from the deploy block need your own endpoint on BNB Chain.** Of the public
  endpoints in `chains[56]`, only the first serves `eth_getLogs`, and only for recent blocks.

Why a minor version: up to 0.1.4, `chains` and `elysium` named a different chain, Elysium
`1339` (PYR), which never had addresses here and was dropped on 2026-11-28. From 0.2.2
`elysium` is Kinetiq Elysium (`99901`).

## Integrating with Claude

[`CLAUDE-PROMPT.md`](https://github.com/peddleswap/core-sdk/blob/main/CLAUDE-PROMPT.md) is a ready-made prompt: paste it into Claude with
one line describing what you are building, and it integrates PeddleSwap across every
deployed chain, with the PeddleSwap-specific traps (the V3 pool deployer, per-chain
contracts, the locker fee) already covered.

## Quick start

```ts
import { createPublicClient, http } from "viem";
import { addresses, chains, quoterV2Abi } from "@peddleswap/sdk";

const client = createPublicClient({ chain: chains[4663], transport: http() });

const { result } = await client.simulateContract({
  address: addresses[4663].quoterV2,
  abi: quoterV2Abi,
  functionName: "quoteExactInputSingle",
  args: [{
    tokenIn: addresses[4663].weth9,
    tokenOut: "0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168", // USDG
    amountIn: 10n ** 18n,
    fee: 3000,
    sqrtPriceLimitX96: 0n,
  }],
});
```

`QuoterV2` reverts to return its answer, so it is called with `simulateContract`, not
`readContract`. That is Uniswap's design, not a quirk of this package.

## Pool addresses

Pool addresses are pure functions of the tokens and the fee, so compute them instead of
asking the chain. This works for a pool that does not exist yet, which is what you need
when quoting a first deposit.

```ts
import { computeV3PoolAddress, computeV2PairAddress, FEE_TIERS } from "@peddleswap/sdk";

computeV3PoolAddress(4663, tokenA, tokenB, 3000); // argument order does not matter
computeV2PairAddress(4663, tokenA, tokenB);
```

### If you are deriving addresses yourself, read this

**PeddleSwap V3 salts its pools against the pool deployer, not the factory.** The factory
would exceed the contract size limit if it carried the pool creation code, so a separate
`PeddleSwapV3PoolDeployer` does the deploying. Upstream Uniswap V3 uses the factory, and
so does every tutorial and helper library you will find.

Using the factory does not throw. You get a well-formed address that no contract was ever
deployed to, and the failure shows up much later as reads returning zeroes or a swap
reverting for no visible reason. `computeV3PoolAddress` handles this; the raw pieces are
exported if you need them:

```ts
import { addresses, initCodeHashes } from "@peddleswap/sdk";

addresses[4663].v3PoolDeployer; // the CREATE2 deployer for V3 pools
addresses[4663].v3Factory;      // NOT the CREATE2 deployer
initCodeHashes.v3Pool;          // keccak256 of the pool creation bytecode
```

V2 is the ordinary case: its factory deploys its own pairs, so pairs salt against
`v2Factory` with `initCodeHashes.v2Pair`.

The V3 salt is `abi.encode(token0, token1, fee)` — padded, 96 bytes. The V2 salt is
`abi.encodePacked(token0, token1)` — 40 bytes. They are not interchangeable.

## Fee tiers

All four are enabled on every chain, verified against the live factories:

| Fee | Tier | Tick spacing |
|---|---|---|
| `100` | 0.01% | 1 |
| `500` | 0.05% | 10 |
| `3000` | 0.30% | 60 |
| `10000` | 1.00% | 200 |

```ts
import { FEE_TIERS, tickSpacings } from "@peddleswap/sdk";
```

## Contracts that exist on one chain and not the other

The deployments are not identical, and the address map is typed per chain to match.
Limit orders are on every chain; the retired launchpad (`tokenFactory`) is on Robinhood Chain
and Sepolia; the launchpad fee splitter is on Sepolia only; `lockFeeToken` is on Anubis only:

```ts
addresses[4663].limitOrders;  // fine
addresses[4663].launchpadFee; // compile error — not deployed there
addresses[8453].tokenFactory; // compile error — Base launches run on Peddles (@peddles/sdk)
```

That is deliberate. A flat `Record<string, Address>` would let the second line compile and
hand back `undefined`, which in a transaction builder becomes an approval or a fill sent to
the zero address. Better a red squiggle than a lost transaction.

The catch is that `addresses[chainId]` does not compile when `chainId: number` — which is
exactly what `useChainId()` and every wallet event give you. Narrow it rather than casting:

```ts
import { addresses, isSupportedChain } from "@peddleswap/sdk";

if (!isSupportedChain(chainId)) return null;   // chainId is now 4663 | 8453 | 5042 | 6714 | 485590 | 11155111
const router = addresses[chainId].swapRouter02;
```

`addresses[chainId as SupportedChainId]` compiles too, and puts back the exact hole the
typing closed — on an unsupported chain it yields `undefined` and the next read throws.

Superseded contracts are **not** published here. Sepolia's deploy record keeps a
`lockerERC721Legacy` address, because the lockers have no proxy and no admin unlock by
design — a replaced locker keeps custody of what was locked in it forever, so that address
is the only record of where those assets are. It is omitted from this package because the
ABI shipped here does not decode it: that contract predates the `collectFeeBps` field, so
its `getLock` returns six words where `lockerERC721Abi` declares seven. Migration across a
supersession is application logic and needs an ABI this package cannot vouch for.

`lockerERC721V2` is different: it is a second ERC-721 locker that is current, not
superseded, and it is the same contract as `lockerERC721`, so it ships with
`lockerERC721V2Abi` (identical to `lockerERC721Abi`). Where a chain has one, new NFT locks
go to it, and locks already in `lockerERC721` stay there until withdrawn. Read both.

## Referral fees

Route trades through `PeddleReferralRouter` and the address you name as `referrer` is paid a
share of each trade's input (12 bps when deployed, never above `REFERRAL_MAX_FEE_BPS` = 50).
The trader approves the referral router. Chains gain the router one at a time, so look it up
at runtime:

```ts
import {
  Venue, addresses, encodeReferralSwap, referralRouterAbi, referralRouterAddress, v2RouterCall,
} from "@peddleswap/sdk";

const router = referralRouterAddress(chainId);
if (!router) throw new Error("no referral router on this chain yet");

// 1. What the router underneath may spend, at the live rate.
const [, budget] = await client.readContract({
  address: router, abi: referralRouterAbi, functionName: "quote", args: [amountIn, referrer],
});

// 2. The router call, spending `budget`. 3. The referral swap itself.
const routerCall = v2RouterCall({ budget, amountOutMin, path: [tokenIn, tokenOut], to: trader, deadline });
const { data, value } = encodeReferralSwap({
  venue: Venue.V2Router, tokenIn, amountIn, tokenOut, recipient: trader, referrer, routerCall,
});
await wallet.sendTransaction({ to: router, data, value });
```

`swapRouter02ExactInputSingle` builds the V3 equivalent for `Venue.SwapRouter02`. Pass
`NATIVE` (the zero address) as `tokenIn` or `tokenOut` for the chain's coin, except on Anubis
and Arc (`REFERRAL_NATIVE_REFUSED`), where the router refuses value and the coin trades as its
ERC-20.

The vesting factory, the farm factory and what they create ship as `vestingFactoryAbi`,
`vestingWalletAbi`, `farmFactoryAbi`, `farmDeployerAbi` and `farmAbi` (Synthetix
`StakingRewards`). Their addresses appear under `vestingFactory`, `farmFactory` and
`farmDeployer` on each chain once deployed there.

Multisend, single-token staking and V3 farms ship as `multisenderAbi`, `stakingFactoryAbi`,
`stakingDeployerAbi`, `stakingPoolAbi` (each pool is Synthetix `StakingRewards`) and `v3StakerAbi`
(Uniswap's `UniswapV3Staker` v1.0.2). Their addresses appear under `multisender`,
`stakingFactory`, `stakingDeployer` and `v3Staker` on each chain once deployed there. The V3
staker's `factory()` returns PeddleSwap's V3 pool deployer, not the V3 factory.

## Indexing Robinhood Chain

Two things will cost you a day if nobody tells you.

**`block.number` inside a contract is not the same numbering space as `eth_blockNumber`
and `eth_getLogs`.** They sit roughly 35 million apart on chain 4663. Range log queries
against `eth_blockNumber`; never against a block number read out of a contract.
`deploymentBlock[4663]` is in the `eth_blockNumber` space, which is the one you want for a
backfill.

**Not every public endpoint serves a wide `eth_getLogs`.** All seven in
`chains[4663].rpcUrls` answer `eth_call`; `robinhood.drpc.org` failed every attempt at a
5000-block log range when each was measured three times, so it is ordered last. The list
is in measured order, not alphabetical.

## Indexing Gully Chain Testnet

Three things, each read from the chain on 2026-11-06.

**A block is made only when there is a transaction.** Over the chain's first 4,489 blocks
the median gap between blocks was 29 seconds, about one gap in four was ten minutes or
more, and the longest was 8 hours. A head that has not moved is normal there. Do not use
it as a sign the endpoint is down, and do not count blocks to measure time: use the
blocks' timestamps.

**`block.number` inside a contract is Ethereum Sepolia's block number, not the chain's
own.** Multicall3's `getBlockNumber()` answered 12,073,544 when `eth_blockNumber` was
4,487. Range log queries against `eth_blockNumber`; `deploymentBlock[485590]` is in that
numbering.

**A log query that ends past the head is refused, not answered empty.** Read the head
first and pass it as `toBlock`. The whole chain fitted in one query when this was
written, so no range limit is known from measurement.

`chains[485590].rpcUrls` lists the canonical endpoint first. Some networks cannot reach
it (the chain's docs say some filter hostnames that begin `testnet-`), so build the
client with viem's `fallback` over the whole list rather than `http()` alone.

## What's exported

- `addresses`, `SupportedChainId`, `AddressesFor` — per-chain, typed
- `chains`, `robinhood`, `sepolia`, `base`, `arc`, `anubis`, `bsc`, `gully`, `elysium`, `deploymentBlock` —
  viem chain definitions
- `supportedChainIds`, `isSupportedChain` — narrowing a plain `number`
- `computeV3PoolAddress`, `computeV2PairAddress`, `sortTokens` — CREATE2 derivation
- `FEE_TIERS`, `tickSpacings`, `FeeAmount`
- `initCodeHashes`
- `encodeReferralSwap`, `referralQuote`, `referralRouterAddress`, `v2RouterCall`,
  `swapRouter02ExactInputSingle`, `Venue`, `NATIVE`, `REFERRAL_MAX_FEE_BPS`,
  `REFERRAL_NATIVE_REFUSED` — referral-router calldata
- 33 ABIs, each `as const` so viem infers argument and return types — one for **every**
  address the package ships, which is asserted by a test rather than left to judgement:
  `v2FactoryAbi`, `v2RouterAbi`, `v2PairAbi`, `v3FactoryAbi`, `v3PoolAbi`,
  `v3PoolDeployerAbi`, `swapRouterAbi`, `swapRouter02Abi`, `positionManagerAbi`,
  `quoterAbi`, `quoterV2Abi`, `mixedRouteQuoterAbi`, `tickLensAbi`, `tokenValidatorAbi`,
  `interfaceMulticallAbi`, `dynamicFeeModuleAbi`, `lockerERC20Abi`, `lockerERC721Abi`,
  `lockerERC721V2Abi`, `feeRouterAbi`, `tokenFactoryAbi`, `tokenDescriptorAbi`,
  `v3FeeAdapterAbi`, `limitOrdersAbi`, `launchpadFeeAbi`, `weth9Abi`, `lockFeeTokenAbi`,
  `referralRouterAbi`, `vestingFactoryAbi`, `vestingWalletAbi`, `farmFactoryAbi`,
  `farmDeployerAbi`, `farmAbi`

Reads batch through Multicall3 on every chain — the chain objects declare it, so viem
folds a page of pool reads into one round trip without any setup.

## Verification

All 20 mainnet contracts are verified on Sourcify:
`https://sourcify.dev/server/v2/contract/4663/<address>`.

## Where this code lives

This package is developed in the PeddleSwap monorepo (private) at `packages/sdk`, and
published here, in [`peddleswap/core-sdk`](https://github.com/peddleswap/core-sdk).

**If you are reading this in `core-sdk`, that is the mirror.** It is a read-only
projection, force-pushed on every change, so a commit made directly here is destroyed by
the next sync. Issues are welcome here; changes are made in the monorepo, where
`packages/sdk` sits next to the contracts it is generated from.

The split exists because of that generation. Addresses and ABIs are derived from
`contracts/`, which cannot be done from a standalone checkout — so the monorepo is the
source of truth, and the mirror is here so you can read, clone and `npm install` the
package without pulling a DEX, an indexer and a Next.js app alongside it.

`src/generated` is committed precisely so the mirror still builds, typechecks and tests on
its own.

## Development

```sh
npm install
npm run gen        # regenerate src/generated from ../../contracts
npm run gen:check  # regenerate and fail if anything moved (what CI runs)
npm run build
npm test
```

In the monorepo, `npm run gen` reads `../../contracts/out` and
`../../contracts/deployments`, so `forge build` must have been run in `contracts/` first.

In the mirror there is no `contracts/` and there cannot be. `npm run gen` detects that,
says so, and leaves the committed files alone; `npm test` reports **47 passed, 2 skipped**,
the two skips being the init-code-hash comparisons that have no Solidity to read. They are
skipped rather than passed, because a green result for a check that did not happen would
be a lie.

Release and mirroring instructions are in [PUBLISHING.md](https://github.com/peddleswap/core-sdk/blob/main/PUBLISHING.md).

### Adding a chain after its deploy

A chain that is registered before its deploy is listed in `CHAINS` in `scripts/generate.mjs`
with `pending: true` (Base went through these steps on 2026-09-27, Arc on 2026-10-02, Anubis
on 2026-11-05, Gully Chain Testnet on 2026-11-06, and Kinetiq Elysium and BNB Chain on
2026-11-28): a
missing `contracts/deployments/<id>.json` is skipped with a notice rather than failing the
build. Once the deploy has written that record, take `pending` off and:

1. `npm run gen` — the chain appears in `src/generated/addresses.ts` on its own, and
   `supportedChainIds` / `isSupportedChain` follow because they derive from it.
2. Add its entry to `deploymentBlock` in `src/chains.ts`. `npm run typecheck` fails until
   you do (`satisfies Record<SupportedChainId, bigint>`). Take the block of the earliest
   CREATE from `contracts/broadcast/Deploy.s.sol/<id>/`, not blindly the record's
   `deployBlock` — see the Sepolia note there for why the two can differ.
3. Update the chain lists asserted in `src/addresses.test.ts` ("ships every deployed chain", the
   `supportedChainIds` expectation, and the "registers Elysium" test), then `npm test`.
4. `npm run verify:live -- <id>` against the live chain, and `npm run gen:check`. It reads
   through the first endpoint in `chains[<id>].rpcUrls`; set `VERIFY_RPC_URL` to check
   through another one, or when the first cannot be reached from where you are.
5. Remove `pending: true` for that chain in `scripts/generate.mjs`, so a record that later
   goes missing fails the build instead of silently dropping the chain.
6. Update the chain table at the top of this README and the package description.

**Locker ABIs note.** `lockerERC20Abi` / `lockerERC721Abi` are generated from the current
sources, which added `feeToken()`, a `_feeToken` constructor argument and the
`NativeFeeNotAccepted` error. The lockers already deployed on `4663` and `11155111`
predate that: `feeToken()` reverts on them (checked 2026-09-24). Every other function in
the ABI is unchanged, so existing reads still decode; just do not call `feeToken()` on
those two chains.

`npm run verify:live` checks every shipped address against the live chain using the ABI
shipped for it, and asserts the cross-references agree — `v2Router.factory()` must equal
`addresses[id].v2Factory`, and so on for all nine periphery contracts. That is the check
that catches a deployment record listing a router from one deploy beside a factory from
another: both addresses hold real working contracts, every ABI matches, quotes still come
back, and they are quotes from a different exchange than the one you pointed at. 29 checks on
Robinhood Chain and 33 on Sepolia, all currently passing. It needs network access, so it is a command rather than
a test — a unit test that fails on a bad RPC minute teaches people to ignore failures.

The tests are cross-checks, not self-checks. `pool.test.ts` compares the derivation
against vectors produced by `contracts/script/PrintPoolAddresses.s.sol`, which mirrors the
Solidity the routers run. `initCodeHash.test.ts` reads the hardcoded constants back out of
`PeddleSwapV2Library.sol` and `PoolAddress.sol` and asserts the generated values still
match — so if the pair or pool bytecode ever moves without those literals being updated,
this package's build is what catches it.

## License

This package is MIT. The contracts it describes are not: per `docs/adr/0001-fork-strategy.md`
the V2 sources are GPL-3.0 and the V3 sources GPL-2.0-or-later, inherited from the Uniswap
code they fork.

The split is deliberate and follows the upstream precedent exactly — Uniswap publishes
`@uniswap/v3-sdk` under MIT against a BUSL-1.1 core, and `@uniswap/v2-sdk` under MIT
against a GPL-3.0 core. What ships here is an interface description (ABIs, addresses, and
CREATE2 arithmetic), not contract source, and it carries no compiled contract code. If you
vendor or modify the contracts themselves, their licenses govern that, not this one.
