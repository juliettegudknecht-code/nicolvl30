import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const native = dirname(fileURLToPath(import.meta.url));
const root = dirname(native);
const output = join(native, 'www');
await mkdir(output, { recursive: true });
for (const file of await readdir(root, { withFileTypes: true })) {
  if (file.name === 'trail' || (file.isFile() && /\.(html|js|css|txt|webmanifest|webp|png|mp3)$/.test(file.name))) {
    await cp(join(root, file.name), join(output, file.name), { recursive: true });
  }
}
// Install native card sharing only in the bundled game.
await cp(join(native, 'share-card.js'), join(output, 'trail/share-card.js'));
const page = join(output, 'trail/index.html');
const html = await readFile(page, 'utf8');
await writeFile(page, html.replace('</body>', '<script src="share-card.js"></script></body>'));
