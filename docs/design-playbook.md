# CNXweb design playbook

The source for the CNXweb site and every client site built from this factory. It supersedes scattered notes on the build tracker. The brand is written CNXweb.

## Tokens

Ink `--color-dark` `#00272b`. Mint `--color-highlight` `#afe3c0`. Background `--color-bg` `#f5f0e8`. Paper-2 `--paper-2` `#ebe4d8`. Hair `--hair` `1px solid #00272b1a`. Edge `--edge` `1px solid #00272b`. Headings are League Gothic. Body is IBM Plex Sans, with IBM Plex Sans Thai. Labels are `--label-size` `0.75rem`, letter-spaced capitals. Corners are square, except raised surfaces and buttons, which use `--radius-tactile` `10px`. A soft shadow is only `--shadow-raised` (`3px 3px 8px` ink at 30%). A hard shadow is only `--btn-shadow` (`2px 2px 0 #00272b`), `--btn-shadow-hover` (`1px 1px 0 #00272b`), and `--btn-shadow-press` (`none`). Soft means a surface. Hard means you can press it. Every raised surface also keeps a 1px ink edge.

## Recipes

Each recipe has one job. Use it for that job only.

**`.frame` / `.card--edge`.** Purpose: hold an artifact. When: a screenshot, browser frame, phone, listing mock, or Maps card. When not: a menu entry, a tier, or a story. Constraint: exactly one `--edge`, plus the browser bar. No second border on the image.

**`.btn`.** Purpose: an action. When: one secondary next to a primary. When not: a text link. Constraint: 1px ink edge and a hard offset, `--btn-shadow`, with no blur. Hover moves it `1px` and tightens the offset. Press moves it `2px` and drops the shadow. `prefers-reduced-motion` removes the move. `.btn--primary` is mint fill, ink edge, ink text. Buttons keep `--radius-tactile`. The hard offset is what says “press”; a square corner would split buttons from the rounded cards you can also press.

**`.field`.** Purpose: an input. When: a form control. When not: a card. Constraint: hairline border. Focus is a mint outline. No shadow.

**`.card`.** Purpose: a highlight, chosen by what it holds. When: a raised paper-2 card in a menu, or a tier. Ink fill, for Custom only. When not: a photo, a section break, or a second frame around a window. Constraint: raised, with `--radius-tactile`, `--shadow-raised`, and a 1px ink edge. No hover unless the card itself is the link. Home’s menu cards are the link. On hover they take the hard offset, the same press as a button, so the soft shadow stays the resting surface. Tiers in a row stretch to one height, and each tier’s button sits at the bottom of its card.

**`.ledger`.** Purpose: a list of facts. When: trust points, FAQ, price and ownership. When not: a menu of pages. Constraint: a top hairline on each row. No outline. No mint fill.

**`.label`.** Purpose: a functional name. When: a footer column title, the studio label on Portfolio, or a portfolio ledger key. When not: a kicker above a heading. Constraint: `font-size: var(--label-size)` exactly. Never a smaller size. Never outlined. Never placed directly above an `h1`, `h2`, or `h3`.

**`.callout`.** Purpose: a short note. When: one aside. When not: a section. Constraint: paper-2 fill, no border.

**`.cells`.** Purpose: a grid of real client sites. When: several works share a row. When not: the studio piece, which stands alone. Constraint: hairlines on the cells. Each site is a `.window`. Portfolio uses real client work only. No fictional samples.

**`.set` / pair.** Purpose: two related artifacts. When: a listing beside its site. When not: a menu. Constraint: no outer box on the pair. Hairline between the columns. Each artifact keeps its own single edge.

**`.break-rule`.** Purpose: a pause. When: the topic shifts and the mood does not. It is the default. When not: the biggest shift on the page, or the same break as the one before it. Constraint: one content-width `--edge`, with space above and below.

**`.break-split`.** Purpose: a person or place with a story. When: the photo has a natural ratio worth keeping. When not: a banner, or a thumbnail. Constraint: the photo keeps its ratio. About 5 of 12 columns. Top-aligned with the heading. Large.

**`.break-tint`.** Purpose: a set that belongs together. When: a menu or a list. When not: a single sentence, or a photo. Constraint: full-width paper-2. No extra frame around the set.

**`.break-chapter`.** Purpose: a mood shift. When: the page turns, for example from the pitch to the form. When not: a small topic change, or the same break as the one before it. Constraint: a large League Gothic heading alone, with generous space. No rule. No photo.

**`.window`.** Purpose: show a site. When: every client site and the studio piece. When not: a portrait of a person, or a decoration. Constraint: a thin title bar and a small IBM Plex Sans address. The screenshot sits inside, `object-position: top`, so the site’s header stays in frame. Raised with the soft shadow and an ink edge. Hover and the hard offset only when the window itself is a link.

**Header.** Purpose: the same left and right edges as the page. When: every marketing page. Constraint: the bar uses the section’s padding and the `1100px` container, so the wordmark’s left edge is the heading’s left edge. Three zones: wordmark left, nav centered on the bar (`1fr auto 1fr`), the claim button on the right edge. One center line. Below `64rem` the nav collapses and the menu sits on the right.

