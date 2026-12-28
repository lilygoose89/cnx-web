# Repo and deploy

Repository: `lilygoose89/cnx-web`. It is public. Stack: Astro 5, static output, pnpm. Fonts are self-hosted through Fontsource.

## Branches

State as of Dec 14 2026:

| Branch | What it holds | Last commit |
| --- | --- | --- |
| `master` | The repository default branch. Only a README (initial commit). | Nov 23 2026 |
| `main` | An older source snapshot: `src/styles/app.css`, `pole.css`, `package.json`, README. No block kit and no docs. `main` is an ancestor of the `cursor/` branch. | Nov 22 2026, 21:48 (UTC+7) |
| `cursor/showcase-and-preview-2f87` | The current source: the studio pages, the block kit (`src/kit`), skins, build checks and the `docs/` folder. Open pull request #1 asks to merge it into `main`. | Dec 12 2026, 20:42 (UTC+7) |
| `pages-preview` | The built preview only (the contents of `dist/` from `pnpm build:preview`, plus `.nojekyll`). Orphan branch, rewritten on every publish. | Dec 12 2026, 20:42 (UTC+7) |
| `assets/past-clients` | Screenshots of past client sites for Portfolio. | Dec 3 2026 |

In practice the current source branch is `cursor/showcase-and-preview-2f87`, not `main`. These docs were added there because that is where the existing `docs/` files live, and because a push to `main` would republish the preview from the older source (see below).

Do not push to `master` from a draft task.

## Preview deploy

- The preview is at https://lilygoose89.github.io/cnx-web/. GitHub Pages serves the `pages-preview` branch, folder `/`.
- `.github/workflows/pages-preview.yml` runs on pushes to `main` and to `cursor/**`, and on manual dispatch. It installs with pnpm, runs the style checks as report-only, builds with `pnpm build:preview`, and force-pushes `dist/` to `pages-preview`.
- Because both `main` and `cursor/**` publish to the same preview, whichever was pushed last wins. Pushing to `main` today would replace the current preview with a build of the older `main` source.
- The workflow does not deploy to Cloudflare and does not change DNS.
- The preview is noindex: every page sends `noindex, nofollow` and `robots.txt` is `Disallow: /`. Do not change either until launch, and launch needs the owner's approval.

## Production

Not deployed. The README describes a future Cloudflare Pages deploy of `dist/` with the Pages Functions in `functions/`. Forms post to `/api/enquiry`, which emails through Brevo using environment variables set in Cloudflare. Those variables are never committed. GitHub Pages cannot run the function. Do not point DNS at the project until launch.

## Local commands

```bash
pnpm install
pnpm dev             # http://127.0.0.1:4477
pnpm build           # root-domain build into dist/ (Astro only)
pnpm qa:gates        # optional: the five checks, on-demand only (when Lily asks)
pnpm build:preview   # GitHub Pages build with base /cnx-web and the draft preview bar
pnpm preview
pnpm design:check    # stylelint plus the report-only design gate
pnpm kit:check       # kit assembly rules
pnpm capture         # portfolio screenshots from a running preview server
```

Stop any local preview server when you are done looking at it.

## Where things live

- `src/pages/`: studio pages, plus `src/pages/kit/` for the block kit and the five template examples.
- `src/kit/`: kit blocks, skins (`skins/`), fonts, and `recipes.ts` (template recipes).
- `src/styles/`: `app.css` (studio), `showcase.css`, `pole.css` (a client site's own CSS), `client-reset.css`.
- `docs/`: this library.
- `scripts/`: build checks and screenshot capture.
- `/build-tracker/` on the site: an internal record of the design system. It stays noindex.
