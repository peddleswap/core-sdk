/**
 * ABI for stakingDeployer, from contracts/out/PeddleFarmDeployer.sol/PeddleFarmDeployer.json.
 *
 * GENERATED FILE -- do not edit. Run `npm run gen` in packages/sdk.
 *
 * Source of truth is the repository itself: addresses from
 * contracts/deployments/<chainId>.json, written by Deploy.s.sol during the broadcast, and
 * ABIs from contracts/out/, the solc output for the bytecode that was actually deployed.
 * Editing this file by hand reintroduces exactly the drift generating it prevents.
 */

export const stakingDeployerAbi = [
  {
    "type": "function",
    "name": "deploy",
    "inputs": [
      {
        "name": "rewardsToken",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "stakingToken",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "nonpayable"
  }
] as const;
