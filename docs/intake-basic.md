# Basic client intake (v1, Dec 12 2026, rounds 12 Claude + ChatGPT merged)

Plain-language questions; nav, footer and about recipe are derived, never asked. Technical field names are internal only.

## A. Basics
1. Your business name as customers see it, in English, plus Thai if you have one (optional). -> site.name, site.nameTh (req)
2. Which describes you best? (category list) -> category, starter set (req)
3. Do you already own a web address? If not, what would you like? It's registered in your name. -> domain (req)
4. Your Google Maps link, if customers visit you. -> placeId / visit/embed (req only if customers visit)
5. Who can check the Thai wording: you, a staff member, or should we arrange a checker? Unchecked Thai is never published. -> i18n.thReviewer (req)
6. Your current website, Facebook, Instagram, booking or directory links. -> sameAs, content source (opt)

## B. What visitors should do
7. The one thing you most want a visitor to do (message, book, order, ask for a quote, visit), and the link or chat where it happens. -> primaryAction, primaryAction.target (req)
8. Which channels do customers reach you on, and which do you check most? (email, WhatsApp, Messenger, LINE, phone) -> chat channels, form.replyChannels (req)
9. Do you want a contact form on the site? If yes, which email should messages go to? -> form.enabled, form.endpoint (opt; off by default)
10. Who do you most want to attract? -> hero emphasis, copy (opt)

## C. What you offer
11. Your services or products, with prices or a usual range if you have them. -> offer/prices or offer/range (req; prices optional)
12. Memberships, packages or terms people pay for again and again? -> offer/plans (opt)
13. Weekly classes or sessions? -> schedule/timetable (opt)
14. What do you need to know before giving a price? -> quote/request fields (opt)
15. Do customers come to you, do you go to them, or is it online? Which areas, and any travel fee? -> practical/area, visit on/off (req)

## D. Trust
16. Licences or qualifications you want shown. -> credentials/* (opt)
17. Insurance or a written guarantee? -> practical/guarantee (opt; renders only if written)
18. Urgent or after-hours jobs? If yes, how to reach you, hours and any surcharge. -> practical/urgent (opt)

## E. People and story
19. Who do customers deal with: role, the languages each really works in; names and adult photos optional. -> story/team, languagesSpoken (req; "owner only" allowed)
20. What should customers know about you, and what makes you different? A few lines is fine. -> about story, hero line, footer.tagline (req)

## F. Practical
21. Hours (or "by appointment") and how people pay. -> practical/facts, practical/payment (req)
22. Anything customers must bring or prepare? -> practical/prepare (opt)
23. A folder of photos and your logo, and confirmation you own them or have permission. -> hero, showcase/*, logo (req)
24. Websites you like the look of (any business, anywhere). -> design reference (opt)

## When answers are missing or wrong (build rules, no placeholders)
- Prices "it depends": build quote/request (if paid tier) and list services without prices plus one true line on reply time; ask once for a typical range to unlock offer/range.
- Few or bad photos: use photo-free variants; portrait photos only in split layouts; never stock on a real client site; drop anything they don't own.
- No form email: form stays off, chat carries contact; if on, launch only after a test message arrives and the owner confirms.
- No Thai checker: launch English only, switch hidden; add Thai pages once checked; never unchecked machine Thai.
- Inflated languages or staff changes: list only languages someone reliably answers in, per person; no names means story/single, no team block; re-ask on team change.
