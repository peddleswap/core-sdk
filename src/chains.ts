import { defineChain } from "viem";
import { base as viemBase, bsc as viemBsc, sepolia as viemSepolia } from "viem/chains";

import { addresses, type SupportedChainId } from "./generated/addresses.js";

/**
 * The chains this package ships contracts for.
 *
 * Re-exported as viem `Chain` objects so a consumer can hand them straight to
 * `createPublicClient` or wagmi without restating an RPC URL or a currency.
 *
 * WHY THE RPC LIST IS ORDERED THE WAY IT IS
 *
 * Robinhood Chain has seven working public endpoints. The order below is not arbitrary and
 * not alphabetical: it is the order they placed when each was measured three times for
 * `eth_getLogs` over a 5000-block range. Every one of them can serve `eth_call`; only some
 * can serve a log query that wide, and `robinhood.drpc.org` failed all three attempts.
 *
 * That matters here because it used to be first. Any consumer reading events -- which is
 * most of what an SDK gets used for beyond quoting -- would have had every log query fail
 * on the primary and only succeed on the fallback, turning one round trip into two. It is
 * last now.
 *
 * Two further endpoints were probed and are absent rather than ranked low: one answered a
 * JSON-RPC error, the other a bot-challenge page. A dead entry in a fallback list is not
 * free -- it is a timeout every consumer pays before moving on.
 *
 * A NOTE ON BLOCK NUMBERS, IF YOU INDEX THIS CHAIN
 *
 * On chain 4663 the `block.number` an EVM call observes is NOT in the same numbering space
 * as `eth_blockNumber` and `eth_getLogs` -- they sit roughly 35 million apart. Range your
 * log queries against `eth_blockNumber`, never against a block number read from inside a
 * contract. `deploymentBlock` below is in the `eth_blockNumber` space, which is the one
 * you want for a backfill.
 */
export const robinhood = defineChain({
  id: 4663,
  name: "Robinhood Chain",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: {
      http: [
        "https://rpc.mainnet.chain.robinhood.com",
        "https://rpc-robinhood.blockmachine.io",
        "https://robinhood.api.pocket.network",
        "https://robinhood.rpc.blxrbdn.com",
        "https://robinhood-rpc.publicnode.com",
        "https://robinhood.drpc.org",
      ],
    },
  },
  // Etherscan is Robinhood Chain's official explorer (Etherscan's own chain list: 4663,
  // robin.etherscan.io). Blockscout also indexes the chain and stays listed.
  blockExplorers: {
    default: { name: "Etherscan", url: "https://robin.etherscan.io", apiUrl: "https://api.etherscan.io/v2/api?chainid=4663" },
    blockscout: { name: "Blockscout", url: "https://robinhoodchain.blockscout.com" },
  },
  contracts: {
    /**
     * Canonical Multicall3, confirmed deployed at the usual address on this chain --
     * `eth_getCode` returns 7618 bytes and `getBlockNumber()` answers.
     *
     * Declaring it is not cosmetic. viem only batches `readContract` calls through
     * multicall when the chain object says where multicall lives; without this, a
     * consumer reading twenty pools pays twenty round trips instead of one, and nothing
     * warns them. viem's own `sepolia` carries this, so omitting it here would have made
     * mainnet quietly slower than the testnet.
     *
     * `blockCreated` is deliberately absent rather than guessed. It is optional, and it
     * only matters for historical reads at blocks before the contract existed. Finding it
     * needs an archive node or the explorer's API -- the public endpoints here are not
     * archival, and the explorer is behind a bot challenge. A wrong number would be worse
     * than none: viem would skip batching for a range where multicall was in fact
     * available, or batch into a block where it was not.
     *
     * WATCH OUT: `getBlockNumber()` on this contract returns the EVM's `block.number`,
     * which on chain 4663 is a different numbering space from `eth_blockNumber` -- 25.9M
     * against 61.0M when this was written. That is not a bug in multicall.
     */
    multicall3: { address: "0xcA11bde05977b3631167028862bE2a173976CA11" },
  },
  testnet: false,
});

