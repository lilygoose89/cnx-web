# Pre-launch checklist (v1, Dec 12 2026, round 13 Claude + ChatGPT merged)

Auto = kit:check gate that blocks deploy. Manual = named person.

**On-demand only (when Lily asks), Dec 28 2026:** this checklist is not run on every turn or before every draft. Since Dec 28 2026 the default `pnpm build` / `pnpm build:preview` run only the Astro build; the kit and style checks are optional (`pnpm qa:gates`, `pnpm qa:design`) and run only when Lily explicitly asks for a check. The 1440/390 inspection (item 24) is likewise on-demand only.

## Content truth
1. Auto: every price, hours line, language, credential and team name renders from the owner-confirmed record; nothing typed into templates.
2. Auto: no placeholder text, empty slots (e.g. QR box with no image), missing images or leftover kit demo content (demo photos, demo phone numbers, bare chat links).
3. Auto: every outbound link resolves and every chat link holds the owner's real ID or number.
4. Manual (owner): confirms prices, hours, languages, credentials and team on the final preview.
5. Manual (us): checks displayed licence or registration numbers with the issuer where a public lookup exists; the site never implies CNX Web certifies the business.
6. Manual (named Thai reviewer): reads every Thai page.
7. Auto: TH switch renders only when /th/ pages exist and the Thai review is marked complete.

## Legal
8. Auto: privacy page exists, is linked in the footer, names the business, and lists the form processor and analytics only if used; terms page only if needed.
9. Auto: form consent box required; Free sites have no form. Manual (us): consent wording reviewed once per form variant.
10. Auto: Google credit appears only when a Google embed or Google data renders; every credit names its real source.
11. Auto: every image has a source and permission record (owner's own, or licensed with credit).
12. Manual (owner): confirms photos are theirs or licensed and anyone pictured is an adult who agreed. Children never appear.

## Technical
13. Manual (us): domain registered in the owner's name; owner holds the registrar login.
14. Auto: DNS points to the host, HTTPS valid, http/www/bare domain redirect to one canonical URL (tested on the deployed site).
15. Auto: noindex tied to the domain: fail if the production domain has noindex or any preview URL lacks it.
16. Auto: robots.txt, sitemap and canonicals match the deployed pages.
17. Auto: genuinely bilingual sites have valid en/th hreflang pairs and correct lang per page.
18. Auto: each rendered page has one H1, a title and description naming the business, no dead anchors, a working 404, social preview image and favicon.
19. Auto + manual: automated accessibility/performance checks (44px tap targets, contrast, alt text, image budget) plus a manual keyboard pass.
20. Auto: analytics (if any) fire only on the production domain and match the privacy page.
21. Auto: tier rules hold on the deployed site (Free footer credit; Basic no credit; upgraded free address redirects).
22. Manual (us + owner): test message from the live form; owner confirms it arrived on their channel. DNS cutover blocked until confirmed.
23. Manual (us): tap every chat and booking button on a real phone; check each opens the right account.
24. Manual (us), on-demand only (when Lily asks): every template inspected at 390 and 1440 (nav, overflow, image cropping).
25. Auto: the build is reproducible from the repo and the previous version can be redeployed in one step.

## Sign-off and after
26. Manual (owner): written sign-off bound to the exact build hash; deploy refuses any other build.
27. Manual (us): check within 24 hours (live URL, HTTPS, form, Search Console for Basic), then monthly uptime and link checks while on care.
