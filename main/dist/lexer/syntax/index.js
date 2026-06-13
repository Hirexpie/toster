"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.syntax = void 0;
const scope_1 = require("./scope");
exports.syntax = {
    variable: (token) => {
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
    run: function (liens) {
        const res = [];
        for (let i = 0; i < liens.length; i++) {
            const line = liens[i];
            const [isVar, varData] = this.variable(line);
            if (isVar && varData) {
                res.push({ line: i + 1, type: "variable", data: varData });
                continue;
            }
            const [isScope, scopeData] = scope_1.scope.checkScope(line);
            if (isScope) {
                res.push({
                    line: i + 1,
                    type: scopeData.scopeType,
                    data: scopeData,
                });
                continue;
            }
        }
        console.log(res);
        return res;
    },
};
