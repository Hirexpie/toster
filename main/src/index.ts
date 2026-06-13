import { cmd } from "./cmd";

const args = process.argv.slice(2);

const main = async () => {
    await cmd.run(args);
};

main();
