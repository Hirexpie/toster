"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scope = void 0;
exports.scope = {
    checkScope: function (line) {
        const [scopeType] = line;
        if (scopeType !== "func" &&
            scopeType !== "if" &&
            scopeType !== "else" &&
            scopeType !== "for") {
            return [false, null];
        }
        return [true, { scopeType }];
    },
};
