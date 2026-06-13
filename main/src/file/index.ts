import { readFile } from "fs/promises";

export async function readFileAsync(path: string): Promise<string> {
    const data = await readFile(path, "utf8");
    return data;
}
