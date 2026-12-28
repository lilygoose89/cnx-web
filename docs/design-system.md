# Design system

Sources: `docs/design-playbook.md`, `docs/block-library.md`, the token files `src/kit/skins/cnxweb.css` and `src/styles/app.css`, and the owner's standing design rules. Where this file and the code differ, the code is the fact and the difference is listed under "Known mismatches".

## Brand rules

- CNXweb uses the same system as CNXlocal, stripped back, more modern and sharper.
- Ink `#00272b` and mint `#afe3c0` are the colors that connect the two brands.
- Headings are League Gothic. Body text is IBM Plex Sans, with IBM Plex Sans Thai as the script fallback. Two families only on CNXweb pages.
- CNXlocal is a retro, scrapbook-style brand. CNXweb is clearly web-native, with a layered, tactile feel.
- The brand stays quiet so that screenshots of the work are not crowded out.
- Client sites keep their own brand (colors, fonts, logo) inside the CNXweb structure. A hosted client site may keep its own type; CNXweb pages may not.
- The brand is written CNXweb in the wordmark and body text. If the owner asks to change how the name is written, change only the text in the existing wordmark. Never redraw the logo unless asked.

## Design principles

- **Parsimony.** Design with tokens, regimentation and recipes to prevent drift. Variations exist only as constrained recipes that fit a purpose, never as design for its own sake.
- **Page jobs.** Every page is designed around its own job (see [process.md](process.md)).
- **Directions are not global rules.** A direction such as "full-width photos" is one recipe among several for its purpose. Each becomes a recipe with a when-to-use rule.
- **Restraint.** Heavy boxes, outlines and bordered cards used as decoration are a gimmick. Spacing and type do the work. Accents are used sparingly and on purpose. Use outlines judiciously, not everywhere.
- **No eyebrows or kickers.** No small uppercase label above a heading. Small labels only where they do a job: form fields, footer column titles, the studio label on Portfolio, portfolio ledger keys.
- **References teach, they don't supply CSS.** Study reference sites for information architecture, layout, and what each styling is used for. Never copy their CSS, colors, shadows or fonts.
- **Revisions stay recognizable.** A revision refines the draft the owner liked; it does not start a new direction. "Don't overuse X" means refine X, never strip it.

## Anti-slop UI rules

Standing UI craft rules, approved by the owner on Dec 26 2026. Adapted from @gkurttech's "How to unslop your UI, part 1".

- **No colored left borders.** No colored left borders on cards or list rows.
- **Delete extra text.** Remove redundant helper or explanatory lines under obvious labels, inputs, and buttons.
- **Never nest modals.** Use inline popovers or dropdowns instead of stacking popups.
- **Write plain copy.** Use literal UI labels ("Files", "Backups") instead of clever marketing slogans.
- **Critique it, then delete more.** Cut filler greetings and decorative summary metric cards that crowd out the main content.
- **Badges are for exceptions.** Omit badges for normal states ("Delivered", "On time") and badge only anomalies ("Delayed").
- **No layout shift.** Reserve explicit width/height or aspect-ratio space for images and media before load.
- **Make the full row clickable.** Use full-row hover and a subtle chevron instead of tiny "View" buttons on list rows.
- **Study real apps.** Follow proven structural patterns (for example, a sticky footer for totals and primary submit actions).
- **Use one skeleton.** Match loading placeholders to the actual content shape instead of generic boxes.

## Tokens as they are in the code

The studio stylesheet `src/styles/app.css` starts with `@import '../kit/skins/cnxweb.css';`, so the tokens live in the skin file, plus a few added in `app.css`.

### Color

