# Dynamics parity check — https://main--9ca42fe4--aemcoder.aem.live — 2026-12-19T19:42:53.765Z

Replayed 9 checks over 23 features · pass 9 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| Header mega-menu | M | done | dom-count | PASS | 45 × .site-header a.has-levels (min 40) |  |
| YouTube embeds | V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 9 (ok) | www.youtube.com:200×7 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 googleads.g.doubleclick.net:302×1 googleads.g.doubleclick.net:200×1 i.ytimg.com:200×1 www.google.com:200×1 www.gstatic.com:200×1 yt3.ggpht.com:200×1 www.youtube.com:204×2 jnn-pa.googleapis.com:200×1 |
| Home hero autoplay loop video | V | done | video-plays | PASS | iframe/video: false · video playing (Δt 0.80s) |  |
| Home hero autoplay loop video | V | done | video-plays | PASS | iframe/video: false · video playing (Δt 0.81s) |  |
| Accordions, tabs, sliders, in-page nav, back-to-top | M | done | dom-count | PASS | 1 × .program-accordion-item (min 1) |  |
| Accordions, tabs, sliders, in-page nav, back-to-top | M | done | dom-count | PASS | 8 × .off-filter-nav a, .off-filter-nav button (min 5) |  |
| Office locations | CR | done | dom-count | PASS | 754 × .off-country-office (min 469) |  |
| No uncaught exceptions on the archetypes | A | done | no-page-errors | PASS | none on 7 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (4 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- Header search (S) — interim · owner: A1: proxy the source search API or index the migrated corpus with a results page (a page outside this run's scope)
- Select your location drawer (I18N) — interim · owner: A2: locale scope — only us/en, au/en and global/en/insights pages migrated
- Geo / experience-selector first-visit modal (CR) — interim · owner: revisit: whether the first-visit geo prompt is wanted on the new host
- About brand film (click to play, controls) (V) — done · environment limit: headless Chromium does not toggle native <video controls> on a click of the element, so the click flow is not replayable here; play() proves the media plays
- Eloqua-backed form (talent network / subscription) (F) — scaffolded-awaiting-owner · owner: A4: Eloqua form id, fields and consent text
- AEM i18n dictionaries (D) — done
- AEM / app globals (A) — done
- OneTrust CMP (T) — scaffolded-awaiting-owner · owner: A5: enable the OneTrust domain script for the new host
- Tag stack (Launch, GTM, Analytics, pixels) (T) — scaffolded-awaiting-owner · owner: A5: which tags and properties run on the new host
- Unclassified XHR hosts (A) — scaffolded-awaiting-owner · owner: classify api.company-target.com, gigya, jnn-pa.googleapis.com
- My Deloitte sign-in links (X) — interim · owner: A6: confirm auth stays external
- OneTrust text-resize iframe (V) — scaffolded-awaiting-owner
- Recent / Upcoming Dbriefs cross-links (L) — interim · owner: a future Dbriefs index page
- Home hero entrance + non-visible toggle (M) — done
- AOS scroll entrances (M) — done
- Adobe Target promo slot (CR) — interim · owner: personalization stays with Adobe Target (martech contract target, off)