/**
 * Sepolia, with working RPC endpoints.
 *
 * This started as a plain re-export of viem's `sepolia`, which was wrong in a way that
 * only showed up under load: viem's default transport for it is
 * `https://11155111.rpc.thirdweb.com`, a public-good endpoint that answers 429 after a
 * handful of calls. The README's own quick-start example hit the limit. Everything else
 * about viem's definition is right, so only `rpcUrls` is replaced.
 *
 * All three below answered `eth_chainId` with 11155111 immediately before being written
 * here, which is this project's standing rule for an RPC list. The list is short because
 * short is what is true: of the four endpoints `api/src/lib/rpcs.ts` carries for Sepolia,
 * three are now dead or paywalled -- `sepolia.drpc.org` answers "chain is not available
 * on free plan", `1rpc.io/sepolia` reports its usage limit, and `rpc.sepolia.org` 404s.
 * Six further candidates were probed and are absent because they failed, not because they
 * were overlooked: blastapi 403s, omniatech 521s, and unifra, rockx and subquery do not
 * resolve.
 *
 * thirdweb is last on purpose -- this hostname answers where viem's does not, but it is
 * the same provider and the same rate limit is presumably behind it.
 *
 * `sepolia.gateway.tenderly.co` was here and is gone. It answered when this list was
 * written and failed three consecutive probes a few hours later, which is the whole reason
 * the rule is "probe before writing, and probe again before trusting": an endpoint that
 * worked once is not an endpoint that works.
 */
export const sepolia = defineChain({
  ...viemSepolia,
  rpcUrls: {
    default: {
      http: [
        // publicnode dropped 2026-09-27: it answers `[]` for historical eth_getLogs ranges
        // that hold logs, so log scans silently miss events.
        // 0xrpc.io dropped 2026-11-28: the name no longer resolves. Tenderly and ethpandaops
        // serve 5,000-block log ranges and allow browser origins (checked that day).
        "https://sepolia.gateway.tenderly.co",
        "https://rpc.sepolia.ethpandaops.io",
        "https://sepolia.rpc.thirdweb.com",
      ],
    },
  },
});

/**
 * Base mainnet (8453) -- DEPLOYED 2026-09-27 at block 51852483, without the launchpad
 * (`tokenFactory`): token launches on Base run on the Peddles launch contracts
 * (`@peddles/sdk`), which this package does not cover.
 *
 * viem's own `base` is right apart from its RPC list, which is the single
 * `mainnet.base.org` -- and that endpoint caps `eth_getLogs` at 2,000 blocks. So only
 * `rpcUrls` is replaced, in the same order as `api/src/lib/rpcs.ts`. Every URL below
 * answered `eth_chainId` with 8453 three times out of three on 2026-09-24; `1rpc.io/base`
 * was probed and is absent because it answered -32001 "usage limit" every time. Only
 * publicnode served a 5000-block `eth_getLogs`; drpc and nodies refuse log ranges on
 * their free plans, so they are tail entries for `eth_call`.
 *
 * Multicall3 is viem's declaration, the canonical address -- confirmed to have code on
 * 8453 the same day.
 */
export const base = defineChain({
  ...viemBase,
  rpcUrls: {
    default: {
      http: [
        "https://base-rpc.publicnode.com",
        "https://mainnet.base.org",
        "https://base.drpc.org",
        "https://base-pokt.nodies.app",
      ],
    },
  },
});

/**
 * Arc mainnet (5042) -- DEPLOYED 2026-10-02, without the launchpad (`tokenFactory`).
 *
 * THE COIN IS USDC, IN TWO PRECISIONS
 *
 * Gas is paid in native USDC with 18 decimals. The same balance is also the ERC-20 at
 * 0x3600000000000000000000000000000000000000, where it has 6: one account read 5.090075
 * both ways on 2026-10-02. Trade and quote the ERC-20 like any other token, and never mix
 * the two precisions. PeddleSwap's app does exactly that: every route on Arc is
 * token-to-token.
 *
 * `addresses[5042].weth9` is PeddleSwap's own `WrappedNative` ("Wrapped USDC", WUSDC, 18
 * decimals), not a chain-provided contract: Arc's contract list says there is no wrapped
 * USDC, and the routers need a wrapped native as a constructor argument. It has WETH9's
 * functions and events (`weth9Abi` decodes it); its reverts are custom errors.
 *
 * Both endpoints answered `eth_chainId` with 5042 on 2026-10-02 and were used to verify
 * the deployment. `rpc.mainnet.arc.io` is the official one and rate-limits a burst.
 * `eth_getLogs` ranges are capped well below what Base and Robinhood Chain serve; page in
 * small ranges. Multicall3 is at the canonical address (code present, `getBlockNumber()`
 * answers).
 */
