<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-19T08:42:31.383Z · input stardust/.work/dynamics/_dynamics.json (7 pages, 64 findings) · target probe https://main--9ca42fe4--aemcoder.aem.live · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-api-company-target-com | A | unknown third-party host api.company-target.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-tag-logger-demandbase-com | A | unknown third-party host tag-logger.demandbase.com | 7/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 7/7 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 4 | a-cms-app-settings-object-adobedatalayer | A | CMS / app settings object adobeDataLayer | 7/7 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 5 | a-unknown-third-party-host-cdns-gigya-com | A | unknown third-party host cdns.gigya.com | 6/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-unknown-third-party-host-cdns-eu1-gigya-com | A | unknown third-party host cdns.eu1.gigya.com | 6/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 7 | a-unknown-third-party-host-accounts-eu1-gigya-com | A | unknown third-party host accounts.eu1.gigya.com | 6/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 8 | a-unknown-third-party-host-www-google-com | A | unknown third-party host www.google.com | 6/7 | static-snapshot | — | needs-human-capture | delivered-by-capture | inspect | inspect the XHR, add a vendor row | output already carries "www.google.com" |
| 9 | a-cms-app-settings-object-granite | A | CMS / app settings object Granite | 3/7 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 10 | a-cms-app-settings-object-cq | A | CMS / app settings object CQ | 2/7 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 11 | a-unknown-third-party-host-s7mbrstream-g1-scene7-com | A | unknown third-party host s7mbrstream-g1.scene7.com | 1/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 12 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 1/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 13 | a-unknown-third-party-host-configs-knotch-com | A | unknown third-party host configs.knotch.com | 1/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 14 | a-unknown-third-party-host-pixel-config-reddit-com | A | unknown third-party host pixel-config.reddit.com | 1/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 15 | a-unknown-third-party-host-alb-reddit-com | A | unknown third-party host alb.reddit.com | 1/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 16 | a-unknown-third-party-host-frontdoor-knotch-it | A | unknown third-party host frontdoor.knotch.it | 1/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 17 | a-unknown-third-party-host-carddealer-knotch-com | A | unknown third-party host carddealer.knotch.com | 1/7 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 18 | cr-client-framework-angular | CR | client framework angular | 7/7 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 19 | cr-client-rendered-slot-cmp-modal-basic-cmp-modal-cmp-modal- | CR | client-rendered slot cmp-modal__basic cmp-modal cmp-modal-vertical-layout | 1/7 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 20 | d-first-party-data-file-get-libs-cq-i18n-dict-en-json | D | first-party data file GET /libs/cq/i18n/dict.en.json | 2/7 (reach 16/69) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 21 | d-first-party-data-file-get-libs-cq-i18n-dict-en-us-json | D | first-party data file GET /libs/cq/i18n/dict.en-us.json | 1/7 (reach 4/69) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 22 | f-form-backend-eloqua | F | form backend: Eloqua | 1/7 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 23 | i18n-locale-variants-in | I18N | locale variants in | 1/7 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 24 | i18n-locale-variants-ce-ce-au-au-au | I18N | locale variants ce,ce,au,au,au | 1/7 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://www.deloitte.com/au/en" |
| 25 | m-modal-trigger-aria-haspopup-chrome-only-target-outside-dom | M | modal trigger aria-haspopup (chrome only) → target outside DOM at capture | 6/7 (reach 2716/69) | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 26 | m-modal-trigger-aria-haspopup-chrome-only-dialog-content-but | M | modal trigger aria-haspopup (chrome only) → dialog:content/button:content | 1/7 (reach 2716/69) | rebuild-native | runtime | self | delivered-by-capture | chrome-interaction | none (the header contract is the spec) | output already carries "Spotlight" |
| 27 | s-first-party-api-post-modern-prod-english-search | S | first-party API POST /modern-prod-english/_search | 1/7 (reach 4/69) | data-fed | block | needs-business-decision | pending | off-origin-data | datasource ownership / same-origin routing on production | **dead on target (404)** |
| 28 | t-consent-onetrust | T | consent: OneTrust | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 29 | t-unknown-third-party-host-rum-hlx-page | T | unknown third-party host rum.hlx.page | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 30 | t-rum-akamai-mpulse | T | RUM: Akamai mPulse | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 31 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 32 | t-tag-manager-adobe-launch | T | tag manager: Adobe Launch | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 33 | t-analytics-adobe-analytics-experience-cloud-id | T | analytics: Adobe Analytics / Experience Cloud ID | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 34 | t-unknown-third-party-host-tag-demandbase-com | T | unknown third-party host tag.demandbase.com | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 35 | t-analytics-session-replay | T | analytics: session replay | 7/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 36 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 6/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 37 | t-unknown-third-party-host-adservice-google-com | T | unknown third-party host adservice.google.com | 6/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 38 | t-feedback-survey-voc-badge | T | feedback: survey / VoC badge | 3/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 39 | t-unknown-third-party-host-dsum-sec-casalemedia-com | T | unknown third-party host dsum-sec.casalemedia.com | 3/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 40 | t-unknown-third-party-host-x-bidswitch-net | T | unknown third-party host x.bidswitch.net | 2/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 41 | t-unknown-third-party-host-ace99a1e-akstat-io | T | unknown third-party host ace99a1e.akstat.io | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 42 | t-unknown-third-party-host-www-everestjs-net | T | unknown third-party host www.everestjs.net | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 43 | t-unknown-third-party-host-cdn-akamai-mookie1-com | T | unknown third-party host cdn-akamai.mookie1.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 44 | t-unknown-third-party-host-www-knotch-cdn-com | T | unknown third-party host www.knotch-cdn.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 45 | t-unknown-third-party-host-www-redditstatic-com | T | unknown third-party host www.redditstatic.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 46 | t-unknown-third-party-host-img-en25-com | T | unknown third-party host img.en25.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 47 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 1/7 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.linkedin.com" |
| 48 | t-unknown-third-party-host-analytics-o11-tech | T | unknown third-party host analytics.o11.tech | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 49 | t-unknown-third-party-host-px4-ads-linkedin-com | T | unknown third-party host px4.ads.linkedin.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 50 | t-unknown-third-party-host-ml314-com | T | unknown third-party host ml314.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 51 | t-unknown-third-party-host-a-usbrowserspeed-com | T | unknown third-party host a.usbrowserspeed.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 52 | t-unknown-third-party-host-idsync-rlcdn-com | T | unknown third-party host idsync.rlcdn.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 53 | t-unknown-third-party-host-ps-eyeota-net | T | unknown third-party host ps.eyeota.net | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 54 | t-unknown-third-party-host-securedvisit-com | T | unknown third-party host securedvisit.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 55 | t-unknown-third-party-host-secure-gl-imrworldwide-com | T | unknown third-party host secure-gl.imrworldwide.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 56 | t-unknown-third-party-host-match-sync-ad-cpe-dotomi-com | T | unknown third-party host match.sync.ad.cpe.dotomi.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 57 | t-unknown-third-party-host-pixel-tapad-com | T | unknown third-party host pixel.tapad.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 58 | t-unknown-third-party-host-c-bing-com | T | unknown third-party host c.bing.com | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 59 | t-unknown-third-party-host-ace8a422-akstat-io | T | unknown third-party host ace8a422.akstat.io | 1/7 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 60 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 7/7 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 61 | x-sign-in-account-links | X | sign-in / account links | 6/7 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://www.google.com/maps/place/Cuiab%" |
| 62 | chrome-search | S | header search: Search (chrome only) | 1/1 | index-backed | widget | self | pending | search-index-backed | none (results from the query index; overlay and typeahead per the contract) |  |
| 63 | chrome-drawer | M | header drawer: menu (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 64 | chrome-menu | M | header menu: Who we are, What we do, Our Thinking, Careers, US - EN (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 12 row(s) — read-settings, settled-dom-snapshot, sheet-sync, chrome-interaction, search-index-backed.
- **One owner decision batch:** 47 row(s) — inspect the XHR, add a vendor row · production backend (vendor form id + field mapping) · scope of the locale trees · datasource ownership / same-origin routing on production · CMP domain script reuse on the new host · which tags run on the new host; property ids.
- **Already delivered by the capture pipeline:** 5 row(s) — no work.
- **Host-bound on the target:** 3 of 3 probed API paths — the off-origin data work.
- **Martech:** OneTrust · 0/2 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 32
- **detect** — 17
- **interactive** — 5
- **capture** — 2
- **data** — 2
- **locale wave** — 2
- **forms** — 1
- **off-origin data** — 1
- **embeds** — 1
- **register** — 1
