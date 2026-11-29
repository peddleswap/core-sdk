import { encodeFunctionData, getAddress, type Address, type Hex } from "viem";

import { addresses } from "./generated/addresses.js";
import { referralRouterAbi } from "./generated/referralRouterAbi.js";
import { swapRouter02Abi } from "./generated/swapRouter02Abi.js";
import { v2RouterAbi } from "./generated/v2RouterAbi.js";

/**
 * Referral fees: earn a share of every trade your app, bot or site sends through PeddleSwap.
 *
 * `PeddleReferralRouter` takes the trader's input, keeps back the referral share (12 bps at
 * deployment, never more than `REFERRAL_MAX_FEE_BPS`), hands the rest to one of PeddleSwap's
 * two routers with calldata you built, pays the referrer, and returns anything unspent. The
 * trader approves the referral router, not the router underneath.
 *
 * The three steps:
 *
 *   1. `quote(amountIn, referrer)` on the referral router gives `budget`: the amount the
 *      router underneath may spend. `referralQuote` does the same arithmetic offline when
 *      you already know the rate.
 *   2. Build the router calldata with `budget` as the amount in: `v2RouterCall` or
 *      `swapRouter02ExactInputSingle`, or your own.
 *   3. Send `encodeReferralSwap(...)` to `referralRouterAddress(chainId)`, with `value` equal
 *      to `amountIn` when the input is the native coin and zero otherwise.
 *
 * On Anubis (6714) and Arc (5042) the referral router is deployed with `nativeAllowed` false
 * and refuses any call carrying value: trade the coin as its ERC-20 there, as the app does.
 */

/** The most the referral rate can ever be, in hundredths of a percent: 0.50%. A contract constant. */
export const REFERRAL_MAX_FEE_BPS = 50;

/** Passed as `tokenIn` or `tokenOut` to mean the chain's native coin. */
export const NATIVE = "0x0000000000000000000000000000000000000000" as const;

/** Which of PeddleSwap's routers the trade goes to: the contract's `Venue` enum. */
export const Venue = { V2Router: 0, SwapRouter02: 1 } as const;
export type Venue = (typeof Venue)[keyof typeof Venue];

/** Chains where the referral router refuses native value, because the coin moves as a token. */
export const REFERRAL_NATIVE_REFUSED: readonly number[] = [6714, 5042];

/**
 * The referral router on `chainId`, or undefined where it is not deployed yet. A runtime
 * lookup on purpose: chains gain the router one at a time, and this keeps working on the
 * day each record arrives without a change to your code.
 */
export function referralRouterAddress(chainId: number): Address | undefined {
  const entry = (addresses as Record<number, Record<string, Address> | undefined>)[chainId];
  return entry?.referralRouter;
}

/**
 * The contract's `quote`, offline: what is set aside for the referrer and what the router
 * underneath may spend. With no referrer (and no protocol referrer set by PeddleSwap, which
 * is the default) nothing is set aside.
 */
export function referralQuote(amountIn: bigint, feeBps: number, hasReferrer: boolean): { reserve: bigint; budget: bigint } {
  if (!Number.isInteger(feeBps) || feeBps < 0 || feeBps > REFERRAL_MAX_FEE_BPS) {
    throw new RangeError(`feeBps must be a whole number from 0 to ${REFERRAL_MAX_FEE_BPS}`);
  }
  if (amountIn < 0n) throw new RangeError("amountIn must not be negative");
  const reserve = hasReferrer ? (amountIn * BigInt(feeBps)) / 10_000n : 0n;
  return { reserve, budget: amountIn - reserve };
}

export interface ReferralSwapParams {
  readonly venue: Venue;
  /** The token spent, or `NATIVE`. */
  readonly tokenIn: Address;
  /** Taken from the trader: for an exact-output trade, the most they will spend, fee included. */
  readonly amountIn: bigint;
  /** The token bought, or `NATIVE`. */
  readonly tokenOut: Address;
  /** Receives any output the route delivered to the referral router. Usually the trader. */
  readonly recipient: Address;
  /** Who is paid. `NATIVE` (the zero address) means no referrer and no fee. */
  readonly referrer: Address;
  /** Calldata for the router underneath, spending `budget`, not `amountIn`. */
  readonly routerCall: Hex;
}

