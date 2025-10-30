# HelloWorld Hardhat Project (Polygon zkEVM)

A minimal Hardhat project focused on Polygon zkEVM, showcasing a simple HelloWorld Solidity contract with tests, a zkEVM fork workflow, and a deploy script.

> New to Polygon? Read the full beginner tutorial (Polygon PoS vs zkEVM, step-by-step deploy): `docs/polygon-zkevm-hello-world.md`

## Prerequisites
- Node.js >= 18
- npm >= 8

## Setup
```bash
npm install
```

## Compile
```bash
npm run compile
```

## Test (Hardhat in-memory)
```bash
npm test
```

## Test using a Polygon zkEVM local fork
You can run tests against a fork of Polygon zkEVM using any RPC provider.

1) Set environment variables (edit your `.env`):
```
ZKEVM_RPC_URL=YOUR_ZKEVM_RPC_ENDPOINT  # e.g. Alchemy/Infura or https://zkevm-rpc.com
# Optional fixed block for reproducibility
ZKEVM_FORK_BLOCK=0
```

Option A: Use an ephemeral fork (no separate node):
```bash
FORK_ZKEVM=true npm test
```

Option B: Run a persistent forked node and point tests to it:
```bash
# Terminal 1
npm run node:zkevm

# Terminal 2
npm run test:localhost
```

## Deploy to Polygon zkEVM (mainnet or testnet)
1) Create a `.env` file at the project root and set values:
```
ZKEVM_RPC_URL=YOUR_ZKEVM_RPC
PRIVATE_KEY=0xYOUR_PRIVATE_KEY
POLYGONSCAN_API_KEY=your_polygonscan_key
INITIAL_MESSAGE=Hello, world!
# 1101 = zkEVM mainnet, 1442 = zkEVM testnet
ZKEVM_CHAIN_ID=1101
```

2) Deploy:
```bash
npx hardhat run scripts/deploy.js --network zkevm
```

3) View your contract on the explorer:
- Mainnet: https://zkevm.polygonscan.com
- Testnet: https://testnet-zkevm.polygonscan.com

## Verify on Polygon zkEVM Polygonscan
```bash
npx hardhat verify --network zkevm <DEPLOYED_ADDRESS> "Hello, world!"
```

If verification fails, ensure the constructor arg matches and your API key/network are correct.

## Project structure
- `contracts/HelloWorld.sol`
- `scripts/deploy.js`
- `test/HelloWorld.js`
- `hardhat.config.js`
