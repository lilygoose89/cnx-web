// Fails the build if public pages still carry unfinished copy.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const banned = [
  [/฿—/u, '฿—'],
  [/still being set/i, 'Still being set'],
  [/\bTBD\b/, 'TBD'],
  [/\bTBC\b/, 'TBC'],
  [/coming soon/i, 'coming soon'],
  [/\bplaceholder\b/i, 'placeholder'],
  [/\blorem\b/i, 'lorem'],
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const file = path.join(dir, name);
    if (statSync(file).isDirectory()) walk(file, out);
    else if (name.endsWith('.html')) out.push(file);
  }
  return out;
}

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/\splaceholder="[^"]*"/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

const hits = [];
for (const file of walk(root)) {
  const text = visibleText(readFileSync(file, 'utf8'));
  for (const [pattern, label] of banned) {
    if (pattern.test(text)) hits.push(`${path.relative(root, file)}: ${label}`);
  }
}

if (hits.length) {
  console.error('content-gate: unfinished copy');
  console.error(hits.join('\n'));
  process.exit(1);
}

console.log('content-gate: clean');
