# RECONCILE — first page (us-en, https://www.deloitte.com/us/en.html) against the site scope

| # | Check | Result |
|---|---|---|
| 1 | Page type | confirmed — state.json row us-en-html is type `landing`; it is the landing archetype's rep_url in stardust/migration.json |
| 2 | Blocks | confirmed — the prototype's sections map to catalog modules title-v2, promocontainerv2, button, cta, promo, video, dual-animation-slider (all instances of us-en-html in migration.json#modules); the blocks are built at deploy with these names, reused by landing/listing/program siblings as variants |
| 3 | Chrome | deferred (insights archetype) — the main header/footer fit every type but `insights`, whose Deloitte Insights header ("For you / Spotlight / Topics / More", dynamics row 3) is a header variant built with that archetype; nav/footer documents are written at C0 foundation |
| 4 | Dynamics | corrected (this commit) — first-page rows 6, 8, 9 (hero entrance, AOS entrances, Target promo slot) added to stardust/dynamic-features.md as rows 18–20; rows 1–5, 7, 10–12 already present (3, 2, 1, 15, 6, 8, 10, 12/13) |
| 5 | Listings | deferred (D2) — the home page carries title/description/og metadata from the capture; the listings contract (webcast cross-links, row 17) does not list the home page |
| 6 | Scope | confirmed — no header/footer link points at a decided-out path as an EDS page; My Deloitte sign-in (decided-out) stays external to my.deloitte.com; out-of-roster internal targets are repointed at E2 |
| 7 | Canon | confirmed — the lift's values (#86bc25, #53565a, #d0d0ce, Open Sans 300/400/600, 767/1023 breakpoints) match current/design/tokens; captured tokens the home page does not use (primary #0076a8, surface #e7e9e8, pill/16 px radii, button paddings) are no delta — they join the code as the archetypes that use them are lifted |
