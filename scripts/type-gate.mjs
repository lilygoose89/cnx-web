// CNXweb pages use two families: League Gothic and IBM Plex Sans.
// IBM Plex Sans Thai is the script fallback. A hosted client site is exempt.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('src');
const allowed = new Set([
  'League Gothic',
  'IBM Plex Sans',
  'IBM Plex Sans Thai',
  'sans-serif',
  'var(--font-heading)',
  'var(--font-body)',
]);
const allowedImport = /@fontsource\/(?:league-gothic|ibm-plex-sans|ibm-plex-sans-thai)\//;
const bad = [];

function skip(rel) {
  return (
    rel === path.join('styles', 'pole.css') ||
    rel.startsWith(`kit${path.sep}`) ||
    rel.startsWith(`pages${path.sep}kit${path.sep}`) ||
    rel.startsWith(`pages${path.sep}sites${path.sep}`) ||
    rel === path.join('pages', 'build-tracker.astro')
  );
}

function families(value) {
  return value
    .split(',')
    .map((part) => part.trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean);
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
      continue;
    }
    if (!/\.(css|astro)$/.test(entry.name)) continue;
    const rel = path.relative(root, full);
    if (skip(rel)) continue;
    const text = (await readFile(full, 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '');
    const lines = text.split('\n');
    lines.forEach((line, index) => {
      const code = line.split('//')[0];
      const family = code.match(/font-family:\s*([^;]+)/);
      if (family) {
        for (const name of families(family[1])) {
          if (!allowed.has(name)) bad.push(`${rel}:${index + 1} font-family ${name}`);
        }
      }
      const imported = code.match(/@fontsource\/[^'"]+/);
      if (imported && !allowedImport.test(imported[0])) {
        bad.push(`${rel}:${index + 1} import ${imported[0]}`);
      }
    });
  }
}

await walk(root);
if (bad.length) {
  console.error('type-gate: CNXweb uses only League Gothic and IBM Plex Sans');
  console.error(bad.join('\n'));
  process.exit(1);
}
console.log('type-gate: clean');
