// Fails when a CNXweb page puts an image outside the content column.
// A full-bleed photo is wider than .section-inner (max-width: 1100px).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const hits = [];

for (const file of ['src/styles/app.css', 'src/styles/showcase.css']) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const code = line.split('/*')[0];
    if (/100vw/.test(code)) hits.push(`${file}:${i + 1} uses 100vw`);
    if (/\.break-photo\b/.test(code)) hits.push(`${file}:${i + 1} uses .break-photo`);
  });
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const file = path.join(dir, name);
    if (statSync(file).isDirectory()) walk(file, out);
    else if (name.endsWith('.html')) out.push(file);
  }
  return out;
}

function isMarketing(file) {
  const rel = path.relative(dist, file).split(path.sep).join('/');
  if (rel.startsWith('sample/') || rel.startsWith('sites/') || rel.startsWith('work/') || rel.startsWith('kit/')) return false;
  if (rel.startsWith('og-card')) return false;
  return true;
}

function outsideContentColumn(html) {
  const found = [];
  const stack = [];
  const re = /<!--[\s\S]*?-->|<\/?([a-zA-Z0-9:-]+)([^>]*)>|<(img)\b([^>]*?)\/?>/gi;
  let match;
  while ((match = re.exec(html))) {
    if (match[0].startsWith('<!--')) continue;
    const name = (match[1] || match[3] || '').toLowerCase();
    const attrs = match[2] || match[4] || '';
    const closing = match[0].startsWith('</');
    const selfClosing = name === 'img' || /\/>$/.test(match[0]) || /^(img|br|hr|meta|link|input|source)$/.test(name);
    if (closing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].name === name) {
          stack.splice(i);
          break;
        }
      }
      continue;
    }
    const classes = (attrs.match(/class="([^"]*)"/) || [, ''])[1].split(/\s+/);
    if (name === 'img') {
      const inColumn = stack.some((el) => el.classes.includes('section-inner'));
      if (!inColumn) {
        const src = (attrs.match(/\bsrc="([^"]*)"/) || [, ''])[1];
        found.push(src || '(image)');
      }
    }
    if (!selfClosing) stack.push({ name, classes });
  }
  return found;
}

for (const file of walk(dist).filter(isMarketing)) {
  const html = readFileSync(file, 'utf8');
  const wide = outsideContentColumn(html);
  if (!wide.length) continue;
  const rel = path.relative(dist, file).split(path.sep).join('/');
  for (const src of wide) hits.push(`${rel}: image outside the content column (${src})`);
}

if (hits.length) {
  console.error('bleed-gate: full-bleed image');
  console.error(hits.join('\n'));
  process.exit(1);
}

console.log('bleed-gate: clean');
