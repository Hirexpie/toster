const variable = {
    check: function (token: string[]): any[] {
        const [varType, varName, op, ...varValue] = token;
        if (varType != "var" && varType != "const") {
            return [false, null];
        }
        if (!/^[A-Za-zА-Яа-яЁё_][A-Za-zА-Яа-яЁё0-9_]*$/.test(varName)) {
            return [false, null];
        }
        if (op != "=") {
            return [false, null];
        }
        return [true, { varType, varName, varValue }];
    },
};
