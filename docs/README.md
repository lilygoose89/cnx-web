# CNXweb building library

This folder is the written method for designing, building and checking CNXweb sites: the studio site and the client sites built from the same kit. It is written so a new builder, human or AI, with no other context can follow it.

Read the files in this order:

| File | What it covers |
| --- | --- |
| [design-system.md](design-system.md) | Brand rules, the tokens as they are in the code, and the recipes with when-to-use and don't-use rules |
| [process.md](process.md) | New-site spin-up order, the page-job method, turning feedback into recipes, copy rules, and the QA checklist |
| [repo-and-deploy.md](repo-and-deploy.md) | Branches, how the preview is published, local commands, and the build checks |

Existing reference files in this folder, which these docs summarize and link to rather than replace:

- [design-playbook.md](design-playbook.md): the design playbook for the studio site (recipes with purpose, when, when not, constraints).
- [block-library.md](block-library.md): the unbranded block kit for client sites (`/kit/`), with block IDs and the five template recipes.
- [client-workflow.md](client-workflow.md): how a client site goes from application to launch, and the tier map.
- [intake-basic.md](intake-basic.md): intake questions for a Basic client, and what to build when an answer is missing.
- [launch-checklist.md](launch-checklist.md): pre-launch checks, marked automatic or manual.

## The short version

1. Design with tokens and a small set of named recipes. Never improvise one-off styling.
2. Design every page around its own job. Every section must serve that job.
3. A design direction applies to the place and purpose it was given for. Turn it into a recipe with a when-to-use rule, not a rule for the whole site.
4. Build the style-less frame first, then layer one chosen reference's flourish on top, translated into the site's own tokens and recipes. Never copy a reference's CSS.
5. Record every correction in the playbook so it never has to be said twice.
6. Copy is go-live ready from the first draft.
7. On-demand only (when Lily asks): check every page at 1440px and 390px, and run the optional build checks (`pnpm qa:gates`). By default, send her 1–2 quick screenshots.

Business context (offer, pricing and strategy) is kept outside this public repository.
