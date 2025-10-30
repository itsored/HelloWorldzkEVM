const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  const initialMessage = process.env.INITIAL_MESSAGE || "Hello, world!";
  const HelloWorld = await ethers.getContractFactory("HelloWorld");
  const hello = await HelloWorld.deploy(initialMessage);
  await hello.waitForDeployment();
  const address = await hello.getAddress();
  console.log(`HelloWorld deployed to: ${address}`);
  console.log(`Initial message: ${await hello.getMessage()}`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
