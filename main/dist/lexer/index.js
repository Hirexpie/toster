"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lexer = void 0;
const syntax_1 = require("./syntax");
exports.lexer = {
    tokenize: (input) => {
        const pattern = /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'|[A-Za-zА-Яа-яЁё_][A-Za-zА-Яа-яЁё0-9_]*|\d+\.\d+|\d+|==|!=|<=|>=|&&|\|\||[\(\)\[\]\{\},;\+\-\*\/=%<>!]|[^\s]/g;
        return input.split(/\r?\n/).map((line) => line.match(pattern) ?? []);
    },
    run: async function (input) {
        const tokens = this.tokenize(input);
        syntax_1.syntax.run(tokens);
    },
};
