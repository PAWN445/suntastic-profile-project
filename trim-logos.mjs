
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const names = [
    "canadian", "cnc", "cst-energy", "deye", "dyness", "feeo", "lvtopsun",
    "mpower", "seraphim", "solis", "srne", "suness", "suntree", "yienergy",
];

for (const name of names) {
    const path = `src/assets/${name}.png`;
    try {
        const input = await readFile(path);
        const output = await sharp(input).trim().png().toBuffer();
        await writeFile(path, output);
        console.log("OK:", path);
    } catch (error) {
        console.log("Hindi na-trim:", path, error.message);
    }
}