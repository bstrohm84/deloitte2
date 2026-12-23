<!-- stardust:dynamics curated triage — first page only (Track A). Source: stardust/first-page/current/_dynamics.json,
     draft stardust/first-page/dynamics/dynamic-features.generated-plan.md (28 rows → 12 curated). Merged into
     stardust/dynamic-features.md at RECONCILE (first-page-first.md § RECONCILE step 2.4). -->
# Dynamic features — https://www.deloitte.com/us/en.html (us-en)

| # | feature | class | disposition | target | tier shipped with first page | evidence / note |
|---|---|---|---|---|---|---|
| 1 | Header mega menu (Who we are / What we do / Our Thinking / Careers: tabs + link panels) | M | rebuild-native | header block + nav document | built (prototype state machine: `cmp-header--menuOpen`, `active`, `show-content`) | motion-observe click; 4 triggers, chrome inventory |
| 2 | Site/locale selector dialog ("Select your location") | M | rebuild-native | header block (link to the selector page) | interim: trigger only, dialog deferred | aria-haspopup trigger, dialog outside DOM at capture |
| 3 | Search (ds-oe-search web component) | X | embed-passthrough → search page link | header search button | interim: button only | 1st-party search UI; owner decision on the search backend |
| 4 | My Deloitte sign-in (my.deloitte.com, gigya accounts) | X | decided-out | plain link | link only | needs-backend; gigya hosts rows 1,3,6 of the draft |
| 5 | Homepage loop video (Scene7 DASH `homepage-loop-AVS.mpd`) | V | rebuild-native | video block, mp4 rendition | built: `<video autoplay muted loop>` on the 1280 rendition | media.videos[0] autoplay/loop/muted; playing in motion-observe |
| 6 | Hero entrance + non-visible toggle (cta.js) | M | rebuild-native | hero block JS | built | class mutation `non-visible` at scroll > offsetTop+offsetHeight |
| 7 | Client-stories dual slider (Swiper, 3 slides) | M | rebuild-native | carousel block | built (prev/next, 1/3 fraction, progress bar) | widget poke `.cmp-dual-slider-v2__next` |
| 8 | AOS scroll entrances (video CTA) | M | rebuild-native | shared motion layer | built (fired selectors only) | `aos-animate` mutations at y=800 |
| 9 | Promo cards (curated, `target-recommendations-bottom` slot) | CR | static-snapshot | cards block, authored | authored snapshot | Adobe Target slot empty at capture; owner decision on personalization |
| 10 | i18n dictionary GET /libs/cq/i18n/dict.en.json | D | decided-out | — | none (AEM-internal) | not used by the rebuilt page |
| 11 | Consent (OneTrust) + tags (Adobe Launch, GTM, Adobe Analytics, mPulse, Demandbase, Hotjar-style replay, ad pixels) | T | embed-passthrough | head.html / delayed.js | deferred to the owner decision batch | rows 14–26 of the draft: which tags run on the new host, property ids |
| 12 | Feedback/VoC badge (Qualtrics `ZN_…`) | T | embed-passthrough | delayed.js | deferred (owner batch) | row 20 of the draft |

Owner decision batch (one question set): rows 3, 9, 11, 12 and the unknown third-party hosts of the draft
(company-target, google, scene7 stream host is covered by row 5).
