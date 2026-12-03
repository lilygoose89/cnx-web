// Fails when a CNXweb page shows an image wider than the content column.
import { createServer } from 'node:http';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const dist = path.resolve('dist');
const cssFiles = ['src/styles/app.css', 'src/styles/showcase.css'];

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
  if (rel.startsWith('sample/') || rel.startsWith('sites/') || rel.startsWith('work/')) return false;
  if (rel.startsWith('og-card') || rel.startsWith('claim')) return false;
  return true;
}

const cssHits = [];
for (const file of cssFiles) {
  const text = readFileSync(file, 'utf8');
  text.split('\n').forEach((line, i) => {
    if (/100vw/.test(line)) cssHits.push(`${file}:${i + 1} uses 100vw`);
  });
}

const pages = walk(dist).filter(isMarketing);
const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/cnx-web' || rel.startsWith('/cnx-web/')) rel = rel.slice('/cnx-web'.length) || '/';
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(dist, rel);
  if (!file.startsWith(dist)) {
    res.writeHead(403);
    res.end();
    return;
  }
  try {
    const body = readFileSync(file);
    res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});

await new Promise((resolve) => server.listen(4499, '127.0.0.1', resolve));

const hits = [...cssHits];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const file of pages) {
  const rel = '/' + path.relative(dist, file).split(path.sep).join('/');
  const route = rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
  await page.goto(`http://127.0.0.1:4499${route}`, { waitUntil: 'load' });
  if (!page.url().includes(route.replace(/\/$/, '')) && route !== '/') continue;
  const wide = await page.evaluate(() => {
    const columns = [...document.querySelectorAll('.section-inner')].map((el) => el.getBoundingClientRect().width);
    const container = columns.length ? Math.max(...columns) : 1100;
    return [...document.querySelectorAll('img')]
      .map((img) => ({ src: img.getAttribute('src') || '', w: img.getBoundingClientRect().width }))
      .filter((img) => img.w > container + 1)
      .map((img) => `${img.src} is ${Math.round(img.w)}px, content column is ${Math.round(container)}px`);
  });
  for (const line of wide) hits.push(`${route} ${line}`);
}

await browser.close();
server.close();

if (hits.length) {
  console.error('bleed-gate: full-bleed image');
  console.error(hits.join('\n'));
  process.exit(1);
}

console.log('bleed-gate: clean');
