# CNXweb design playbook

The source for the CNXweb site and every client site built from this factory. It supersedes scattered notes on the build tracker. The live wordmark still reads “CNX Web” until the new one arrives. The brand name in these rules is CNXweb.

## Tokens

Ink `--color-dark` `#00272b`. Mint `--color-highlight` `#afe3c0`. Background `--color-bg` `#f5f0e8`. Paper-2 `--paper-2` `#ebe4d8`. Hair `--hair` `1px solid #00272b1a`. Edge `--edge` `1px solid #00272b`. Headings are League Gothic. Body is IBM Plex Sans, with IBM Plex Sans Thai. Labels are `--label-size` `0.75rem`, letter-spaced capitals. Corners are square. `box-shadow` is `none`.

## Recipes

Each recipe has one job. Use it for that job only.

**`.frame` / `.card--edge`.** Purpose: hold an artifact. When: a screenshot, browser frame, phone, listing mock, or Maps card. When not: a menu entry, a tier, or a story. Constraint: exactly one `--edge`, plus the browser bar. No second border on the image.

**`.btn`.** Purpose: an action. When: one secondary next to a primary. When not: a text link. Constraint: ink edge. `.btn--primary` is mint fill, ink edge, ink text.

**`.field`.** Purpose: an input. When: a form control. When not: a card. Constraint: hairline border. Focus is an `--edge` outline.

**`.card`.** Purpose: a highlight, chosen by what it holds. When: a paper-2 fill with no border, for an entry or a Free/Basic tier. One `--edge`, for an artifact. Ink fill, for Custom only. When not: a photo, a section break, or a second frame around an artifact. Constraint: square corners, no shadow.

**`.ledger`.** Purpose: a list of facts. When: trust points, FAQ, price and ownership. When not: a menu of pages. Constraint: a top hairline on each row. No outline. No mint fill.

**`.label`.** Purpose: a small name above a thing. When: a kicker or a ledger term. When not: a heading or a boxed tag. Constraint: `font-size: var(--label-size)` exactly. Never a smaller size. Never outlined.

**`.callout`.** Purpose: a short note. When: one aside. When not: a section. Constraint: paper-2 fill, no border.

**`.cells`.** Purpose: a grid of samples. When: several works share a hairline. When not: one featured piece. Constraint: hairlines on the cells. The shot inside is its own frame, padded off the line.

**`.set` / pair.** Purpose: two related artifacts. When: a listing beside its site. When not: a menu. Constraint: no outer box on the pair. Hairline between the columns. Each artifact keeps its own single edge.

**`.break-rule`.** Purpose: a pause. When: the topic shifts and the mood does not. It is the default. When not: the biggest shift on the page, or the same break as the one before it. Constraint: one content-width `--edge`, with space above and below.

**`.break-photo`.** Purpose: the biggest shift, said over a place. When: once on a page, for that shift. When not: a person, a client, a portrait, or a second photo break. Constraint: landscape source, at least 1600px wide, about CNXweb or Chiang Mai. Full bleed, about 50vh, max 560px. Heading and one line sit on a solid ink panel (`#00272b`, cream text), bottom-left. No gradient.

**`.break-split`.** Purpose: a person or place with a story. When: the photo has a natural ratio worth keeping. When not: a banner, or a thumbnail. Constraint: the photo keeps its ratio. About 5 of 12 columns. Top-aligned with the heading. Large.

**`.break-tint`.** Purpose: a set that belongs together. When: a menu or a list. When not: a single sentence, or a photo. Constraint: full-width paper-2. No extra frame around the set.

Never use the same break twice in a row. Every break recipe owns its own vertical spacing. A neighboring section does not cancel it.

## Page jobs

Home tells who we are, why we matter, and why to trust us, and it menus the rest of the site. It is not the offer page. Portfolio shows competence and real Chiang Mai relationships, visually, without a click away. Packages is the offer. Free site is how a site is chosen. How we build is the checks. Contact is the way to write to us.

## Photo rules

Match the photo’s orientation to the recipe. Never crop a portrait into a strip. Never repeat a photo on a page. Client photos stay inside that client’s portfolio artifacts and case study. No children. The only portrait of people on CNXweb pages is Lily and Kris.

## Rules learned

Feedback applies to its place and its purpose, not to the whole site. “Don’t overuse X” means refine X, not strip it. A reference teaches information architecture, layout, and purpose. It does not supply CSS. A revision stays recognizable. Strategy is not pasted in as copy. Web design is the lead product, and the site is a web studio. The brand is written CNXweb. Do not invent prices or claims.

## Pre-send checklist

Run at 1440 and at 390.

- Every section serves that page’s job.
- Everything on the page comes from a recipe.
- The photo rules hold.
- Breaks vary. The same break is never twice in a row.
- Rows are equal height. No ragged bottom edge. No doubled line.
- Labels are readable, at `--label-size` or larger.
- The feedback changed only its own target.
