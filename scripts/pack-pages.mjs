import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Keep the entry and styles in the same Pages response. Older HTML then
// remains playable when the next release removes hashed asset files.
const entry = 'dist/index.html';
const read = file => readFileSync(join('dist', file), 'utf8');
const html = readFileSync(entry, 'utf8');
const output = html.replace(/<link\b[^>]*href="\.?\/(assets\/[^"]+\.css)"[^>]*>/g,
  (_, file) => '<style>' + read(file).replace(/<\/style/gi, '<\\/style') + '</style>')
  .replace(/<script\b[^>]*src="\.?\/(assets\/[^"]+\.js)"[^>]*><\/script>/g,
    (_, file) => '<script type="module">' + read(file).replace(/<\/script/gi, '<\\/script') + '</script>');
if (!output.includes('<script type="module">') || !output.includes('<style>')) {
  throw new Error('Missing game entry or styles in dist/index.html');
}
writeFileSync(entry, output);
