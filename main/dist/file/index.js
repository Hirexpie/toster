"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readFileAsync = void 0;
const promises_1 = require("fs/promises");
async function readFileAsync(path) {
    const data = await (0, promises_1.readFile)(path, "utf8");
    return data;
}
exports.readFileAsync = readFileAsync;
