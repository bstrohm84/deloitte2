<!-- stardust:provenance
  writtenBy: stardust:dynamics (via replica Phase 1, track site-scope)
  writtenAt: 2026-12-18T21:15:08Z
  readArtifacts:
    - stardust/current/_dynamics.json (7 archetype reps, depth)
    - stardust/current/_crawl-log.json#dynamicSurface (69 pages, reach)
    - stardust/dynamics/dynamic-features.generated-plan.json (66 draft rows)
    - stardust/.work/dynamics/_dynamics.json (rollout B2 re-detect, 2026-12-19, 7 archetype reps: rows 1–20 re-verified, row 13 evidence extended)
  synthesizedInputs: []
  handsOff: true
  status: triage draft (Phases 1–3); no row implemented
-->
# Dynamic features — Deloitte US (www.deloitte.com, 70-page scope)

Hands-off run. Every non-self row below records a **named assumption**, not an owner decision. Nothing is decided-out by assumption. The interim tier ships, and the owner batch below lists every external decision.

## Listings contract

- **Dbriefs webcasts** (34 article pages: event-details-header-banner). For a future "Upcoming / On-demand Dbriefs" index each page must emit `<meta>` `title`, `event-date` (ISO), `event-type` (Dbriefs webcast), `series` / topic (e.g. "Tax Advisory and Compliance"), `image`, `cpe-credit`, `status` (upcoming | on-demand). Index: `/query-index.json` filtered on path `/us/en/dbriefs-webcasts/`. The source listing (dbriefs-webcasts.html) is outside the 70-page scope. Interim: the authored links stay.
- **Hub card grids** (listing type: industries, services, our-thinking, events, case-studies-collection; landing promo rails): the promo cards are **authored** (promocontainerv2), not index-fed. They migrate as content.
- **Insights pages** (insights type): the editorial grids are authored promo containers. The "For you" personalisation menu is chrome (see M-2).

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | s-site-search | Header search (POST /modern-prod-english/_search, Elasticsearch-style first-party API) | S | all pages (header) | index-backed | widget | self | pending | search-index-backed | Interim: the search box plus a results page over the migrated corpus (query index). Assumption A1: the source search API is not proxied | _dynamics.json: POST /modern-prod-english/_search → 200 (insights rep) |
| 2 | i18n-locale-selector | "Select your location" drawer + US-EN switcher; links to other country sites (/au/en, /in/en, ce …) | I18N | all pages (header) | rebuild-native | runtime | needs-business-decision | interim | locale-tree | Assumption A2: the locale links stay absolute to www.deloitte.com; only us/en (+ au/en, global/en/insights pages in scope) migrate | locale variants ce, au, in |
| 3 | m-header-megamenu | Header mega-menu (Who we are / What we do / Our Thinking / Careers, featured-article promos), Insights "For you / Spotlight / Topics / More" menus | M | all pages | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) | aria-haspopup triggers ×2 rows merged |
| 4 | m-modal-experience-selector | Geo / experience-selector modal (cmp-modal modal-v2), seen once on /about at first visit | CR | 1 (about) | static-snapshot | content | self | pending | settled-dom-snapshot | Reason: a first-visit prompt with no content of its own. Undecided — revisit at rollout | data-component=modal-v2 experience-selector |
| 5 | v-youtube | YouTube embeds (careers, about) | V | ~6 pages | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) | youtube.com/embed/gKn0qVCPY_4 |
| 6 | v-hero-video | Home hero autoplay/loop/muted video (MSE blob source, Scene7 stream s7mbrstream) | V | home, au home | embed-passthrough | content | needs-human-capture | pending | media-as-url | Assumption A3: the poster image ships. The stream URL must be resolved from the source DAM (the blob: URL is not portable) | media.videos[0] blob:, s7mbrstream-g1.scene7.com |
| 7 | f-eloqua-form | Eloqua-backed form (talent network / subscription) | F | 1 rep (+ careers family) | rebuild-native | block | needs-backend | scaffolded-awaiting-owner | forms | Assumption A4: the UI is rebuilt and submission goes to "no backend connected" until the owner supplies the Eloqua form id, fields and consent text. Not regulated-pii (name/email) | s958345745.t.eloqua.com |
| 8 | c-client-widgets | Accordions (accordionv3), tabs (tabs-v2), sliders (dual-animation-slider, swiper), in-page nav, progress bar, scroll-to-top, reduce-motion toggle | M | 47+ pages | rebuild-native | block | self | pending | chrome-interaction | none | migration.json modules[] |
| 9 | cr-office-locator | Office locations: region tabs + 469 office cards in a swiper (Angular-hydrated df-office-region) | CR | 1 (offices) | static-snapshot | content | self | pending | settled-dom-snapshot | Reason: the settled DOM holds every office. Undecided — revisit at rollout (a client-only filter is possible) | 1st-party api 1 on offices rep, Angular framework hint |
| 10 | d-i18n-dict | AEM i18n dictionaries (/libs/cq/i18n/dict.en.json, en-us) | D | all pages | data-fed | content | self | pending | off-origin-data | none (the strings needed are baked into the blocks) | GET /libs/cq/i18n/dict.* |
| 11 | a-cms-state | AEM / app globals (dataLayer, adobeDataLayer, Granite, CQ, Angular) | A | all | static-snapshot | content | self | pending | settled-dom-snapshot | Reason: platform state with no consumer on the target. Undecided — revisit at rollout | globalState |
| 12 | t-consent-onetrust | OneTrust CMP (cookie banner; gates the video embeds — "Let's make this work" placeholder) | T | all pages | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | Assumption A5: martech is scaffolded off (only on request). Embeds render ungated with a consent note until the owner enables the CMP domain script on the new host | t-consent-onetrust |
| 13 | t-tags | Tag stack: Adobe Launch, GTM, Adobe Analytics / ECID, Akamai mPulse, session replay, Demandbase, ad/retargeting pixels (LinkedIn, Reddit, Bing, Pubmatic, Casale, Bidswitch, Eyeota, LiveRamp, …), Knotch, Qualtrics site intercept, rum.hlx.page | T | all pages | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | Assumption A5 (as above): none run on the new host until the owner lists the properties to keep | 40+ third-party hosts, merged from 47 draft rows; B2 re-detect 2026-12-19 adds ad pixels match.sync.ad.cpe.dotomi.com, pixel.tapad.com (insights rep) and mPulse beacons *.akstat.io (article, unique reps), same disposition |
| 14 | a-unknown-hosts | Unclassified XHR hosts (api.company-target.com, gigya accounts/cdns, google/gstatic, jnn-pa.googleapis.com) | A | 6–7 pages | static-snapshot | embed | needs-human-capture | pending | inspect | Inspect batch: classify each from its XHR body. Likely Demandbase / Gigya identity / reCAPTCHA. Never dropped silently | draft rows a-unknown-* |
| 15 | x-sign-in | "My Deloitte" sign-in / account links (my.deloitte.com) | X | 6 reps (header) | static-snapshot | content | needs-backend | interim | register | Assumption A6: the links stay as absolute links to my.deloitte.com, with no auth on the new host. Not decided-out: that needs the owner's statement | my.deloitte.com/index.html#/account-settings |
| 16 | v-onetrust-iframe | Runtime-injected iframe without src (onetrust-text-resize) | V | 7 | static-snapshot | embed | self | pending | embed-passthrough | Belongs to the CMP (row 12); no content | onetrust-text-resize |
| 17 | l-dbriefs-listing | Webcast "Recent On-demand Dbriefs" / "Upcoming Dbriefs" cross-links on each webcast | L | 34 | index-backed | block | self | pending | listings | none: the query index over the webcast pages (see Listings contract) | promocontainerv2 on webcast pages |
| 18 | m-hero-entrance | Home hero entrance + `non-visible` toggle on scroll past the hero (cta.js) | M | home (landing) | rebuild-native | block | self | built (first page) | client-widget | none — reconciled from the first page (stardust/first-page/dynamic-features.md row 6) | class mutation `non-visible` at scroll > offsetTop+offsetHeight |
| 19 | m-aos-entrances | AOS scroll entrances (slide-up on the video CTA band) | M | landing pages with the video CTA | rebuild-native | runtime | self | built (first page, fired selectors only) | client-widget | none — reconciled from the first page (row 8) | `aos-animate` mutations at y=800 |
| 20 | cr-promo-recommendations | Promo cards in the `target-recommendations-bottom` slot (Adobe Target, curated fallback) | CR | home + promo-bearing pages | static-snapshot | block | owner | interim (authored snapshot) | personalization | Owner: personalization stays with Adobe Target (see martech contract `target`, off); interim = the captured curated cards authored | Target slot empty at capture; curated cards rendered |

## Decision batch (one message to the owner; hands-off assumptions A1–A6 are in force until answered)

- **Backend / credentials**: Eloqua form id, fields and consent copy (row 7). My Deloitte auth stays external? (row 15)
- **Business decisions**: whether site search should proxy the source search API or index the migrated corpus only (row 1, A1). Locale scope: only us/en is in scope; the other country sites stay links (row 2, A2). Which tags and the OneTrust CMP run on the new host, with property ids (rows 12–13, A5).
- **Human capture**: the hero video stream source from Scene7/DAM (row 6). Classification of the unknown XHR hosts (row 14).

## Register (decided-out)

| feature | reason | production statement |
|---|---|---|
| (none) | Hands-off assumptions never write decided-out. The draft's x-sign-in-account-links row was moved to static-snapshot / interim (row 15) | — |
