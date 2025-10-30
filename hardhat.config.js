require("dotenv").config();
require("@nomicfoundation/hardhat-toolbox");

const shouldForkZkEvm = process.env.FORK_ZKEVM === "true" && !!process.env.ZKEVM_RPC_URL;
const forkBlock = process.env.ZKEVM_FORK_BLOCK ? parseInt(process.env.ZKEVM_FORK_BLOCK) : undefined;

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    hardhat: {
      forking: shouldForkZkEvm
        ? {
            url: process.env.ZKEVM_RPC_URL,
            blockNumber: forkBlock,
          }
        : undefined,
    },
    localhost: {
      url: "http://127.0.0.1:8545",
    },
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
    // Optional direct deploy target (not required for local fork)
    zkevm: {
      url: process.env.ZKEVM_RPC_URL || "",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      // chainId can be set via env if desired (1101 mainnet, 1442 testnet)
      chainId: process.env.ZKEVM_CHAIN_ID ? parseInt(process.env.ZKEVM_CHAIN_ID) : undefined,
    },
  },
  etherscan: {
    apiKey: {
      sepolia: process.env.ETHERSCAN_API_KEY || "",
      // Use the same key for polygonscan-zkevm endpoints if provided
      polygonZkEvm: process.env.POLYGONSCAN_API_KEY || process.env.ETHERSCAN_API_KEY || "",
      polygonZkEvmTestnet: process.env.POLYGONSCAN_API_KEY || process.env.ETHERSCAN_API_KEY || "",
    },
    customChains: [
      {
        network: "polygonZkEvm",
        chainId: 1101,
        urls: {
          apiURL: "https://api-zkevm.polygonscan.com/api",
          browserURL: "https://zkevm.polygonscan.com",
        },
      },
      {
        network: "polygonZkEvmTestnet",
        chainId: 1442,
        urls: {
          apiURL: "https://api-testnet-zkevm.polygonscan.com/api",
          browserURL: "https://testnet-zkevm.polygonscan.com",
        },
      },
    ],
  },
};


