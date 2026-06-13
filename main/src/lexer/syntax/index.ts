import { scope } from "./scope";

export const syntax = {
    run: function (liens: string[][]) {
        const res = [];
        for (let i = 0; i < liens.length; i++) {
            const line = liens[i];

            const [isVar, varData] = variable.check(line);
            if (isVar && varData) {
                res.push({ line: i + 1, type: "variable", data: varData });
                continue;
            }

            const [isScope, scopeData] = scope.check(line);
            if (isScope) {
                // for (let j = i + 1; j < liens.length; j++) {
                //     if (liens[j].includes("}")) {
                //         i = j;
                //         break;
                //     }
                // }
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