export const arc = defineChain({
  id: 5042,
  name: "Arc",
  nativeCurrency: { name: "USDC", symbol: "USDC", decimals: 18 },
  rpcUrls: {
    default: {
      http: ["https://rpc.mainnet.arc.io", "https://arc-rpc.publicnode.com"],
    },
  },
  blockExplorers: {
    default: { name: "Arc Explorer", url: "https://explorer.arc.io" },
    etherscan: { name: "Etherscan", url: "https://arc.etherscan.io" },
  },
  contracts: {
    multicall3: { address: "0xcA11bde05977b3631167028862bE2a173976CA11" },
  },
  testnet: false,
});

/**
 * Anubis Chain (6714) -- DEPLOYED 2026-11-05, without the launchpad (`tokenFactory`). viem
 * has no definition for it.
 *
 * Everything below was read that day on both endpoints, with the same answers.
 *
 * THE COIN IS DAI, AND IT MOVES ONLY AS A TOKEN
 *
 * Gas is paid in DAI. The same balance is the ERC-20 at
 * 0x83fd06F0846d9D90B3016bF670Efe2E0B11cDe14 (`symbol()` "DAI", `decimals()` 18):
 * `eth_getBalance` and `balanceOf` returned the same number for an account at one block.
 * Trade and quote that ERC-20 like any other token. PeddleSwap's app does exactly that:
 * every route on Anubis is token-to-token.
 *
 * Do NOT send native value on Anubis. A contract there sees no native balance (Multicall3's
 * `getEthBalance` answered 0 for an account holding 1.27 DAI), and a call carrying value
 * from that account failed with "insufficient funds for transfer". So the routers'
 * `...ETH` functions and `weth9.deposit()` have nothing to work with:
 * `addresses[6714].weth9` is the address the routers were constructed with ("Wrapped
 * Ether", not PeddleSwap's), its `totalSupply()` was 0, and it is not a route to anything.
 *
 * The lockers charge their fee in DAI as a token, not as value: `addresses[6714]` carries
 * `lockFeeToken`, which no other chain has. Approve the locker for `lockFee()` of it.
 *
 * OTHER THINGS THAT DIFFER
 *
 *   - Multicall3 is NOT at the canonical 0xcA11bde0... address -- `eth_getCode` there is
 *     empty. It lives at 0x2BaB3619..., which has code and answers `getChainId()` with
 *     6714. Declaring the canonical address would make every batched read revert.
 *   - `eth_getLogs` serves at most 5,000 blocks a call on both endpoints ("exceed maximum
 *     block range: 5000"), and refused `toBlock: "latest"`; page with block numbers.
 *   - Blocks are one second apart.
 *
 * `blockCreated` is omitted for the same reason as on `robinhood`: a guess is worse than
 * nothing.
 */
export const anubis = defineChain({
  id: 6714,
  name: "Anubis Chain",
  nativeCurrency: { name: "Dai", symbol: "DAI", decimals: 18 },
  rpcUrls: { default: { http: ["https://rpc.anubispace.org", "https://rpc1.anubispace.org"] } },
  blockExplorers: { default: { name: "Anubisscan", url: "https://anubisscan.io" } },
  contracts: {
    multicall3: { address: "0x2BaB36196519Ce9Cc31Bc4899FCBB8124A413b02" },
  },
  testnet: false,
});

