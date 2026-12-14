// Fail the build when a .label, .kicker, or .eyebrow sits directly above a heading.
// The build tracker is a specimen page and is skipped.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const bad = [];
const openRe = /<([a-z0-9]+)\b([^>]*)>/gi;
const kickerClass = /^(?:label|kicker|eyebrow)$/;

function isKicker(attrs) {
  const quoted = attrs.match(/\bclass="([^"]*)"/i);
  if (!quoted) return false;
  return quoted[1].split(/\s+/).some((name) => kickerClass.test(name));
}

function endOfElement(html, from, tag) {
  const open = new RegExp(`<${tag}\\b`, 'gi');
  const close = new RegExp(`</${tag}>`, 'gi');
  let depth = 1;
  let i = from;
  while (i < html.length && depth > 0) {
    open.lastIndex = i;
    close.lastIndex = i;
    const nextOpen = open.exec(html);
    const nextClose = close.exec(html);
    if (!nextClose) return html.length;
    if (nextOpen && nextOpen.index < nextClose.index) {
      depth += 1;
      i = nextOpen.index + nextOpen[0].length;
    } else {
      depth -= 1;
      i = nextClose.index + nextClose[0].length;
    }
  }
  return i;
}

function nextTag(html, from) {
  const match = html.slice(from).match(/^\s*<([a-z0-9]+)/i);
  return match ? match[1].toLowerCase() : '';
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
      continue;
    }
    if (!entry.name.endsWith('.html')) continue;
    const rel = path.relative(dist, full);
    if (rel === 'build-tracker/index.html') continue;
    const html = await readFile(full, 'utf8');
    openRe.lastIndex = 0;
    let match;
    while ((match = openRe.exec(html))) {
      if (match[0].startsWith('</') || match[0].endsWith('/>')) continue;
      if (!isKicker(match[2])) continue;
      const after = endOfElement(html, match.index + match[0].length, match[1].toLowerCase());
      const next = nextTag(html, after);
      if (next === 'h1' || next === 'h2' || next === 'h3') {
        bad.push(rel);
        break;
      }
    }
  }
}

await walk(dist);
if (bad.length) {
  console.error('kicker-gate: a label or kicker sits directly above a heading');
  console.error(bad.join('\n'));
  process.exit(1);
}
console.log('kicker-gate: clean');