| Token | Value | Role |
| --- | --- | --- |
| `--color-dark` | `#00272b` | Ink: text, edges, dark fills |
| `--color-highlight` | `#afe3c0` | Mint: primary button fill, field focus outline |
| `--color-bg` | `#f5f0e8` | Page background |
| `--paper-2` | `#ebe4d8` | Tinted band and card fill |
| `--color-ink-mid` | `#3a5a5e` | Secondary ink |
| `--color-ink-light` | `#557073` | Lighter secondary ink |
| `--color-white` | `#fff` | White |
| `--color-border` | `#00272b1a` | Faint border color |
| `--color-error` | `#d64933` | Form errors |
| `--color-primary` | `#057080` | Inherited from CNXlocal tokens |
| `--color-primary-dark` | `#044d57` | Inherited from CNXlocal tokens |
| `--color-primary-light` | `#3ab0bf` | Inherited from CNXlocal tokens; also `--color-focus` |
| `--color-accent` | `#e8aa14` | Inherited from CNXlocal tokens |
| `--color-accent-dark` | `#d09a0f` | Inherited from CNXlocal tokens |

The skin also carries the CNXlocal season colors and a gray scale (`--color-gray-50` to `--color-gray-900`).

### Lines, corners and shadows

| Token | Value | Role |
| --- | --- | --- |
| `--hair` | `1px solid #00272b1a` | Hairline rule, ledger row lines |
| `--edge` | `1px solid #00272b` | Ink edge on frames, buttons, raised surfaces |
| `--heavy` | `2px solid #00272b` | Heavy line |
| `--radius-tactile` | `10px` | Raised surfaces and buttons |
| `--radius-media` | `4px` | Media |
| `--shadow-raised` | `3px 3px 8px` ink at 30% | Soft shadow: a resting raised surface |
| `--btn-shadow` | `2px 2px 0 #00272b` | Hard offset: something you can press |
| `--btn-shadow-hover` | `1px 1px 0 #00272b` | Hard offset on hover |
| `--btn-shadow-press` | `none` | Pressed state |

Rule from the playbook: soft means a surface, hard means you can press it. Every raised surface also keeps a 1px ink edge, so a shadow never replaces an outline.

Leftover CNXlocal tokens still defined but not part of the CNXweb look: `--radius-card`, `--radius-organic`, `--shadow-lift`.

### Type

| Token | Value |
| --- | --- |
| `--font-heading` | `"League Gothic", "IBM Plex Sans Thai", sans-serif` |
| `--font-body` | `"IBM Plex Sans", "IBM Plex Sans Thai", sans-serif` |
| `--text-body` | `18px` |
| `--text-h1` | `clamp(2.25rem, 4.5vw, 4.5rem)` (36px to 72px) |
| `--text-h2` | `clamp(1.75rem, 2.6vw, 2.5rem)` (28px to 40px) |
| `--text-h3` | `clamp(1.125rem, 1rem + 0.4vw, 1.375rem)` (18px to 22px) |
| `--text-h4` | `1.25rem` (20px) |
| `--text-h5` | `1.125rem` (18px) |
| `--text-h6` | `1rem` (16px) |
| `--text-small` | `max(0.875rem, 14px)` |
| `--label-size` | `0.75rem` (12px), the smallest allowed size, functional labels only |
| `--tracking-display` | `0` (never positive tracking on large headings) |
| `--tracking-label` | `0.06em`, functional labels only |

Nothing on a CNXweb page is larger than 72px. Body line height is 1.7.

### Widths and spacing