/**
 * Gully Chain Testnet (485590) -- A TESTNET, DEPLOYED 2026-11-06, without the launchpad
 * (`tokenFactory`). An Arbitrum Orbit chain on Arbitrum Sepolia; viem has no definition for
 * it. Everything on it is test money, and the chain's docs say it may be reset.
 *
 * The name, coin and explorer are the chain's own registry entry
 * (docs.gullychain.xyz/chain.json). Read from the chain on 2026-11-06 on the second and
 * third endpoints below, with the same answers on both: `eth_chainId` 485590; the coin is
 * ETH, an ordinary native coin; `addresses[485590].weth9` is the chain's own WETH9 and is
 * at par (its `totalSupply()` equalled the ETH it held), so the routers' `...ETH`
 * functions, `deposit()` and `unwrapWETH9` work as on Base; Multicall3 is at the canonical
 * address (code present, `getChainId()` answers 485590). The lock fee is paid in ETH as
 * `msg.value`.
 *
 * THREE THINGS THAT DIFFER, IF YOU READ LOGS OR MEASURE TIME HERE
 *
 *   - A block is made only when there is a transaction. Over the chain's first 4,489
 *     blocks the median gap was 29 s, about one in four was ten minutes or more and the
 *     longest was 8 hours. A head that has not moved is normal: do not treat it as an
 *     outage, and do not use a count of blocks as a length of time.
 *   - `block.number` inside a contract is Ethereum Sepolia's block number, not this
 *     chain's: Multicall3's `getBlockNumber()` answered 12073544 when `eth_blockNumber`
 *     was 4487. Range log queries against `eth_blockNumber`; `deploymentBlock` is in that
 *     numbering. ArbSys (0x64) `arbBlockNumber()` gives this chain's number to a contract.
 *   - A log query whose `toBlock` is past the head is refused, not answered empty. Read
 *     the head first and stop at it. No range limit was reached on a chain this short;
 *     both endpoints served every log on it (3,960) in one call.
 *
 * THE ENDPOINTS
 *
 * The chain's three public ones (docs.gullychain.xyz, "Network reference"), with the
 * keyless gateway moved from second to last: it allows 25 requests a second, against 100
 * and 50 for the other two per the docs. The first is the canonical one. It could not be
 * reached from the network this was written on, and the chain's docs say some networks
 * filter hostnames beginning `testnet-`, so a client built with `http()` alone, which uses
 * only the first, may fail where the second answers. Use viem's `fallback` over all three.
 * `rpc.gullychain.xyz` is absent on purpose: the docs reserve it for the mainnet. There
 * is no WebSocket endpoint.
 *
 * `blockCreated` is omitted for the same reason as on `robinhood`.
 */
export const gully = defineChain({
  id: 485590,
  name: "Gully Chain Testnet",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: {
      http: [
        "https://testnet-rpc.gullychain.xyz",
        "https://rpc2.gullychain.xyz",
        "https://rpc.gullyrpc.xyz/gullychain/evm/485590",
      ],
    },
  },
  blockExplorers: {
    default: { name: "Gully Chain Testnet Explorer", url: "https://testnet.gullyscan.xyz" },
  },
  contracts: {
    multicall3: { address: "0xcA11bde05977b3631167028862bE2a173976CA11" },
  },
  testnet: true,
});

/**
 * Kinetiq Elysium mainnet (99901) -- deployed 2026-11-28 (contracts/deployments/99901.json).
 * viem (2.56.3, the version this repo installs) ships no definition for it.
 *
 * An Arbitrum Orbit L2 that settles to HyperEVM (999). Checked live on 2026-11-28 through
 * https://rpc.elysium.kinetiq.xyz, the chain's public endpoint (its docs send production
 * traffic to Alchemy, which needs a key):
 *
 *   - `eth_chainId` returns 0x1863d = 99901, `net_version` 99901; the client is nitro.
 *   - The native coin is HYPE, 18 decimals (the chain's docs; chainlist.org and
 *     chainid.network agree). Its wrapped form is WHYPE `0xbA87…5E81`, which wraps and
 *     unwraps 1:1 (deposit then withdraw, simulated with `eth_call`).
 *   - Multicall3 is at the canonical address, 3,808 bytes of code.
 *   - `block.number` inside a contract is HyperEVM's, as on any Orbit chain. Use
 *     `eth_blockNumber`'s numbering for logs.
 *
 * Not Elysium 1339 (PYR), which this package registered under the same export name from
 * 2026-11-05 and which was dropped on 2026-11-28 (its RPC did not answer; the owner chose
 * Kinetiq Elysium). 1339 never had addresses here.
 */
