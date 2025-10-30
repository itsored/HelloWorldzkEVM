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
