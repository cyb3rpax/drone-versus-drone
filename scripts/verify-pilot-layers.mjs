import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'assets/pilot-layers/manifest.json'), 'utf8'));
const index = readFileSync(join(root, 'index.html'), 'utf8');
const kinds = ['hair', 'outfit', 'hat', 'drone'];
const files = [manifest.baseBody];
for (const kind of kinds) {
  for (const item of manifest[kind]) files.push(item.file);
}
if (files.length !== 47) {
  console.error('Expected 46 layers plus the base body, found ' + files.length);
  process.exit(1);
}
const missing = [];
for (const file of files) {
  try { readFileSync(join(root, 'assets/pilot-layers', file)); }
  catch { missing.push(file); }
  const slug = file.split('/').pop().replace(/\.png$/, '');
  if (file !== manifest.baseBody && !index.includes(slug)) missing.push('slug-missing-in-index:' + slug);
}
if (!index.includes('assets/pilot-layers/')) missing.push('asset-root');
if (missing.length) {
  console.error(missing.join('\n'));
  process.exit(1);
}
console.log('pilot layers ok: ' + (files.length - 1) + ' painted layers + base body');
