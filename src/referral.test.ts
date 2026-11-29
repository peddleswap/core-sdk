import { decodeFunctionData, type Address } from "viem";
import { describe, expect, it } from "vitest";

import * as abis from "./generated/abis.js";
import {
  NATIVE,
  REFERRAL_MAX_FEE_BPS,
  Venue,
  encodeReferralSwap,
  referralQuote,
  referralRouterAddress,
  swapRouter02ExactInputSingle,
  v2RouterCall,
} from "./referral.js";

const A = "0x1111111111111111111111111111111111111111" as Address;
const B = "0x2222222222222222222222222222222222222222" as Address;
const TRADER = "0x3333333333333333333333333333333333333333" as Address;
const REF = "0x4444444444444444444444444444444444444444" as Address;

describe("referralQuote", () => {
  it("matches the contract's quote: 12 bps of the input set aside, the rest is the budget", () => {
    expect(referralQuote(1_000_000n, 12, true)).toEqual({ reserve: 1_200n, budget: 998_800n });
    expect(referralQuote(1_000_000n, 12, false)).toEqual({ reserve: 0n, budget: 1_000_000n });
    // Rounds down, as Solidity does.
    expect(referralQuote(999n, 12, true)).toEqual({ reserve: 1n, budget: 998n });
  });

  it("refuses a rate the contract could never have", () => {
    expect(() => referralQuote(1n, REFERRAL_MAX_FEE_BPS + 1, true)).toThrow(RangeError);
    expect(() => referralQuote(1n, 1.5, true)).toThrow(RangeError);
  });
});

describe("router calldata", () => {
  it("V2: token to token spends the budget", () => {
    const data = v2RouterCall({ budget: 998n, amountOutMin: 5n, path: [A, B], to: TRADER, deadline: 99n });
    const decoded = decodeFunctionData({ abi: abis.v2RouterAbi, data });
    expect(decoded.functionName).toBe("swapExactTokensForTokens");
    expect(decoded.args).toEqual([998n, 5n, [A, B], TRADER, 99n]);
  });

  it("V2: native in takes its amount from the value, and taxed tokens use the supporting functions", () => {
    const native = decodeFunctionData({ abi: abis.v2RouterAbi, data: v2RouterCall({ budget: 1n, amountOutMin: 0n, path: [A, B], to: TRADER, deadline: 1n, nativeIn: true }) });
    expect(native.functionName).toBe("swapExactETHForTokens");
    const out = decodeFunctionData({ abi: abis.v2RouterAbi, data: v2RouterCall({ budget: 1n, amountOutMin: 0n, path: [A, B], to: TRADER, deadline: 1n, nativeOut: true, feeOnTransfer: true }) });
    expect(out.functionName).toBe("swapExactTokensForETHSupportingFeeOnTransferTokens");
    expect(() => v2RouterCall({ budget: 1n, amountOutMin: 0n, path: [A, B], to: TRADER, deadline: 1n, nativeIn: true, nativeOut: true })).toThrow();
  });

  it("SwapRouter02: one pool, under the deadline, unwrapped when asked", () => {
    const data = swapRouter02ExactInputSingle({ budget: 7n, amountOutMin: 3n, tokenIn: A, tokenOut: B, fee: 3000, recipient: TRADER, deadline: 42n, unwrapOutput: true });
    const outer = decodeFunctionData({ abi: abis.swapRouter02Abi, data });
    expect(outer.functionName).toBe("multicall");
    const [deadline, calls] = outer.args as [bigint, `0x${string}`[]];
    expect(deadline).toBe(42n);
    expect(calls).toHaveLength(2);
    const swap = decodeFunctionData({ abi: abis.swapRouter02Abi, data: calls[0]! });
    expect(swap.functionName).toBe("exactInputSingle");
    expect((swap.args as unknown as [{ recipient: string; amountIn: bigint }])[0]).toMatchObject({
      recipient: "0x0000000000000000000000000000000000000002",
      amountIn: 7n,
    });
    expect(decodeFunctionData({ abi: abis.swapRouter02Abi, data: calls[1]! }).functionName).toBe("unwrapWETH9");
  });
});

describe("encodeReferralSwap", () => {
  it("encodes swap() and sends value only for a native input", () => {
    const routerCall = v2RouterCall({ budget: 998n, amountOutMin: 0n, path: [A, B], to: TRADER, deadline: 1n });
    const token = encodeReferralSwap({ venue: Venue.V2Router, tokenIn: A, amountIn: 1000n, tokenOut: B, recipient: TRADER, referrer: REF, routerCall });
    expect(token.value).toBe(0n);
    const decoded = decodeFunctionData({ abi: abis.referralRouterAbi, data: token.data });
    expect(decoded.functionName).toBe("swap");
    expect(decoded.args).toEqual([0, A, 1000n, B, TRADER, REF, routerCall]);

    const native = encodeReferralSwap({ venue: Venue.SwapRouter02, tokenIn: NATIVE, amountIn: 5n, tokenOut: B, recipient: TRADER, referrer: REF, routerCall });
    expect(native.value).toBe(5n);
  });

  it("refuses what the contract refuses", () => {
    expect(() => encodeReferralSwap({ venue: 0, tokenIn: A, amountIn: 0n, tokenOut: B, recipient: TRADER, referrer: REF, routerCall: "0x" })).toThrow();
    expect(() => encodeReferralSwap({ venue: 0, tokenIn: A, amountIn: 1n, tokenOut: A, recipient: TRADER, referrer: REF, routerCall: "0x" })).toThrow();
  });
});

describe("referralRouterAddress", () => {
  it("is undefined on a chain whose record has no referral router, and never throws", () => {
    expect(referralRouterAddress(1)).toBeUndefined();
    for (const id of [56, 4663, 5042, 6714, 8453, 99901, 485590, 11155111]) {
      const found = referralRouterAddress(id);
      if (found !== undefined) expect(found).toMatch(/^0x[0-9a-fA-F]{40}$/);
    }
  });

  it("ships the ABIs for the self-service contracts and what they create", () => {
    for (const name of ["referralRouterAbi", "vestingFactoryAbi", "farmFactoryAbi", "farmDeployerAbi", "vestingWalletAbi", "farmAbi"]) {
      expect(name in abis, name).toBe(true);
    }
    const wallet = abis.vestingWalletAbi.map((e) => ("name" in e ? e.name : ""));
    expect(wallet).toEqual(expect.arrayContaining(["release", "releasable", "revoke", "revoker", "owner"]));
    const farm = abis.farmAbi.map((e) => ("name" in e ? e.name : ""));
    expect(farm).toEqual(expect.arrayContaining(["stake", "withdraw", "getReward", "exit", "earned"]));
  });
});
