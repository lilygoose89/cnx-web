# Block library

The client workflow and tier map is in [client-workflow.md](client-workflow.md).

Say the job, then the shape, then where it sits. Shapes mean one thing each: **stack** (down the page), **row** (across), **split** (two columns), **band** (a full-width strip), **single** (one thing).

Levels: site-wide is the skin, the language, the header, the footer, and a notice. Page is the template recipe. Section is a job, a shape, and a position.

IDs are `job/shape`. A second word is only there so two shapes do not share one ID.

| Job | Shape | ID | Use it when |
| --- | --- | --- | --- |
| Header | row | header/row | The name and the links sit on one line |
| Header | stack | header/stack | The links need their own line |
| Footer | row | footer/row | Several groups of links |
| Footer | single | footer/single | A name and one sentence |
| Hero | band | hero/band | A landscape photo, then the name |
| Hero | split | hero/split | Photo and text, side by side |
| Hero | single | hero/single | The sentence is the offer |
| Social proof | single | social-proof/testimonial | One person, named |
| Social proof | single | social-proof/quote | The sentence stands alone |
| Social proof | row | social-proof/ratings | Scores as stars and a number |
| Social proof | row | social-proof/press | Publication names |
| Social proof | row | social-proof/results | A few numbers you can stand behind |
| Benefits | row | benefits/row | Short reasons across |
| Benefits | split | benefits/split | Each reason has its own photo |
| Benefits | stack | benefits/stack | One line each, down the page |
| Offer | stack | offer/tiers | A few options, with what is in each |
| Offer | stack | offer/prices | Services with a price and a scope line |
| Offer | row | offer/from | A starting rate |
| Menu | stack | menu/stack | Categories, items, prices, dietary tags |
| Menu | split | menu/split | One photo beside the list |
| Treatments | stack | treatments/stack | Name, duration, price, one sentence |
| Treatments | row | treatments/row | The same facts, read across |
| Schedule | stack | schedule/dates | A list of dates |
| Schedule | row | schedule/week | A week that repeats |
| Schedule | split | schedule/itinerary | Times, plus included and what to bring |
| Rooms | stack | rooms/stack | A unit and a from rate |
| Rooms | row | rooms/amenities | What the house has |
| Process | stack | process/stack | Numbered steps |
| Process | row | process/row | Three short steps across |
| Showcase | row | showcase/row | Several photos |
| Showcase | single | showcase/single | One landscape |
| Showcase | split | showcase/before-after | The same subject, before and after |
| Story | single | story/single | A short history |
| Story | single | story/owner | One person |
| Story | row | story/team | Practitioners, credentials, languages |
| Fit | split | fit/split | Who it is for, and who it is not |
| Fit | stack | fit/stack | The same two lists, one after the other |
| Credentials | stack | credentials/stack | Licenses and policies |
| Credentials | row | credentials/row | The same facts across |
| CTA | band | cta/band | A full-width close, no box inside it |
| CTA | single | cta/single | One line and a text link |
| CTA | band | cta/sticky | A mobile contact bar |
| Chat | split | chat/split | LINE, with a QR slot, beside the other chats |
| Chat | row | chat/row | The same chats in one line |
| Book or order | row | book/row | Platform buttons, at least 44px |
| Book or order | stack | book/stack | The same buttons, one under the next |
| Visit | split | visit/map | Hours, address, Thai line, parking, map |
| Visit | split | visit/nearby | Hours, address, and what is nearby |
| FAQ | stack | faq/stack | Topics, one after another |
| FAQ | split | faq/split | Two topics side by side |
| Practical info | stack | practical/facts | Duration, group size, meeting point, included |
| Practical info | stack | practical/payment | Cash, PromptPay, card, deposit |
| Practical info | stack | practical/policies | Cancellation, late arrival, house rules |
| Practical info | stack | practical/area | Where a solo provider works |
| Notice | band | notice/band | A closure, such as Songkran |
| Notice | single | notice/single | A one-line note |
| Form | stack | form/stack | Name, how to reply, a message |
| Form | stack | form/note | The same form, plus when you reply |
| Break | single | break/rule | A hairline between two different kinds of block |
| Break | band | break/tint | A change of ground |
| Break | band | break/photo | A landscape band |
| Break | split | break/split | A landscape beside one sentence |

Language is site-wide, in the header and the footer. It is not a block.

Ratings from Google carry the line “Ratings from Google.” Hours and address carry “Hours and address from Google Maps.” Practical info can add “Languages spoken.” A menu row can name dietary tags in words (vegetarian, vegan, gluten-free). Chat can include Instagram. Each template has a privacy and terms page, a missing page, a share image from its hero, and its own mark. The footer links privacy and terms.

If you name a job and no shape, the template uses its default, the first ID in its recipe.

Food: hero/band, story/single, menu/stack, benefits/stack, social-proof/ratings, showcase/single, practical/payment, book/row, visit/map, footer/row.

Wellness: hero/split, treatments/stack, story/team, credentials/stack, social-proof/testimonial, cta/band, visit/map, footer/row.

Experiences: hero/single, practical/facts, schedule/dates, social-proof/ratings, showcase/single, book/row, faq/stack, footer/row.

Solo: hero/single, offer/prices, fit/split, practical/area, credentials/stack, social-proof/results, process/stack, cta/single, faq/stack, footer/single.

Hospitality: hero/band, rooms/stack, rooms/amenities, showcase/single, practical/policies, visit/nearby, book/row, cta/single, footer/row.