export const elysium = defineChain({
  id: 99901,
  name: "Elysium",
  nativeCurrency: { name: "HYPE", symbol: "HYPE", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://rpc.elysium.kinetiq.xyz"] },
  },
  // Address pages are at the site root (the chain's contract list links elysium.kinetiq.xyz/address/0x...,
  // and chainid.network files this base URL as EIP-3091); /explorer is only the front page.
  blockExplorers: { default: { name: "Elysium Explorer", url: "https://elysium.kinetiq.xyz" } },
  contracts: {
    multicall3: { address: "0xcA11bde05977b3631167028862bE2a173976CA11" },
  },
  testnet: false,
});

/**
 * BNB Chain (56) -- DEPLOYED 2026-11-28 (contracts/deployments/56.json), without the
 * launchpad (`tokenFactory`).
 *
 * viem's own `bsc` is right apart from its RPC list (id 56, BNB with 18 decimals, BscScan,
 * Multicall3 at the canonical address: 3,808 bytes of code there, read on two endpoints), so
 * only `rpcUrls` is replaced. The gas coin is BNB, an ordinary native coin:
 * `addresses[56].weth9` is WBNB `0xbb4C…095c` ("Wrapped BNB", 18 decimals), which wraps and
 * unwraps 1:1 (deposit then withdraw, simulated with `eth_call`), so the routers' `...ETH`
 * functions work as on Base. The lock fee is paid in BNB as `msg.value`.
 *
 * WATCH THE DECIMALS: USDT (`0x55d3…7955`) and USDC (`0x8AC7…580d`) both answer
 * `decimals()` 18 on BNB Chain, not the 6 they have on most chains (read on two endpoints).
 *
 * THE ENDPOINTS, AND LOGS
 *
 * All three answered `eth_chainId` 0x38 and an `eth_call` on 2026-11-28. Only the first
 * serves `eth_getLogs` (1,000 and 5,000 blocks below the head, same rows as a second
 * provider); the two `bsc-dataseed` hosts answer -32005 "limit exceeded" to any log range,
 * so they are tail entries for calls. publicnode refuses older history without a token
 * ("Archive requests require a personal token"), and a block is about 0.45 s here: to read
 * logs from `deploymentBlock` onwards, use an endpoint of your own.
 */
export const bsc = defineChain({
  ...viemBsc,
  rpcUrls: {
    default: {
      http: [
        "https://bsc-rpc.publicnode.com",
        "https://bsc-dataseed.bnbchain.org",
        "https://bsc-dataseed1.defibit.io",
      ],
    },
  },
});

/**
 * Every chain this package knows, keyed by id -- deployed or registered.
 *
 * This can be a SUPERSET of the chains in `addresses`: a chain is registered here before its
 * contracts are, as Anubis (6714) was until 2026-11-05 and Kinetiq Elysium (99901) until
 * 2026-11-28. Having a viem definition says nothing about whether
 * PeddleSwap is deployed there; `isSupportedChain` is the question to ask for that.
 *
 * Two of them are testnets, Sepolia (11155111) and Gully Chain Testnet (485590), and say
 * so in their own `testnet` field.
 */
export const chains = {
  4663: robinhood,
  11155111: sepolia,
  8453: base,
  5042: arc,
  6714: anubis,
  485590: gully,
  99901: elysium,
  56: bsc,
} as const;

/**
 * The block each deployment landed in, for backfilling logs.
 *
 * Starting a backfill from block 0 on Robinhood Chain means scanning 61 million blocks
 * that provably contain nothing of ours, so this is the number to start from. It is in the
 * `eth_blockNumber` space -- see the note on `robinhood` above, which is a real trap on
 * this chain and has cost this project a wrong value in a committed file once already.
 *
 * WHY SEPOLIA'S NUMBER IS NOT THE ONE IN THE DEPLOYMENT RECORD
 *
 * `contracts/deployments/11155111.json` says 11672286. Every contract this package ships
 * for Sepolia was created at 11680694 or later -- verified against the broadcast receipts
 * in `contracts/broadcast/Deploy.s.sol/11155111/`, which record the block of each CREATE.
 *
 * 11672286 is the creation block of `lockerERC721Legacy`, the superseded locker. The
 * record carries it forward on purpose: the indexer has to reach that contract's events,
 * because it still holds assets and there is no admin unlock. So the record is right for
 * the record's job.
 *
 * It is the wrong number *here*, because this package deliberately does not publish
 * superseded addresses -- a start block chosen to cover a contract we do not ship is
 * 8,408 blocks of guaranteed-empty scanning for every consumer. The error was in the safe
 * direction, which is why it survived review: too early wastes time, too late loses
 * events. Corrected rather than left, since "safe" is not the same as "right".
 */
