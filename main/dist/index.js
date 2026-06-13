"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cmd_1 = require("./cmd");
const args = process.argv.slice(2);
const main = async () => {
    await cmd_1.cmd.run(args);
};
main();
