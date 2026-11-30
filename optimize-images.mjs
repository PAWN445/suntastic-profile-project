import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import path from 'path';

const dir = 'src/assets';

for (const file of await readdir(dir)) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;

    const input = path.join(dir, file);
    const output = input.replace(/\.(jpe?g|png)$/i, '.webp');

    await sharp(input)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toFile(output);

    const kb = async (f) => Math.round((await stat(f)).size / 1024);
    console.log(`${file}: ${await kb(input)} KB -> ${await kb(output)} KB`);
}