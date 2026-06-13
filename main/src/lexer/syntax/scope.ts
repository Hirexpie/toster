export const scope = {
    check: function (line: string[]): any[] {
        const [scopeType, tokens] = line;
        if (
            scopeType !== "func" &&
            scopeType !== "if" &&
            scopeType !== "else" &&
            scopeType !== "for"
        ) {
            return [false, null];
        }

        if (tokens.includes("(")) {
            return [true, null];
        }

        return [true, { scopeType }];
    },
};
