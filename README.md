# CNX Web

Design draft for CNX Web, the web-design arm of [CNXlocal](https://cnxlocal.com). Static site, built with Astro 5.

Nothing here is the live site. `robots.txt` is `Disallow: /`, and every page sends `noindex, nofollow`. Do not flip either until launch. Do not deploy to Cloudflare, do not change DNS, and do not push to `master` from a draft task.

A free site in the product would live at `yourbusiness.[our-domain]` and sit alongside a CNXlocal directory listing. The domain is not chosen. Page copy keeps the `[our-domain]` placeholder. Canonical URLs on a root-domain build use `CNX_SITE`, or the reserved stand-in `https://cnxweb.example` when that variable is unset. `cnxweb.example` is not a domain we own and it is not written into the visible pages.

The build tracker (`/build-tracker/`) records the design system and the showcase approach. It stays noindex, and the sitemap leaves it out.

## Run locally

```bash
pnpm install
pnpm dev
```

The dev server is http://127.0.0.1:4477

## Static build

```bash
pnpm build
pnpm preview
```

`pnpm build` is the root-domain build (`base: /`). It writes HTML to `dist/`.

`pnpm build:preview` sets `PUBLIC_PREVIEW=true`. That build uses `site` `https://lilygoose89.github.io` and `base` `/cnx-web`, and it adds the draft preview bar. Use it only for GitHub Pages.

## Showcase

Client sites are not wrapped in the CNX Web header. `/work/` is a neutral index of screenshots. Each case study adds a phone frame and a few facts. The site itself (`/sample/…`, and the CNX Pole draft at `/sites/cnxpole/`) keeps its own CSS and carries a one-line “Built by CNX Web” bar. The reasoning is on the build tracker.

Five businesses under `/sample/` are fictional: Mango Door (cafe), Jasmine Hour (massage), Alley Rooms (guesthouse), Ladder & Latch (home repair), Sunday Clay (pottery class). CNX Pole is a real studio. That page is a draft example, the owner has not approved it, and it is not a launch.

Portfolio screenshots are generated from the built pages:

```bash
pnpm build
pnpm preview
pnpm capture
pnpm build
```

`pnpm capture` reads http://127.0.0.1:4477 and writes `public/work/shots/` plus `public/og/card.png`. The second build copies those files into `dist/`.

## GitHub Pages preview

The preview URL is https://lilygoose89.github.io/cnx-web/

It is published from the orphan branch `pages-preview` (the contents of `dist/` from `pnpm build:preview`, including `.nojekyll`). The workflow `.github/workflows/pages-preview.yml` rebuilds that branch on pushes to `main` and to `cursor/**`. It does not deploy to Cloudflare.

The preview build is noindex on every page, and `robots.txt` is still `Disallow: /`.

GitHub only reads a `robots.txt` at the host root (`https://lilygoose89.github.io/robots.txt`). A file at `/cnx-web/robots.txt` does not govern the whole host. The meta tag is the control that applies to this project site. Both are still shipped.

Pages source in the repo settings: branch `pages-preview`, folder `/`.

## Cloudflare Pages

Not deployed. When someone does deploy, the project serves `dist/` and the Pages Functions in `functions/`.

`wrangler.toml` sets `pages_build_output_dir = "dist"`. It has no account id and no secrets.

```bash
pnpm build
npx wrangler pages dev dist
npx wrangler pages deploy dist --project-name cnx-web
```

Do not point DNS at the project until launch. Do not set `PUBLIC_PREVIEW` on that build. Set `CNX_SITE` to the real origin once the domain is chosen, then rebuild so canonical URLs match.

### Forms and Brevo

Claim, contact, and custom forms `POST` to `/api/enquiry`. `functions/api/enquiry.js` checks the consent box and emails the message through Brevo. Set these in the Cloudflare Pages project (or in `.dev.vars` for `wrangler pages dev`). Do not commit them.

| Variable | Role |
| --- | --- |
| `BREVO_API_KEY` | Brevo API key. Secret. |
| `BREVO_SENDER_EMAIL` | From address on the CNX Web inbox’s domain. |
| `BREVO_TO_EMAIL` | Where enquiries are delivered. |
| `BREVO_SENDER_NAME` | Optional. Defaults to `CNX Web`. |

Copy `.dev.vars.example` to `.dev.vars` for local function dev. If the variables are missing, the function returns an error and does not store the message. GitHub Pages cannot run the function. The preview says so on the form. A successful send redirects to `/thanks/`.

The consent checkbox is required. The privacy notice is `/privacy/`.

### Analytics

The consent banner is not on the site. The component is still in `src/components/ConsentBanner.astro`, and it is not imported by `BaseLayout`. Google does not load.

When analytics should actually run: set `PUBLIC_GA_MEASUREMENT_ID` at build time (see `.env.example`) and mount `<ConsentBanner />` in `BaseLayout` again. Allow / No thanks is stored in `localStorage` under `cnx-analytics`. The script is added only after Allow, and only when an ID was present at build time.

The sticky LINE button is also off until a LINE account exists. Contact leads with the form.

## Launch checklist

Still Lily’s decisions, not facts this repo should invent:

- Prices (everything is ฿—)
- The domain name, and `CNX_SITE`
- Who is chosen for the free site each month
- The legal entity, and a privacy contact email
- The 24-month retention line in the privacy notice, if it should change
- Brevo key and inbox
- GA4 measurement ID
- Whether CNX Pole may be shown with its name
- Turnaround, in days
- Ownership, export, and whose name a domain is registered in
- Which languages, and who checks Thai
- Free-tier hosting, SSL, revisions, and anything past the directory page
- What Custom includes
- LINE, WhatsApp, and email for CNX Web
- Portraits

When those are settled and the site should be indexed: remove `noindex, nofollow` in `src/layouts/Document.astro`, replace `public/robots.txt` with an allow rule, set `CNX_SITE`, rebuild the root-domain config (`PUBLIC_PREVIEW` unset), and only then deploy. Leave the GitHub Pages preview noindex if it stays up.

## Sample photos

The five fictional samples use photographs from [Unsplash](https://unsplash.com/license). The Unsplash License allows use, including commercial use, without attribution. These files are the ones in `public/samples/`:

| File | Unsplash photo |
| --- | --- |
| `mango/coffee.jpg` | photo-1495474472287-4d71bcdd2085 |
| `mango/interior.jpg` | photo-1554118811-1e0d58224f24 |
| `mango/food.jpg` | photo-1567620905732-2d1ec7ab7445 |
| `jasmine/massage.jpg` | photo-1544161515-4ab6ce6db874 |
| `jasmine/spa.jpg` | photo-1540555700478-4be289fbecef |
| `alley/exterior.jpg` | photo-1566073771259-6a8506099945 |
| `alley/room.jpg` | photo-1616594039964-ae9021a400a0 |
| `alley/bed.jpg` | photo-1505693416388-ac5ce068fe85 |
| `clay/wheel.jpg` | photo-1565193566173-7a0ee3dbe261 |
| `clay/bowls.jpg` | photo-1610701596007-11502861dcfa |
| `ladder/tools.jpg` | photo-1504148455328-c376907d081c |

CNX Pole still uses the studio’s own images already in this repo. Those are not Unsplash photos.

## Stack

- Astro 5, `output: 'static'`
- League Gothic for marketing headings
- IBM Plex Sans for body, with IBM Plex Sans Thai in the stack
- Sample sites bring their own fonts (Fraunces, Outfit, Lora, Oswald, Permanent Marker, Fredoka on the CNX Pole draft)

Fonts are self-hosted. The draft does not call Google Fonts at runtime. Google Analytics is the only Google script, and only after consent.
