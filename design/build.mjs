import { cp, readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { build } from 'vite';
import App from './src/App.tsx';

const repo = join(import.meta.dirname, '..');
const output = join(import.meta.dirname, 'dist');
const assetsDir = 'design-assets';

await build();

const shell = (await readFile(join(output, 'index.html'), 'utf8')).replaceAll('\r\n', '\n');
const page = shell.replace('<div id="root"></div>', () =>
  '<div id="root">' + renderToString(createElement(App)) + '</div>'
);

const publishedAssets = join(repo, assetsDir);
const newAssets = await readdir(join(output, assetsDir));
await cp(join(output, assetsDir), publishedAssets, { recursive: true });
await writeFile(join(repo, 'index.html'), page);

for (const file of await readdir(publishedAssets)) {
  if (/^index-[\w-]+\.(css|js)$/.test(file) && !newAssets.includes(file)) {
    await unlink(join(publishedAssets, file));
  }
}
