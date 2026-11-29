/**
 * @peddleswap/sdk -- addresses, ABIs and chain definitions for PeddleSwap.
 *
 * Eight deployments ship here: Robinhood Chain mainnet (4663), Base (8453), Arc (5042),
 * Anubis Chain (6714), BNB Chain (56), Kinetiq Elysium (99901) and two testnets, Sepolia
 * (11155111) and Gully Chain Testnet (485590). Only Robinhood Chain and Sepolia have the
 * retired launchpad (`tokenFactory`): launches run on the Peddles launch contracts
 * (`@peddles/sdk`).
 * On Anubis the gas coin is DAI and moves only as a token: read the note on `anubis` in
 * `chains.ts` before sending anything there.
 * Gully Chain Testnet makes a block only when there is a transaction, and `block.number`
 * inside a contract there is not its own block number: read the note on `gully` before
 * indexing it.
 * On BNB Chain USDT and USDC have 18 decimals, and on Kinetiq Elysium the gas coin is HYPE:
 * read the notes on `bsc` and `elysium` in `chains.ts`.
 *
 * Everything under `./generated` is emitted by `scripts/generate.mjs` from the contracts
 * repo's own build output -- addresses from the deploy broadcast's record, ABIs from solc,
 * and the CREATE2 init code hashes from the deployed creation bytecode. None of it is
 * transcribed by hand, so none of it can drift from the chain without the build noticing.
 */

export { addresses, type SupportedChainId, type AddressesFor } from "./generated/addresses.js";
export { initCodeHashes } from "./generated/initCodeHashes.js";
export * from "./generated/abis.js";

export {
  anubis,
  arc,
  base,
  bsc,
  chains,
  deploymentBlock,
  elysium,
  gully,
  isSupportedChain,
  robinhood,
  sepolia,
  supportedChainIds,
} from "./chains.js";

export {
  FEE_TIERS,
  computeV2PairAddress,
  computeV3PoolAddress,
  sortTokens,
  tickSpacings,
  type FeeAmount,
} from "./pool.js";

export {
  NATIVE,
  REFERRAL_MAX_FEE_BPS,
  REFERRAL_NATIVE_REFUSED,
  Venue,
  encodeReferralSwap,
  referralQuote,
  referralRouterAddress,
  swapRouter02ExactInputSingle,
  v2RouterCall,
  type ExactInputSingleParams,
  type ReferralSwapParams,
  type V2RouterCallParams,
} from "./referral.js";
