/**
 * ABI for twap, from contracts/out/../orbs-twap/out/TWAP.sol/TWAP.json.
 *
 * GENERATED FILE -- do not edit. Run `npm run gen` in packages/sdk.
 *
 * Source of truth is the repository itself: addresses from
 * contracts/deployments/<chainId>.json, written by Deploy.s.sol during the broadcast, and
 * ABIs from contracts/out/, the solc output for the bytecode that was actually deployed.
 * Editing this file by hand reintroduces exactly the drift generating it prevents.
 */

export const twapAbi = [
  {
    "type": "constructor",
    "inputs": [
      {
        "name": "_iweth",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "nonpayable"
  },
  {
    "type": "receive",
    "stateMutability": "payable"
  },
  {
    "type": "function",
    "name": "MIN_BID_DELAY_SECONDS",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint32",
        "internalType": "uint32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "MIN_OUTBID_PERCENT",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint32",
        "internalType": "uint32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "PERCENT_BASE",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint32",
        "internalType": "uint32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "STALE_BID_DELAY_MUL",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint32",
        "internalType": "uint32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "STATUS_CANCELED",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint32",
        "internalType": "uint32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "STATUS_COMPLETED",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint32",
        "internalType": "uint32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "VERSION",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint8",
        "internalType": "uint8"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "ask",
    "inputs": [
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
      }
    ],
    "outputs": [
      {
        "name": "id",
        "type": "uint64",
        "internalType": "uint64"
      }
    ],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "bid",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "internalType": "uint64"
      },
      {
        "name": "exchange",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "dstFee",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "slippagePercent",
        "type": "uint32",
        "internalType": "uint32"
      },
      {
        "name": "data",
        "type": "bytes",
        "internalType": "bytes"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "book",
    "inputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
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
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "cancel",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "internalType": "uint64"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "fill",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "internalType": "uint64"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "iweth",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "view"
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
        "name": "",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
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
    "name": "order",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "internalType": "uint64"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "tuple",
        "internalType": "struct OrderLib.Order",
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
    "name": "orderIdsByMaker",
    "inputs": [
      {
        "name": "maker",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint64[]",
        "internalType": "uint64[]"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "prune",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "internalType": "uint64"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "status",
    "inputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint32",
        "internalType": "uint32"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "event",
    "name": "OrderBid",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "indexed": true,
        "internalType": "uint64"
      },
      {
        "name": "maker",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "exchange",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "slippagePercent",
        "type": "uint32",
        "indexed": false,
        "internalType": "uint32"
      },
      {
        "name": "bid",
        "type": "tuple",
        "indexed": false,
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
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "OrderCanceled",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "indexed": true,
        "internalType": "uint64"
      },
      {
        "name": "maker",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "sender",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "OrderCompleted",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "indexed": true,
        "internalType": "uint64"
      },
      {
        "name": "maker",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "exchange",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "taker",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "OrderCreated",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "indexed": true,
        "internalType": "uint64"
      },
      {
        "name": "maker",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "exchange",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "ask",
        "type": "tuple",
        "indexed": false,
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
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "OrderFilled",
    "inputs": [
      {
        "name": "id",
        "type": "uint64",
        "indexed": true,
        "internalType": "uint64"
      },
      {
        "name": "maker",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "exchange",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "taker",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      },
      {
        "name": "srcAmountIn",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      },
      {
        "name": "dstAmountOut",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      },
      {
        "name": "dstFee",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      },
      {
        "name": "srcFilledAmount",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  }
] as const;
