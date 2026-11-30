/**
 * ABI for twapLens, from contracts/out/../orbs-twap/out/Lens.sol/Lens.json.
 *
 * GENERATED FILE -- do not edit. Run `npm run gen` in packages/sdk.
 *
 * Source of truth is the repository itself: addresses from
 * contracts/deployments/<chainId>.json, written by Deploy.s.sol during the broadcast, and
 * ABIs from contracts/out/, the solc output for the bytecode that was actually deployed.
 * Editing this file by hand reintroduces exactly the drift generating it prevents.
 */

export const twapLensAbi = [
  {
    "type": "constructor",
    "inputs": [
      {
        "name": "_twap",
        "type": "address",
        "internalType": "contract TWAP"
      }
    ],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "length",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint64",
        "internalType": "uint64"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "makerOrders",
    "inputs": [
      {
        "name": "maker",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "result",
        "type": "tuple[]",
        "internalType": "struct OrderLib.Order[]",
        "components": [
          {
            "name": "id",
            "type": "uint64",
            "internalType": "uint64"
          },
          {
            "name": "status",
            "type": "uint32",
            "internalType": "uint32"
          },
          {
            "name": "filledTime",
            "type": "uint32",
            "internalType": "uint32"
          },
          {
            "name": "srcFilledAmount",
            "type": "uint256",
            "internalType": "uint256"
          },
          {
            "name": "ask",
            "type": "tuple",
            "internalType": "struct OrderLib.Ask",
            "components": [
              {
                "name": "time",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "deadline",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "bidDelay",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "fillDelay",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "maker",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "exchange",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "srcToken",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "dstToken",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "srcAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "srcBidAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "dstMinAmount",
                "type": "uint256",
                "internalType": "uint256"
              }
            ]
          },
          {
            "name": "bid",
            "type": "tuple",
            "internalType": "struct OrderLib.Bid",
            "components": [
              {
                "name": "time",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "taker",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "exchange",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "dstAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "dstFee",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
              }
            ]
          }
        ]
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "takerBiddableOrders",
    "inputs": [
      {
        "name": "taker",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "lastIndex",
        "type": "uint64",
        "internalType": "uint64"
      },
      {
        "name": "pageSize",
        "type": "uint64",
        "internalType": "uint64"
      }
    ],
    "outputs": [
      {
        "name": "result",
        "type": "tuple[]",
        "internalType": "struct OrderLib.Order[]",
        "components": [
          {
            "name": "id",
            "type": "uint64",
            "internalType": "uint64"
          },
          {
            "name": "status",
            "type": "uint32",
            "internalType": "uint32"
          },
          {
            "name": "filledTime",
            "type": "uint32",
            "internalType": "uint32"
          },
          {
            "name": "srcFilledAmount",
            "type": "uint256",
            "internalType": "uint256"
          },
          {
            "name": "ask",
            "type": "tuple",
            "internalType": "struct OrderLib.Ask",
            "components": [
              {
                "name": "time",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "deadline",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "bidDelay",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "fillDelay",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "maker",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "exchange",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "srcToken",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "dstToken",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "srcAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "srcBidAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "dstMinAmount",
                "type": "uint256",
                "internalType": "uint256"
              }
            ]
          },
          {
            "name": "bid",
            "type": "tuple",
            "internalType": "struct OrderLib.Bid",
            "components": [
              {
                "name": "time",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "taker",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "exchange",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "dstAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "dstFee",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
              }
            ]
          }
        ]
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "takerFillableOrders",
    "inputs": [
      {
        "name": "taker",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "lastIndex",
        "type": "uint64",
        "internalType": "uint64"
      },
      {
        "name": "pageSize",
        "type": "uint64",
        "internalType": "uint64"
      }
    ],
    "outputs": [
      {
        "name": "result",
        "type": "tuple[]",
        "internalType": "struct OrderLib.Order[]",
        "components": [
          {
            "name": "id",
            "type": "uint64",
            "internalType": "uint64"
          },
          {
            "name": "status",
            "type": "uint32",
            "internalType": "uint32"
          },
          {
            "name": "filledTime",
            "type": "uint32",
            "internalType": "uint32"
          },
          {
            "name": "srcFilledAmount",
            "type": "uint256",
            "internalType": "uint256"
          },
          {
            "name": "ask",
            "type": "tuple",
            "internalType": "struct OrderLib.Ask",
            "components": [
              {
                "name": "time",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "deadline",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "bidDelay",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "fillDelay",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "maker",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "exchange",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "srcToken",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "dstToken",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "srcAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "srcBidAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "dstMinAmount",
                "type": "uint256",
                "internalType": "uint256"
              }
            ]
          },
          {
            "name": "bid",
            "type": "tuple",
            "internalType": "struct OrderLib.Bid",
            "components": [
              {
                "name": "time",
                "type": "uint32",
                "internalType": "uint32"
              },
              {
                "name": "taker",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "exchange",
                "type": "address",
                "internalType": "address"
              },
              {
                "name": "dstAmount",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "dstFee",
                "type": "uint256",
                "internalType": "uint256"
              },
              {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
              }
            ]
          }
        ]
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "twap",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "contract TWAP"
      }
    ],
    "stateMutability": "view"
  }
] as const;
