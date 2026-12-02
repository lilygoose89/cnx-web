/**
 * Screenshots from a running site (default http://127.0.0.1:4477).
 * Writes portfolio shots and the Open Graph card into public/.
 * Run after `pnpm build && pnpm preview`. Then build again so dist picks them up.
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const origin = process.env.CAPTURE_ORIGIN || 'http://127.0.0.1:4477';
const root = path.resolve(import.meta.dirname, '..');
const shots = path.join(root, 'public/work/shots');
const ogDir = path.join(root, 'public/og');

const pages = [
  ['mango-door', '/sample/mango-door/'],
  ['jasmine-hour', '/sample/jasmine-hour/'],
  ['alley-rooms', '/sample/alley-rooms/'],
  ['ladder-latch', '/sample/ladder-latch/'],
  ['sunday-clay', '/sample/sunday-clay/'],
  ['cnxpole', '/sites/cnxpole/'],
];

await mkdir(shots, { recursive: true });
await mkdir(ogDir, { recursive: true });

const browser = await chromium.launch();
const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const phone = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});

async function shoot(page, href) {
  await page.goto(origin + href, { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  const shot = page.locator('[data-shot]');
  if (await shot.count()) {
    await shot.first().evaluate((el) => {
      const bar = document.querySelector('.client-header, .pole-header, .mango-bar, .jasmine-bar, .alley-bar, .clay-bar');
      const offset = bar ? bar.getBoundingClientRect().height + 12 : 0;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo(0, Math.max(0, top));
    });
  }
  await page.waitForTimeout(250);
}

for (const [name, href] of pages) {
  await shoot(desktop, href);
  await desktop.screenshot({ path: path.join(shots, `${name}.png`) });
  await shoot(phone, href);
  await phone.screenshot({ path: path.join(shots, `${name}-phone.png`) });
  console.log(name);
}

await desktop.setViewportSize({ width: 1200, height: 630 });
await shoot(desktop, '/og-card/');
await desktop.screenshot({ path: path.join(ogDir, 'card.png') });
console.log('og card');

await browser.close();
