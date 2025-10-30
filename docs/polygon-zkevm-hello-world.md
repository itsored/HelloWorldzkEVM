# Beginner Tutorial: Deploy a HelloWorld Contract on Polygon zkEVM

This tutorial walks you, step by step, through compiling, testing, and deploying a simple Solidity contract to Polygon zkEVM. It also clarifies how Polygon PoS differs from Polygon zkEVM so you know which network you are building for.

If you are new to Solidity and Hardhat, follow along in order. This repo is already scaffolded for you.

---

## 1) Polygon PoS vs Polygon zkEVM

- **Polygon PoS (Proof of Stake)**
  - A sidechain to Ethereum using a PoS consensus.
  - Mature ecosystem; lower fees than Ethereum mainnet.
  - EVM-compatible but not a zk rollup. Finality and security rely on the PoS validators and periodic checkpoints to Ethereum.

- **Polygon zkEVM**
  - A zk-rollup that posts validity proofs to Ethereum.
  - Offers strong security guarantees inherited from Ethereum via zero-knowledge proofs.
  - EVM-equivalent design: most Solidity/Hardhat workflows “just work.”

- **Which should I use?**
  - If you want the benefits of zk rollups and Ethereum security with EVM-equivalent tooling, choose **Polygon zkEVM**.
  - If you are integrating with existing Polygon PoS dApps or infra, or you need PoS-specific features, choose **Polygon PoS**.

Key links:
- zkEVM mainnet explorer: `https://zkevm.polygonscan.com`
- zkEVM testnet explorer: `https://testnet-zkevm.polygonscan.com`
- Polygon PoS explorer: `https://polygonscan.com`

---

## 2) Prerequisites
- Node.js 18+
- npm 8+
- A wallet (e.g., MetaMask)
- An RPC provider URL for zkEVM (Alchemy/Infura/etc.)
- For mainnet deploys: some ETH on zkEVM (bridged from Ethereum to zkEVM). For testnet: test ETH (from a faucet).

This repo already includes Hardhat + Toolbox, a sample contract, tests, and a deploy script.

---

## 3) Project Overview

- Contract: `contracts/HelloWorld.sol`
- Tests: `test/HelloWorld.js`
- Deploy script: `scripts/deploy.js`
- Hardhat config: `hardhat.config.js`

The contract stores a simple message with a getter and setter.

---

## 4) Understand the Contract (HelloWorld)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract HelloWorld {
    string private message;

    event MessageUpdated(string oldMessage, string newMessage);

    constructor(string memory initialMessage) {
        message = bytes(initialMessage).length > 0 ? initialMessage : "Hello, world!";
    }

    function getMessage() external view returns (string memory) {
        return message;
    }

    function setMessage(string calldata newMessage) external {
        string memory old = message;
        message = newMessage;
        emit MessageUpdated(old, newMessage);
    }
}
```

- `message`: stored on-chain.
- `constructor(initialMessage)`: sets the starting message, falling back to "Hello, world!" if empty.
- `getMessage()`: reads the current message (no gas when called off-chain).
- `setMessage(newMessage)`: updates the message (costs gas) and emits an event.

---

## 5) Install and Compile

```bash
npm install
npm run compile
```

You should see artifacts generated under `artifacts/`.

---

## 6) Test Locally (Hardhat Network)

Run tests on the in-memory Hardhat network:
```bash
npm test
```

To run a persistent local node and deploy to it:
```bash
npm run node
# new terminal
npm run deploy:local
```

---

## 7) Test Against a zkEVM Local Fork (Recommended)

This simulates deploying on zkEVM by forking the network locally.

Set your RPC URL (example uses an Alchemy mainnet endpoint):
```bash
export ZKEVM_RPC_URL=https://polygonzkevm-mainnet.g.alchemy.com/v2/YOUR_KEY
# optional: pin a block for reproducible tests
export ZKEVM_FORK_BLOCK=0
```

Two ways to run tests:

- Ephemeral fork (single command):
```bash
FORK_ZKEVM=true npm test
```

- Persistent forked node + run tests against it:
```bash
# terminal 1
npm run node:zkevm
# terminal 2
npm run test:localhost
```

---

## 8) Configure Deployments to Polygon zkEVM

In `hardhat.config.js` the `zkevm` network is configured to read your RPC and account from env vars. Create a `.env` in the project root:

```
ZKEVM_RPC_URL=YOUR_ZKEVM_RPC
PRIVATE_KEY=0xYOUR_PRIVATE_KEY
ZKEVM_CHAIN_ID=1101             # 1101 mainnet, 1442 testnet
INITIAL_MESSAGE=Hello, world!
```

Notes:
- Never commit private keys. `.env` is gitignored.
- Use a dedicated deployer wallet with minimal funds.
- For testnet deployments, set `ZKEVM_CHAIN_ID=1442` and use a zkEVM testnet RPC endpoint.

---

## 9) Deploy to zkEVM

With your `.env` set:
```bash
npx hardhat run scripts/deploy.js --network zkevm
```

You’ll see the deployed address printed. Copy it and open it in the explorer:
- Mainnet: `https://zkevm.polygonscan.com/address/<DEPLOYED_ADDRESS>`
- Testnet: `https://testnet-zkevm.polygonscan.com/address/<DEPLOYED_ADDRESS>`

---

## 10) Verify the Contract on Polygonscan (zkEVM)

Hardhat’s verify task can work with zkEVM using custom chain settings. Ensure you have a Polygonscan API key (zkEVM):
```
POLYGONSCAN_API_KEY=your_key
```

Then verify (replace address and constructor arg):
```bash
npx hardhat verify --network zkevm <DEPLOYED_ADDRESS> "Hello, world!"
```

If verification fails:
- Ensure the constructor argument matches what you deployed.
- Ensure the correct chainId and explorer endpoints are configured.
- You can always verify via the explorer UI by pasting flattened source and constructor args.

---

## 11) Interact After Deploy

Use `ethers.js` in a script or a frontend to call your contract methods, e.g., `getMessage()` or `setMessage("New text")`. Remember that write calls require gas and a funded account on zkEVM.

---

## 12) Troubleshooting

- RPC errors: confirm `ZKEVM_RPC_URL` is correct and funded if mainnet.
- Nonce issues: reset account nonce or wait for pending txs to confirm.
- Out of gas: increase gas limit/price or let the provider estimate.
- Wrong network: check `ZKEVM_CHAIN_ID` (1101 mainnet, 1442 testnet).
- Verification errors: re-check constructor args and custom chain config.

---

## 13) Glossary (Beginner-Friendly)
- **EVM**: Ethereum Virtual Machine; runs your smart contract bytecode.
- **Solidity**: High-level language to write EVM smart contracts.
- **Gas**: Fee paid to miners/validators to execute your transaction.
- **RPC**: Endpoint to read from/write to a blockchain node.
- **zk-rollup**: Layer 2 scaling that posts proofs to Ethereum for security.
- **Explorer**: Web UI to view transactions/addresses/contracts on-chain.

---

## 14) Next Steps
- Add access control to `setMessage` (e.g., only owner can update).
- Emit richer events; index fields for easier querying.
- Build a small frontend with MetaMask to read/update the message.

You now have a fully working zkEVM flow: build locally, test on a fork, then deploy and verify on Polygon zkEVM.