**Footer.** Purpose: the way out, in columns. When: every page. Constraint: the content grid. Brand, then Studio, Work with us, and Info, each with a `.label`. Links are left-aligned. A price line sits under the columns. A hairline row carries the copyright and the CNXlocal link. Narrow widths go to two columns, then one.

**`.maps-card`.** Purpose: a listing beside a site. When: the proof pair on the free page, or a before-state on a case study. When not: a browser window, or a decoration. Constraint: phone-ish, raised, ink edge, same top line as the window beside it. No hover. The photo is the listing photo, not a second copy of the site.

**`.apply-grid`.** Purpose: a long form with what happens next. When: the free-site entry. When not: a short contact form. Constraint: the form panel is about 7 of 12 columns and stays raised. The steps are a flat text column, no shadow, sticky under the header. On a phone the steps sit above the form. Field groups are separated by space, not by kickers.

**Raised surfaces.** Purpose: make the work and the form feel tactile. When: a window, a Maps card, the form panel, a highlight card, or a tier, at rest. When not: a static screenshot’s hover, the “what happens next” column, a ledger, or a label. Constraint: `--shadow-raised` plus a 1px ink edge. The soft shadow does not move. A control, or a card or window that is itself a link, takes the hard offset when you act on it. Fields take a mint focus outline and no shadow. `prefers-reduced-motion` removes the shift.

Never use the same break twice in a row. Every break recipe owns its own vertical spacing. A neighboring section does not cancel it.

## Page jobs

Home is an editorial menu. It is not the offer page. The free website is the offer. Portfolio shows the work. Packages is the price page, downstream of the offer. Tiers are hairline rows, with what is included and what is not. A short numbered launch sits under them. The FAQ is grouped by topic. How we build is the checks. Contact is LINE, then hi@cnxlocal.com.

The block library at `/kit/` is a separate, unbranded kit for assembling client sites. Its names are in `docs/block-library.md`. It is preview only. Studio pages do not use those blocks.

## Typography

Two families only. Headings are League Gothic. Body is IBM Plex Sans, with IBM Plex Sans Thai as the script fallback. A hosted client site may keep its own type. CNXweb pages may not.

Body copy is `--text-body` `18px`. The heading scale, at a 16px root, is:

- `--text-h1` `clamp(2.25rem, 4.5vw, 4.5rem)` — 36px to 72px
- `--text-h2` `clamp(1.75rem, 2.6vw, 2.5rem)` — 28px to 40px
- `--text-h3` `1.5rem` — 24px
- `--text-h4` `1.25rem` — 20px
- `--text-h5` `1.125rem` — 18px
- `--text-h6` `1rem` — 16px

Nothing on a CNXweb page is larger than 72px. Small UI (labels, nav, the window address) may sit under 18px.

Tracking runs inverse to size. `--tracking-display` is `0` on headings and the wordmark. Never use positive tracking on a large heading. `--tracking-label` is `0.06em`, only on the small functional labels.

One small size, `--label-size`, and only for functional labels: form fields, footer column titles, the studio label on Portfolio, and portfolio ledger keys. No eyebrows or kickers above headings on CNXweb. A heading starts the section. Trust points use a bold lead-in in the body, not an uppercase micro-label. Portfolio shows real client work only. There are no fictional samples.

Buttons keep the hard offset. Hover and press move over `120ms ease-out`. `prefers-reduced-motion` removes the move.

## Photo rules

Match the photo’s orientation to the recipe. Never crop a portrait into a strip. Never repeat a photo on a page. Never use a full-width photo. Client photos stay inside that client’s portfolio artifacts and case study. No children. The only portrait of people on CNXweb pages is Lily and Kris.

## Retired

- `.break-photo` — CNXweb never uses full-width photos (owner, 3 Dec 2026).
- “box-shadow must be none” — retired. Surfaces use `--shadow-raised`. Controls use `--btn-shadow`, `--btn-shadow-hover`, and `--btn-shadow-press`.
- `--shadow-hover` and `--shadow-press` — retired. The blurred press was the wrong signal. A hard offset means you can press it.
- Eyebrows and kickers above headings — retired. `.kicker` is not a CNXweb recipe.

## Rules learned

Feedback applies to its place and its purpose, not to the whole site. “Don’t overuse X” means refine X, not strip it. A reference teaches information architecture, layout, and purpose. It does not supply CSS. A revision stays recognizable. Strategy is not pasted in as copy. Web design is the lead product, and the site is a web studio. The brand is written CNXweb. Do not invent prices or claims.

## Pre-send checklist

On-demand only (when Lily asks). Run at 1440 and at 390 only when she explicitly asks for a check.

- Every section serves that page’s job.
- Everything on the page comes from a recipe.
- The photo rules hold.
- Breaks vary. The same break is never twice in a row.
- Rows are equal height. No ragged bottom edge. No doubled line.
- Labels are readable, at `--label-size` or larger.
- The feedback changed only its own target.
