import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const requiredFiles = ['index.html', '404.html', '_headers', '_redirects', 'icons/favicon.ico'];
let failed = false;

for (const rel of requiredFiles) {
  const full = path.join(dist, rel);
  if (!fs.existsSync(full)) {
    console.error('FAIL missing built file:', rel);
    failed = true;
  }
}

const html = fs.existsSync(path.join(dist, 'index.html'))
  ? fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
  : '';

if (!html.includes('汐迹') || !html.includes('Tidetrace')) {
  console.error('FAIL index.html missing brand markers');
  failed = true;
}

if (failed) process.exit(1);
console.log('OK website smoke check passed');
