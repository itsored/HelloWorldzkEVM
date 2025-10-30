const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("HelloWorld", function () {
  async function deploy(initialMessage) {
    const HelloWorld = await ethers.getContractFactory("HelloWorld");
    const hello = await HelloWorld.deploy(initialMessage);
    await hello.waitForDeployment();
    return hello;
  }

  it("sets default message if empty", async function () {
    const hello = await deploy("");
    expect(await hello.getMessage()).to.equal("Hello, world!");
  });

  it("returns the initial message", async function () {
    const hello = await deploy("Hi");
    expect(await hello.getMessage()).to.equal("Hi");
  });

  it("updates the message", async function () {
    const hello = await deploy("First");
    await (await hello.setMessage("Second")).wait();
    expect(await hello.getMessage()).to.equal("Second");
  });
});
