// Fails when a kit block breaks the assembly rules.
// Scope is src/kit and src/pages/kit. The studio site is out of scope.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const roots = ['src/kit', 'src/pages/kit'];
const hits = [];
const jobs = new Map();
const generics = new Set(['sans-serif', 'serif', 'monospace', 'system-ui', 'inherit', 'initial']);

async function files(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await files(full, out);
    else if (/\.(astro|css|md)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const familyFromPackage = {
  outfit: 'Outfit',
  fredoka: 'Fredoka',
  'source-serif-4': 'Source Serif 4',
  fraunces: 'Fraunces',
  lora: 'Lora',
  'league-gothic': 'League Gothic',
  'ibm-plex-sans': 'IBM Plex Sans',
  'ibm-plex-sans-thai': 'IBM Plex Sans',
};

function namedFamilies(css) {
  const found = new Set();
  const re = /font-family:\s*([^;]+)/g;
  let match;
  while ((match = re.exec(css))) {
    for (const part of match[1].split(',')) {
      const name = part.trim().replace(/^['"]|['"]$/g, '');
      if (!name || name.startsWith('var(') || generics.has(name)) continue;
      found.add(name.replace(/ Thai$/, ''));
    }
  }
  return found;
}

function loadedFamilies(css) {
  const found = new Set();
  const re = /@fontsource\/([a-z0-9-]+)\//g;
  let match;
  while ((match = re.exec(css))) {
    const name = familyFromPackage[match[1]];
    if (!name) hits.push(`unknown font package @fontsource/${match[1]}`);
    else found.add(name);
  }
  return found;
}

const list = [];
for (const root of roots) list.push(...(await files(root)));

for (const file of list) {
  const rel = file.split(path.sep).join('/');
  const text = await readFile(file, 'utf8');
  const inSkin = rel.includes('/skins/');

  if (/\sstyle=/.test(text)) hits.push(`${rel}: inline style attribute`);
  if (/box-shadow\s*:/.test(text)) hits.push(`${rel}: box-shadow`);

  const styleBlocks = [...text.matchAll(/<style[\s\S]*?<\/style>/g)].map((m) => m[0]);
  const css = file.endsWith('.css') ? text : styleBlocks.join('\n');
  if (!inSkin && /#[0-9a-fA-F]{3,8}\b|\brgb\(|\bhsl\(/.test(css)) {
    hits.push(`${rel}: color literal outside a skin file`);
  }

  if (file.endsWith('.css') && /100vw|\.break-photo\b/.test(text)) {
    hits.push(`${rel}: full-bleed photo`);
  }

  const job = text.match(/\/\*\*\s*job:\s*(.+?)\s*\*\//);
  if (job) {
    const name = job[1];
    if (jobs.has(name)) hits.push(`${rel}: job "${name}" is already ${jobs.get(name)}`);
    else jobs.set(name, rel);
  }

  if (inSkin && file.endsWith('.css')) {
    const declared = namedFamilies(text);
    if (declared.size > 2) hits.push(`${rel}: ${declared.size} font families (${[...declared].join(', ')})`);
    const fontFile = rel.replace('/skins/', '/fonts/');
    if (fontFile !== rel) {
      const loaded = loadedFamilies(await readFile(fontFile, 'utf8'));
      if (loaded.size > 2) hits.push(`${fontFile}: loads ${loaded.size} families (${[...loaded].join(', ')})`);
      for (const name of declared) {
        if (!loaded.has(name)) hits.push(`${rel}: declares ${name} but ${fontFile} does not load it`);
      }
    }
  }

  if (rel.startsWith('src/kit/') && !rel.includes('/fonts/') && /@fontsource\//.test(text)) {
    hits.push(`${rel}: font import belongs in src/kit/fonts`);
  }

  const kicker = /class="([^"]*\b(?:label|kicker|eyebrow)\b[^"]*)"/;
  if (kicker.test(text) && /<(?:h1|h2|h3)\b/.test(text)) {
    const className = text.match(kicker)?.[1] ?? '';
    const whole = className.split(/\s+/).some((name) => /^(?:label|kicker|eyebrow)$/.test(name));
    if (whole) hits.push(`${rel}: eyebrow or kicker class`);
  }
}

for (const file of list.filter((item) => item.includes(`${path.sep}templates${path.sep}`) && item.endsWith('.astro') && !item.endsWith(`${path.sep}index.astro`))) {
  const text = await readFile(file, 'utf8');
  const imports = [...text.matchAll(/kit\/fonts\/([a-z0-9-]+)\.css/g)].map((match) => match[1]);
  if (imports.length !== 1) hits.push(`${file}: a template loads ${imports.length} skin font files`);
}

for (const file of list.filter((item) => item.endsWith('.astro'))) {
  const text = await readFile(file, 'utf8');
  if (!text.includes('<img')) continue;
  if (!text.includes('kit-wrap') && !text.includes('KitShell') && !file.endsWith('Photo.astro')) {
    hits.push(`${file}: photo is not in the kit column`);
  }
}

function channel(hex) {
  const raw = hex.replace('#', '');
  const h = raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw.slice(0, 6);
  const n = Number.parseInt(h, 16);
  return [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
}

function contrast(fill, ink) {
  const L = (hex) => {
    const [r, g, b] = channel(hex);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const a = L(fill);
  const b = L(ink);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

for (const file of list.filter((item) => item.includes(`${path.sep}skins${path.sep}`) && item.endsWith('.css'))) {
  const rel = file.split(path.sep).join('/');
  const text = await readFile(file, 'utf8');
  const fill = text.match(/--btn-fill:\s*(#[0-9a-fA-F]{3,8})/)?.[1];
  const ink = text.match(/--on-primary:\s*(#[0-9a-fA-F]{3,8})/)?.[1];
  if (!fill || !ink) {
    hits.push(`${rel}: filled buttons need --btn-fill and --on-primary`);
    continue;
  }
  const ratio = contrast(fill, ink);
  if (ratio < 4.5) hits.push(`${rel}: button text on fill is ${ratio.toFixed(2)}:1 (need 4.5:1)`);
}

const { existsSync, readdirSync, readFileSync } = await import('node:fs');
const decisionsText = await readFile('src/kit/decisions.ts', 'utf8');
const kitIndex = await readFile('src/pages/kit/index.astro', 'utf8');
const libraryDoc = await readFile('docs/block-library.md', 'utf8');
const tierCopy = `${kitIndex}\n${decisionsText}\n${libraryDoc}`;
if (/richer|visually upgraded/i.test(tierCopy)) hits.push('kit docs describe a paid tier as visually upgraded');
if (!kitIndex.includes('Same blocks on every tier')) hits.push('kit: tier limits must say the blocks are the same on every tier');
if (/tier === 'basic'[\s\S]{0,120}mark|tier !== 'free'[\s\S]{0,120}hero\/split/.test(tierCopy)) {
  hits.push('kit: a mark or a photo hero must not be required because the tier is Basic');
}
const siteNames = ['food', 'wellness', 'experiences', 'solo', 'hospitality'];
for (let i = 0; i < siteNames.length; i++) {
  const name = siteNames[i];
  const start = decisionsText.indexOf(`  ${name}: {`);
  const end = i + 1 < siteNames.length ? decisionsText.indexOf(`  ${siteNames[i + 1]}: {`) : decisionsText.length;
  const block = decisionsText.slice(start, end);
  const nav = block.match(/nav: \[([\s\S]*?)\],/)?.[1] ?? '';
  const hrefs = [...nav.matchAll(/href: '([^']+)'/g)].map((match) => match[1]);
  if (hrefs.length > 5) hits.push(`${name}: nav has ${hrefs.length} items (max 5)`);
  const actionLabel = block.match(/action:\s*\{[\s\S]*?label:\s*'([^']+)'/)?.[1];
  const navLabels = [...nav.matchAll(/label:\s*'([^']+)'/g)].map((match) => match[1]);
  if (actionLabel && navLabels.some((label) => label.toLowerCase() === actionLabel.toLowerCase())) {
    hits.push(`${name}: nav repeats the header action ${actionLabel}`);
  }
  const page = await readFile(`src/pages/kit/templates/${name}/index.astro`, 'utf8');
  if (!page.includes(`placed('${name}')`)) hits.push(`${name}: nav is not taken from the site decision`);
  const tier = block.match(/tier: '([^']+)'/)?.[1];
  const credit = /credit: true/.test(block);
  const formOn = /form: true/.test(block);
  if (tier === 'free' && !credit) hits.push(`${name}: a free template credits CNXweb`);
  if (tier !== 'free' && credit) hits.push(`${name}: a paid template does not credit CNXweb`);
  const folder = `src/pages/kit/templates/${name}`;
  const sources = readdirSync(folder).filter((file) => file.endsWith('.astro'));
  for (const file of ['index.astro', 'about.astro', 'privacy.astro', '404.astro']) {
    if (!sources.includes(file)) hits.push(`${name}: missing ${file}`);
    else if (!readFileSync(`${folder}/${file}`, 'utf8').includes(`placed('${name}')`)) {
      hits.push(`${name}: ${file} does not use the site nav`);
    }
  }
  const formFiles = sources.filter((file) => readFileSync(`${folder}/${file}`, 'utf8').includes('blocks/Form.astro'));
  if (formOn && formFiles.length !== 1) hits.push(`${name}: a Basic or Custom site has one contact form`);
  if (!formOn && formFiles.length) hits.push(`${name}: a free site has no contact form`);
  const aboutFile = `${folder}/about.astro`;
  if (tier === 'free') {
    if (hrefs.some((href) => href.includes('/about'))) hits.push(`${name}: a free site is one page and has no About page in the nav`);
    if (!page.includes('anchor="story"') && !page.includes('id="story"')) hits.push(`${name}: About in the nav needs an on-page story`);
  }
  if (existsSync(aboutFile)) {
    const about = readFileSync(aboutFile, 'utf8');
    if (/<img\b|photo=/.test(about)) hits.push(`${name}: the about page has a photo. Photos there are adults only, or none`);
    if (tier === 'free' && !about.includes('Basic and up')) hits.push(`${name}: the separate about page must be labeled Basic and up`);
    if (tier !== 'free' && !about.includes('<Story')) hits.push(`${name}: a Basic about page starts with story`);
  }
  for (const href of hrefs) {
    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (!page.includes(`id="${id}"`) && !page.includes(`anchor="${id}"`)) {
        hits.push(`${name}: nav ${href} has no matching anchor`);
      }
    } else if (href.startsWith('/kit/')) {
      const rel = `src/pages${href.replace(/\/$/, '')}.astro`;
      const index = `src/pages${href}index.astro`;
      if (!existsSync(rel) && !existsSync(index)) hits.push(`${name}: nav ${href} has no page`);
    }
  }
  for (const file of sources) {
    const text = readFileSync(`${folder}/${file}`, 'utf8');
    if (/mapSrc=/.test(text) && (/source: 'Google'/.test(text) || /variant="google"/.test(text))) {
      hits.push(`${name}/${file}: OpenStreetMap is paired with Google ratings or a Google visit`);
    }
  }
}

function walkHtml(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const file = `${dir}/${name.name}`;
    if (name.isDirectory()) walkHtml(file, out);
    else if (name.name.endsWith('.html')) out.push(file);
  }
  return out;
}
for (const file of walkHtml('dist/kit/templates')) {
  const html = readFileSync(file, 'utf8');
  const chunks = html.split(/<(?:section|header|footer|script)\b/);
  chunks.forEach((chunk, index) => {
    if (index === 0) return;
    const count = (chunk.match(/kit-btn--fill/g) || []).length;
    if (count > 1) hits.push(`${file}: ${count} primary buttons in one section`);
  });
}

const keyed = await readFile('src/kit/site-config.ts', 'utf8');
if (/AIza[0-9A-Za-z_-]{10,}/.test(keyed) || /AIza[0-9A-Za-z_-]{10,}/.test(decisionsText)) {
  hits.push('a Google Maps key is hard-coded');
}

const templateHtml = walkHtml('dist/kit/templates');
const titles = new Map();
for (const file of templateHtml) {
  const html = readFileSync(file, 'utf8');
  if (!html.includes('noindex')) hits.push(`${file}: preview must stay noindex`);
  if (!html.includes('rel="canonical"')) hits.push(`${file}: missing canonical`);
  if (!/<header\b/.test(html) || !/<nav\b/.test(html) || !/<main\b/.test(html) || !/<footer\b/.test(html)) {
    hits.push(`${file}: needs header, nav, main, and footer`);
  }
  if (html.includes('lang=th') || html.includes('?lang=')) hits.push(`${file}: language switch with no Thai pages`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const description = html.match(/name="description" content="([^"]*)"/)?.[1] ?? '';
  const key = `${title}||${description}`;
  if (titles.has(key)) hits.push(`${file}: title and description match ${titles.get(key)}`);
  else titles.set(key, file);
  if (/<img\b(?![^>]*\balt=)/.test(html)) hits.push(`${file}: an image has no alt`);
  if (/class="kit-qr"(?![^>]*\bsrc=)/.test(html)) hits.push(`${file}: empty media box`);
  if (file.includes('/about/') && (html.match(/<h1\b/g) || []).length !== 1) {
    hits.push(`${file}: an about page needs exactly one h1`);
  }
  if (!file.endsWith('dist/kit/templates/index.html') && !html.includes('LocalBusiness')) {
    hits.push(`${file}: missing LocalBusiness`);
  }
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('?')) continue;
    const [path, hash] = href.split('#');
    if (!path && hash && !html.includes(`id="${hash}"`)) hits.push(`${file}: broken #${hash}`);
    if (path.startsWith('/kit/') && !/\.[a-z0-9]+$/i.test(path)) {
      const rel = path.replace(/^\//, '').replace(/\/$/, '');
      const page = `dist/${rel}/index.html`;
      const filePage = `dist/${rel}.html`;
      if (!existsSync(page) && !existsSync(filePage)) hits.push(`${file}: broken link ${href}`);
      if (hash && existsSync(page) && !readFileSync(page, 'utf8').includes(`id="${hash}"`) && !readFileSync(page, 'utf8').includes(`anchor="${hash}"`)) {
        hits.push(`${file}: ${href} has no anchor`);
      }
    }
  }
}
const headerSrc = await readFile('src/kit/blocks/Header.astro', 'utf8');
if (!headerSrc.includes('aria-expanded')) hits.push('header toggle is missing aria-expanded');
const kitCss = await readFile('src/kit/kit.css', 'utf8');
if (!kitCss.includes(':focus-visible')) hits.push('kit is missing a visible focus style');
for (const file of await files('src/kit')) {
  if (!file.endsWith('.css')) continue;
  const text = await readFile(file, 'utf8');
  if (/--heading-case:\s*uppercase/.test(text) || /h[1-6][^{]*\{[^}]*text-transform:\s*uppercase/.test(text)) {
    hits.push(`${file}: headings must stay sentence case`);
  }
}

const manifest = JSON.parse(await readFile('src/kit/image-manifest.json', 'utf8'));
const exampleSrc = await readFile('src/kit/example-links.ts', 'utf8');
const demoChat = new Set([...exampleSrc.matchAll(/'(https?:[^']+|tel:[^']+)'/g)].map((match) => match[1]));
const businesses = {
  food: 'North Gate Kitchen',
  wellness: 'Palm Lane Massage',
  experiences: 'Old Wall Walks',
  solo: 'Lantern Visa Desk',
  hospitality: 'Canal House Rooms',
};
const freeTiers = new Set(['food', 'wellness', 'experiences', 'hospitality']);
const previewHost = /(^|\.)github\.io$|(^|\.)cnxweb\.example$|^localhost$|^127\.0\.0\.1$/;

function kitPath(value) {
  const clean = value.split('?')[0].split('#')[0];
  if (!/\.(webp|svg|png|jpe?g|gif)$/i.test(clean)) return '';
  const at = clean.indexOf('/kit/');
  return at === -1 ? '' : clean.slice(at);
}

function realChat(href) {
  if (/^https:\/\/line\.me\/(?:R\/)?ti\/p\/[^/?#]+/.test(href)) return true;
  if (/^https:\/\/wa\.me\/(?!6653000221$)\d{8,}\/?$/.test(href)) return true;
  if (/^tel:\+(?!6653000221$)\d{8,}$/.test(href)) return true;
  if (/^https:\/\/(?:www\.)?instagram\.com\/[A-Za-z0-9._]{2,}\/?$/.test(href)) return true;
  if (/^https:\/\/m\.me\/[^/?#]+/.test(href)) return true;
  return false;
}

function isChat(href) {
  return /line\.me|wa\.me|instagram\.com|messenger\.com|^tel:/i.test(href);
}

for (const file of walkHtml('dist')) {
  const html = readFileSync(file, 'utf8');
  const onKit = file.includes(`${path.sep}kit${path.sep}`) || file.includes('/kit/');
  if (/lorem ipsum|\bTBD\b|\bTODO\b|your name here|\[insert /i.test(html)) {
    hits.push(`${file}: placeholder text`);
  }
  if (/class="kit-qr"(?![^>]*\bsrc=)/.test(html) || /<img\b[^>]*src=""/.test(html)) {
    hits.push(`${file}: empty image slot`);
  }
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const local = kitPath(match[1]);
    if (!local) continue;
    const record = manifest[local];
    if (!record?.source || !record?.permission) hits.push(`${file}: ${local} has no image source record`);
    else if (!['owner', 'licensed', 'demo-only'].includes(record.permission)) hits.push(`${file}: ${local} permission is not owner, licensed, or demo-only`);
    else if (record.permission === 'demo-only' && !onKit) hits.push(`${file}: demo image ${local} is outside the kit`);
    const disk = `dist${local}`;
    if (!existsSync(disk)) hits.push(`${file}: missing image ${local}`);
  }
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (!isChat(href)) continue;
    const allowedDemo = onKit && demoChat.has(href);
    if (!allowedDemo && !realChat(href)) hits.push(`${file}: chat link has no account id (${href})`);
    if (!onKit && (demoChat.has(href) || /6653000221/.test(href))) hits.push(`${file}: leftover kit demo chat link`);
  }
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical) {
    const origin = process.env.PUBLIC_PREVIEW === 'true'
      ? 'https://lilygoose89.github.io'
      : (process.env.CNX_SITE || 'https://cnxweb.example');
    const host = new URL(canonical, origin).host;
    const preview = previewHost.test(host);
    const noindex = html.includes('noindex');
    if (preview && !noindex) hits.push(`${file}: preview host ${host} is missing noindex`);
    if (!preview && noindex) hits.push(`${file}: production host ${host} still sends noindex`);
  }
}

for (const [slug, name] of Object.entries(businesses)) {
  const home = `dist/kit/templates/${slug}/index.html`;
  const missing = `dist/kit/templates/${slug}/404/index.html`;
  if (!existsSync(missing)) hits.push(`${slug}: missing 404 page`);
  else {
    const page = readFileSync(missing, 'utf8');
    if (!page.includes(`/kit/templates/${slug}/`) && !page.includes('Back to')) hits.push(`${slug}: 404 does not link home`);
  }
  for (const file of walkHtml(`dist/kit/templates/${slug}`)) {
    const html = readFileSync(file, 'utf8');
    const h1 = html.match(/<h1\b/g) || [];
    if (h1.length !== 1) hits.push(`${file}: ${h1.length} h1 headings`);
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
    const description = html.match(/name="description" content="([^"]*)"/)?.[1] ?? '';
    if (!title.includes(name) || !description) hits.push(`${file}: title and description must name ${name}`);
    if (!html.includes('property="og:image"') || !html.includes('rel="icon"')) {
      hits.push(`${file}: missing social image or favicon`);
    }
    const credited = [...html.matchAll(/Ratings from ([^.<]+)\./g)].map((item) => item[1].trim());
    const shown = ['Google', 'Facebook', 'GetYourGuide', 'TripAdvisor'].filter((source) => html.includes(`${source} `) && new RegExp(`${source} \\d`).test(html));
    const embed = html.includes('google.com/maps/embed');
    for (const source of credited) {
      if (source === 'Google' && (shown.includes('Google') || embed)) continue;
      if (!shown.includes(source)) hits.push(`${file}: credit for ${source} but that source is not on the page`);
    }
    for (const source of shown) {
      if (!credited.includes(source)) hits.push(`${file}: ${source} rating has no credit`);
    }
    if (/Hours and address from Google|Place details and ratings from Google/.test(html)) {
      hits.push(`${file}: Google credit does not match the data on the page`);
    }
  }
  if (existsSync(home)) {
    const html = readFileSync(home, 'utf8');
    const credit = html.includes('Made by CNXweb');
    if (freeTiers.has(slug) && !credit) hits.push(`${slug}: a free site must credit CNXweb`);
    if (slug === 'solo' && credit) hits.push(`${slug}: a Basic site must not credit CNXweb`);
  }
}

for (const file of walkHtml('dist')) {
  const html = readFileSync(file, 'utf8');
  const kitPage = file.includes(`${path.sep}kit${path.sep}`);
  if (html.includes('data-demo="kit"') && !kitPage) hits.push(`${file}: kit demo flag is outside /kit/`);
  const exampleForm = /<form\b[^>]*\baction="(?:|https:\/\/example\.com[^"]*)"/i.test(html);
  if (exampleForm && (!kitPage || !html.includes('data-demo="kit"'))) {
    hits.push(`${file}: form endpoint is empty or on example.com`);
  }
  const templatePage = file.includes(`${path.sep}kit${path.sep}templates${path.sep}`);
  if (templatePage && /national ID/i.test(html)) hits.push(`${file}: a credential names an ID document`);
  if (templatePage && (html.match(/Languages spoken/g) || []).length > 1) hits.push(`${file}: languages spoken more than once`);
  if (templatePage) {
    let seenH2 = false;
    for (const level of [...html.matchAll(/<h([123])\b/g)].map((item) => item[1])) {
      if (level === '2') seenH2 = true;
      if (level === '3' && !seenH2) hits.push(`${file}: an h3 has no h2 before it`);
    }
    if (file.endsWith(`${path.sep}privacy${path.sep}index.html`)) {
      const features = new Set((html.match(/data-features="([^"]*)"/)?.[1] ?? '').split(/\s+/).filter(Boolean));
      if (!html.includes('is responsible') || !html.includes('Last updated')) hits.push(`${file}: privacy notice is missing the baseline`);
      if (html.includes('sends messages to') !== features.has('form')) hits.push(`${file}: privacy form section does not match the feature list`);
      if (html.includes('visit counter') !== features.has('analytics')) hits.push(`${file}: privacy analytics section does not match the feature list`);
      if (html.includes('embedded from Google') !== features.has('embed')) hits.push(`${file}: privacy map section does not match the feature list`);
      if (html.includes('leave this site') !== features.has('platforms')) hits.push(`${file}: privacy platform section does not match the feature list`);
    }
  }
}

const spelling = [
  [/\benquiry\b/i, 'inquiry'],
  [/\blicence\b/i, 'license'],
  [/\bColour\b/, 'Color'],
];
for (const file of await files('src')) {
  if (!/\.(astro|ts|css|mjs)$/.test(file)) continue;
  const text = await readFile(file, 'utf8');
  if (text.includes('example.com')) hits.push(`${file}: example.com is not allowed`);
  for (const [pattern, instead] of spelling) {
    if (pattern.test(text.replace(/api\/enquiry/g, ''))) hits.push(`${file}: use ${instead}`);
  }
}

const definedIds = new Set([... (await readFile('src/kit/variant-notes.ts', 'utf8')).matchAll(/'([a-z0-9-]+\/[a-z0-9-]+)':/g)].map((item) => item[1]));
const referenced = await readFile('src/pages/kit/index.astro', 'utf8');
for (const id of referenced.matchAll(/code="([^"]+)"/g)) {
  if (!definedIds.has(id[1])) hits.push(`library id ${id[1]} is not defined`);
}

if (!hits.length) {
  const { createServer } = await import('node:http');
  const { extname } = await import('node:path');
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    const file = `dist${pathname}`;
    if (!existsSync(file)) {
      res.writeHead(404);
      res.end('missing');
      return;
    }
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  try {
    const { chromium } = await import('playwright');
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    const names = ['food', 'wellness', 'experiences', 'solo', 'hospitality'];
    for (const name of names) {
      const page = await browser.newPage({ viewport: { width: 390, height: 800 } });
      await page.goto(`http://127.0.0.1:${port}/kit/templates/${name}/`, { waitUntil: 'networkidle' });
      const menu = page.getByRole('button', { name: 'Menu' });
      await menu.click();
      const expanded = await menu.getAttribute('aria-expanded');
      if (expanded !== 'true') hits.push(`${name}: Menu did not set aria-expanded`);
      const links = page.getByRole('navigation', { name: 'Primary' }).getByRole('link');
      const count = await links.count();
      if (!count) hits.push(`${name}: Menu opened with no nav items`);
      for (let i = 0; i < count; i += 1) {
        const link = links.nth(i);
        const box = await link.boundingBox();
        if (!box || box.width < 8 || box.height < 8) hits.push(`${name}: nav item ${i + 1} is not tappable`);
      }
      await page.keyboard.press('Escape');
      if ((await menu.getAttribute('aria-expanded')) !== 'false') hits.push(`${name}: Escape did not close the menu`);
      await menu.click();
      if ((await menu.getAttribute('aria-expanded')) !== 'true') hits.push(`${name}: Menu did not reopen`);
      await menu.click();
      if ((await menu.getAttribute('aria-expanded')) !== 'false') hits.push(`${name}: a second tap did not close the menu`);
      await page.close();
    }
    await browser.close();
  } catch (error) {
    hits.push(`menu browser test failed: ${error.message}`);
  }
  server.close();
}

if (hits.length) {
  console.error('kit-check: failed');
  console.error(hits.join('\n'));
  process.exit(1);
}

console.log(`kit-check: clean (${jobs.size} jobs)`);