/** Calldata for `PeddleReferralRouter.swap`, plus the value to send with it. */
export function encodeReferralSwap(p: ReferralSwapParams): { data: Hex; value: bigint } {
  if (p.amountIn <= 0n) throw new RangeError("amountIn must be above zero");
  if (getAddress(p.tokenIn) === getAddress(p.tokenOut)) throw new Error("tokenIn and tokenOut must differ");
  const data = encodeFunctionData({
    abi: referralRouterAbi,
    functionName: "swap",
    args: [p.venue, p.tokenIn, p.amountIn, p.tokenOut, p.recipient, p.referrer, p.routerCall],
  });
  return { data, value: p.tokenIn === NATIVE ? p.amountIn : 0n };
}

export interface V2RouterCallParams {
  /** The budget from `quote`, not the trader's full amount. */
  readonly budget: bigint;
  readonly amountOutMin: bigint;
  /**
   * Token addresses from input to output. For the native coin use the chain's wrapped coin
   * (`addresses[chainId].weth9`) in the path and set `nativeIn` or `nativeOut`.
   */
  readonly path: readonly Address[];
  /** Who receives the output. Naming the trader saves a transfer. */
  readonly to: Address;
  /** Unix seconds. */
  readonly deadline: bigint;
  readonly nativeIn?: boolean;
  readonly nativeOut?: boolean;
  /** Use the router's `...SupportingFeeOnTransferTokens` functions, for tokens with a transfer tax. */
  readonly feeOnTransfer?: boolean;
}

/** Exact-input calldata for PeddleSwap's V2 router, spending `budget`. */
export function v2RouterCall(p: V2RouterCallParams): Hex {
  if (p.nativeIn && p.nativeOut) throw new Error("a trade cannot be native on both sides");
  if (p.path.length < 2) throw new Error("path needs at least two tokens");
  const path = [...p.path];
  const fot = !!p.feeOnTransfer;
  if (p.nativeIn) {
    return encodeFunctionData({
      abi: v2RouterAbi,
      functionName: fot ? "swapExactETHForTokensSupportingFeeOnTransferTokens" : "swapExactETHForTokens",
      args: [p.amountOutMin, path, p.to, p.deadline],
    });
  }
  return encodeFunctionData({
    abi: v2RouterAbi,
    functionName: p.nativeOut
      ? fot
        ? "swapExactTokensForETHSupportingFeeOnTransferTokens"
        : "swapExactTokensForETH"
      : fot
        ? "swapExactTokensForTokensSupportingFeeOnTransferTokens"
        : "swapExactTokensForTokens",
    args: [p.budget, p.amountOutMin, path, p.to, p.deadline],
  });
}

export interface ExactInputSingleParams {
  /** The budget from `quote`. */
  readonly budget: bigint;
  readonly amountOutMin: bigint;
  /** ERC-20 addresses; for the native coin use the chain's wrapped coin. */
  readonly tokenIn: Address;
  readonly tokenOut: Address;
  /** The pool's fee tier: 100, 500, 3000 or 10000. */
  readonly fee: number;
  /** Who receives the output. */
  readonly recipient: Address;
  readonly deadline: bigint;
  /**
   * Unwrap the output to the native coin for `recipient`: the swap pays SwapRouter02 itself
   * and `unwrapWETH9` sends the coin on, in one multicall.
   */
  readonly unwrapOutput?: boolean;
}

/** SwapRouter02 holds output for a later step when the recipient is this constant. */
const ADDRESS_THIS = "0x0000000000000000000000000000000000000002" as const;

/**
 * Exact-input, single-pool calldata for SwapRouter02, spending `budget`, wrapped in
 * `multicall(deadline, ...)` so the deadline is enforced. A native-coin input needs nothing
 * extra: the referral router sends `budget` as value and SwapRouter02 wraps it.
 */
export function swapRouter02ExactInputSingle(p: ExactInputSingleParams): Hex {
  const swap = encodeFunctionData({
    abi: swapRouter02Abi,
    functionName: "exactInputSingle",
    args: [
      {
        tokenIn: p.tokenIn,
        tokenOut: p.tokenOut,
        fee: p.fee,
        recipient: p.unwrapOutput ? ADDRESS_THIS : p.recipient,
        amountIn: p.budget,
        amountOutMinimum: p.amountOutMin,
        sqrtPriceLimitX96: 0n,
      },
    ],
  });
  const calls: Hex[] = [swap];
  if (p.unwrapOutput) {
    calls.push(
      encodeFunctionData({
        abi: swapRouter02Abi,
        functionName: "unwrapWETH9",
        args: [p.amountOutMin, p.recipient],
      }),
    );
  }
  return encodeFunctionData({ abi: swapRouter02Abi, functionName: "multicall", args: [p.deadline, calls] });
}
