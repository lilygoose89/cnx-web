# CNX Web client workflow and tier map (v1, Dec 12 2026 19:40)
Source: Claude + ChatGPT rounds 1-2 (WEB-28), folded by Weber. Suggestions until Lily picks; tied to her notes (weber-notes.md lines 17-31, 101-105).

Clients are mostly expat-focused businesses, often with expat owners. Never assume Thai owners or LINE-only contact.

Decision (Lily, Dec 12 19:41): the ONLY CMS for Free clients is publishing from their own Google Maps updates. No change requests by message after launch; the site republishes from Maps.

## Application to live free site
1. Application (form fields per weber-notes line 105).
2. Pull public data: Maps (name, address, hours, phone, rating, open/closed), Facebook (owner's own words and photos).
3. Build the template's default page from confirmed-data blocks only. Mark each fact "found publicly" or "owner-verified".
4. One message on the owner's preferred channel (email, WhatsApp, Messenger, LINE or phone; many owners are expats): draft link + 4 questions (hours/phone right? top 3-6 items with prices; one sentence in your words; which photos we may use).
5. QA, owner sign-off, publish.
6. After launch: add depth; this is where Basic is offered (in the owner follow-up, never as a banner on the free site).

Fill without the owner: hero, visit, contact actions, live ratings, closure notice, short about, template choice.
Needs the owner: anything priced, photo permission, team and credentials, FAQ, process, booking/OTA links, Thai copy, sign-off.
Rules: prices only after owner confirms. Customer-uploaded Maps photos need owner OK. Ratings shown live with Google attribution; never copy review text into the page (Places terms).

## Tier map (split by scope and who keeps it current, not by looks)
- Free: one English page at full quality. Hero, short about, one or more photos, live ratings, 3-6 highlight items, chat + book/order links, visit, short practical info (payment, key policies), small CNXweb credit.
  Never in Free: content that goes stale without upkeep (schedules, specials, dated promos), contact form (inbox/spam work, PDPA), unconfirmed prices, stand-in photos, copied reviews, second language, custom domain, upsell banners.
- Basic: own domain, Thai + English, about 5 pages with full menu/treatments/rooms, team, FAQ and full practical info, schedule, gallery, contact form, and edits the owner directs. Logo and hero follow the same rules as Free: a mark when the client has one, a photo hero when a good photo exists.
- Custom: anything outside the kit (booking engines, ordering, integrations). Managed hosting about ฿3,400 (~$100)/month bar.

## Open fixes found on the studio preview
- FAQ says free sites are built from Maps, while "How we build" says they won't update when Maps changes. Settled by Lily's decision: free sites follow Maps (scheduled re-pull); fix "How we build".
- Packages page lists "the free one-page site" under what Basic doesn't include, which reads as if Free can't be upgraded. Reword.

## v2 additions (rounds 3-4, 19:45). Weber suggestions within Lily's decisions; LINE-only and Thai-owner advice dropped per Lily.
### Free = Maps-only, made honest
- Sources by field: Google listing owns name, address, hours, phone, open/closed, rating, attributes (payment, parking, accessibility), photos the owner posted, and Maps menu/products/services where the owner fills them. Launch copy (one-line description, short about) is owner-approved once at launch, then fixed.
- Prices on Free appear only if they come from the owner's own Maps menu/products/services. Otherwise highlights show without prices.
- Practical info on Free comes from Maps attributes only.
- Scheduled rebuild re-pulls Maps (suggested weekly). Store the Place ID; ratings refresh on rebuild with Google attribution; never copy review text. To verify before build: Places API terms on caching fields between rebuilds.
- Public wording: "Your site updates from your Google Maps listing. Change it there and your site follows within a week."
- Owner silence at launch review: suggested 14 days, then the monthly slot passes to the next applicant.
- Listing closed or removed on Maps: the page comes down.
- Studio fixes our own defects (wrong layout, broken link); content is the owner's via Maps.
### Basic and Custom care
- Three sources: Google listing, owner-supplied content, studio presentation. Requests come through the owner's preferred channel and are sorted as correction (free), content update (care), or scope change (quote). Keep a change log.
- Basic contact form optional (inbox work, PDPA). Domain renewal owner named in the Basic agreement.
- Custom: "hosting is not content maintenance"; the ~฿3,400 (~$100)/month bar needs a written care scope.
### Proof per business type (owner sees it pays off)
- Track outbound taps with a cookie-free counter (e.g. Plausible or Cloudflare Web Analytics), no cookie banner. Pre-filled chat messages ("Hi, I found you on your website...").
- Monthly message with 2-3 numbers, Free included; never call a tap a booking.
- Food: directions + delivery-app taps (Grab, LINE MAN, foodpanda). Wellness: chat taps after the treatments block, treatment name pre-filled. Experiences: taps per booking platform. Solo: fit block then enquiry taps. Hospitality: direct date enquiries as the headline number (commission saved), OTA taps reported alongside.


## Basic intake
The questions for a Basic client, and what to build when an answer is missing, are in [intake-basic.md](intake-basic.md). That note stays inside the repo. It is not linked from the public pages.

## Launch checklist
What is checked automatically, and what a named person still has to do, is in [launch-checklist.md](launch-checklist.md). That note stays inside the repo. It is not linked from the public pages.
