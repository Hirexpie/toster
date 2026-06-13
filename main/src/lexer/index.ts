import { syntax } from "./syntax";

export const lexer = {
    tokenize: (input: string): string[][] => {
        const pattern =
            /"([^"\\]|\\.)*"|'([^'\\]|\\.)*'|[A-Za-zА-Яа-яЁё_][A-Za-zА-Яа-яЁё0-9_]*|\d+\.\d+|\d+|==|!=|<=|>=|&&|\|\||[\(\)\[\]\{\},;\+\-\*\/=%<>!]|[^\s]/g;
        return input.split(/\r?\n/).map((line) => line.match(pattern) ?? []);
    },
    run: async function (input: string) {
        const tokens = this.tokenize(input);
        syntax.run(tokens);
    },
};