export const deploymentBlock = {
  4663: 61044184n,
  11155111: 11680694n,
  // The first CREATE in contracts/broadcast/Deploy.s.sol/8453/run-latest.json. The
  // record's deployBlock (51852483) is the block the script read before broadcasting.
  8453: 51852486n,
  // The first CREATE in contracts/broadcast/Deploy.s.sol/5042/run-latest.json (the record's
  // deployBlock is 23924352). The wrapped native was deployed separately, at 23924175.
  5042: 23924361n,
  // The first CREATE in contracts/broadcast/Deploy.s.sol/6714/run-latest.json, the V2
  // factory (the record's deployBlock is 18380937). Both endpoints showed no code at the
  // factory's address one block earlier and its code at this one.
  6714: 18380948n,
  // The first CREATE in contracts/broadcast/Deploy.s.sol/485590/run-latest.json, the V2
  // factory (the record's deployBlock is 4462, the block before, in which the treasury
  // Safe was made). Two endpoints showed no code at the factory's address at 4462 and its
  // code at this one. This is the chain's own block number, the one `eth_getLogs` takes,
  // not the `block.number` a contract sees there.
  485590: 4463n,
  // The first CREATE in contracts/broadcast/Deploy.s.sol/99901/run-latest.json, the V2
  // factory (the record's deployBlock is 12498620, read before the broadcast). The chain's
  // public endpoint, the only one reachable, showed no code at the factory's address at
  // 12498730 and its code at this one (2026-11-29). The chain's own block number, as on Gully.
  99901: 12498731n,
  // The first CREATE in contracts/broadcast/Deploy.s.sol/56/run-latest.json, the V2 factory
  // (the record's deployBlock is 136324000, read before the broadcast). Its timestamp is
  // 2026-11-29 00:09:42 UTC, on two endpoints.
  56: 136324011n,
  // `satisfies` is the reminder: when a regenerate adds a chain to `addresses`, this stops
  // compiling until its block is added.
  // Take it from the broadcast receipts, not blindly from the record's `deployBlock`.
} as const satisfies Record<SupportedChainId, bigint>;

/**
 * Every chain id this package ships addresses for, as a value you can iterate.
 *
 * Derived from the generated `addresses` rather than written out, so a chain that is only
 * registered (see `chains`) is not in it, and a newly deployed one joins it on the next
 * `npm run gen` with no edit here.
 */
export const supportedChainIds: readonly SupportedChainId[] = Object.keys(addresses)
  .map(Number)
  .sort((a, b) => a - b) as SupportedChainId[];

/**
 * Narrow a plain `number` to a chain this package supports.
 *
 * This is the on-ramp the per-chain address typing needs in order to be worth having.
 * `addresses` is keyed by literal chain id so that `addresses[4663].limitOrders` is a
 * compile error rather than an undefined that becomes a transaction to the zero address.
 * The cost is that `addresses[chainId]` does not compile when `chainId: number` -- which
 * is exactly what `useChainId()` and every wallet event hand you.
 *
 * Without a guard the obvious move is `addresses[chainId as SupportedChainId]`, and that
 * cast puts back precisely the hole the typing closed: on an unsupported chain it yields
 * `undefined` and the next property read throws, or worse, spreads into a call as a zero
 * address. So the guard ships, and the README points at it.
 *
 *     if (!isSupportedChain(chainId)) return null;
 *     const router = addresses[chainId].swapRouter02;   // narrowed, no cast
 */
export function isSupportedChain(chainId: number): chainId is SupportedChainId {
  return (supportedChainIds as readonly number[]).includes(chainId);
}
