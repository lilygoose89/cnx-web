# CNX Web

Design draft for CNX Web, the web-design arm of [CNXlocal](https://cnxlocal.com). Static site, built with Astro 5. No hosting, no form backend, no analytics.

A free site in this product would live at `businessname.cnxweb.com` and sit alongside a CNXlocal directory listing. This repository is the marketing draft, a non-working claim form, a fictional sample business site, and a build tracker.

The build tracker (`/build-tracker/`) records which CNXlocal tokens and components were kept, and what was stripped.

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

`pnpm build` writes HTML to `dist/`. That folder is what can be published as a static site on Cloudflare later. There is no adapter and no server function.

## Stack

- Astro 5, `output: 'static'`
- League Gothic for headings (same face as CNXlocal)
- IBM Plex Sans for body, with IBM Plex Sans Thai in the stack
- Tokens copied from the live CNXlocal stylesheet

Fonts are self-hosted. The draft does not call Google Fonts at runtime.