Containers: `--container-400` through `--container-1440`. The usual widths are reading 760px, content 1100px (the default, and the header's width) and form 640px. Spacing: `--space` `1.25rem`, `--space-section` `clamp(3rem, 2rem + 4vw, 6rem)`, `--space-3` and `--space-item` `1rem`, `--space-2` `0.5rem`, `--space-tight` `0.25rem`.

## Recipes for the studio site

Full entries, with constraints, are in [design-playbook.md](design-playbook.md). Summary:

| Recipe | Job | Use when | Don't use for |
| --- | --- | --- | --- |
| `.frame` / `.card--edge` | Hold an artifact | A screenshot, browser frame, phone, listing mock or Maps card | A menu entry, a tier, a story |
| `.window` | Show a site | Every client site and the studio piece | A portrait, or decoration |
| `.maps-card` | A listing beside a site | The proof pair on the free page, or a before-state | A browser window, or decoration |
| `.btn` | An action | One primary, plus at most one secondary, per group | A plain text link |
| `.field` | An input | Form controls | A card |
| `.card` | A highlight, chosen by what it holds | A menu card or a tier; ink fill for Custom only | A photo, a section break, a second frame around a window |
| `.ledger` | A list of facts | Trust points, FAQ, price and ownership answers | A menu of pages |
| `.label` | A functional name | Footer column titles, the studio label on Portfolio, portfolio ledger keys | Anything directly above a heading |
| `.callout` | A short note | One aside | A whole section |
| `.cells` | A grid of real client sites | Several works share a row | The studio piece, which stands alone |
| `.set` / pair | Two related artifacts | A listing beside its site | A menu |
| `.apply-grid` | A long form with what happens next | The free-site entry | A short contact form |
| Header | Wayfinding and one standing action | Every page | More than about six links, or a second call to action |
| Footer | Who we are, all links, the legal line | Every page | |

### Section breaks

Section breaks are a recipe family. Pick the one that fits the purpose. Never use the same break twice in a row. Every break owns its own vertical spacing.

| Recipe | Use when | Don't use for |
| --- | --- | --- |
| `.break-rule` | The topic shifts and the mood does not. This is the default break. | The biggest shift on the page, or after another rule |
| `.break-tint` | Breaking a long page while holding one set that belongs together, such as a menu row, a list or a call to action | A single sentence, or a photo |
| `.break-split` (photo beside text) | A photo and its text belong together, and the photo has a natural ratio worth keeping. About 5 of 12 columns, top-aligned with the heading | A banner, or a thumbnail |
| `.break-chapter` | The page turns, for example from the pitch to the form: a large heading alone with generous space | A small topic change |
| `.break-photo` (full-width landscape photo with text) | Retired on CNXweb. See photo rules. | Any CNXweb page |

Rhythm: a long page changes block type every one or two sections and takes a break after about three screens. Two text sections, two ledgers or two grids in a row read flat.

## Photo rules

- Match the photo's orientation to the recipe. Never crop a portrait into a wide strip or banner.
- Never repeat a photo on a page.
- CNXweb never uses full-width photos (owner, Dec 3 2026). The bleed check fails the build if a CNXweb page puts an image outside the content column.
- A client's photos appear only in that client's portfolio artifacts and case study, never as decoration on the studio site.
- No children. Photos of people are adults only.
- Never generate massage or body images with AI. Use real licensed stock photos or body-free still lifes (oils, towels, empty rooms) for massage and wellness.
- Every image needs a source and permission record.

## Labels and type rules

- One size token per role.
- A heading starts the section. Trust points use a bold lead-in in the body text, not an uppercase micro-label.
- Labels are never smaller than `--label-size`, never outlined.

## Client-site block kit

Client sites are assembled from the unbranded kit at `/kit/`. Each block is named by job and shape, `job/shape`, where the shape is one of stack, row, split, band or single. Say the job, then the shape, then where it sits. The block IDs, the "use it when" column, and the five template recipes (food, wellness, experiences, solo, hospitality) are in [block-library.md](block-library.md).

A skin is a font pairing, brand colors, basic CSS for buttons, outlines and shadows, and photos. Client skins live in `src/kit/skins/`.

## Retired

- `.break-photo`: CNXweb never uses full-width photos.
- "box-shadow must be none": retired. Surfaces use `--shadow-raised`, controls use the hard offsets.
- `--shadow-hover` and `--shadow-press`: retired.
- Eyebrows and kickers above headings. `.kicker` is not a CNXweb recipe.
- From CNXlocal, do not re-import: shadow cards, photo bands as the default, scrapbook devices (polaroids, tape, postcards, handwritten captions).

## Known mismatches

- **Heading 3 size.** `design-playbook.md` says `--text-h3` is `1.5rem` (24px). The skin defines it as `clamp(1.125rem, 1rem + 0.4vw, 1.375rem)` (18px to 22px), which is smaller than `--text-h4` (20px) at small widths.
- **Shadows.** An earlier rule said no soft shadows on CNXweb in place of outlines. The current playbook uses a soft shadow on raised surfaces, always with a 1px ink edge. The code follows the playbook.
- **Full-width photos.** The general section-break family includes a full-width landscape photo with text, and the client kit has `break/photo`. On CNXweb pages it is retired.
- **Corners.** The playbook says corners are square except raised surfaces and buttons, which use 10px.
