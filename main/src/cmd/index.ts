import { existsSync } from "fs";
import { lexer } from "../lexer";
import { readFileAsync } from "../file";

export const cmd = {
    isPath: (path: string): boolean => {
        return existsSync(path);
    },
    run: async function (args: string[]) {
        const [path, ...rest] = args;
        if (this.isPath(path)) {
            const data = await readFileAsync(path);
            await lexer.run(data);
        }
    },
};
