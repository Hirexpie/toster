"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cmd = void 0;
const fs_1 = require("fs");
const lexer_1 = require("../lexer");
const file_1 = require("../file");
exports.cmd = {
    isPath: (path) => {
        return (0, fs_1.existsSync)(path);
    },
    run: async function (args) {
        const [path, ...rest] = args;
        if (this.isPath(path)) {
            const data = await (0, file_1.readFileAsync)(path);
            await lexer_1.lexer.run(data);
        }
    },
};
