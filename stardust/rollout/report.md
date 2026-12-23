# Rollout report — www.deloitte.com (US) → AEM Edge Delivery

```
rollout — https://www.deloitte.com/us/en.html → aem-eds (main--9ca42fe4--aemcoder.aem.live)
Pages       65 total · 65 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale · 0 failed
Templates   7 (landing, listing, article, program, static, insights, unique) — every template delivered in full
Blocks      31 planned modules · 31 verified (delivered by 60 EDS blocks)
Quality     health 100/100 · open P1 0 / P2 0 / P3 0 (59 accepted with reasons; 39 source parity, informational)
Pixel table prototypes 7/7 PASS @1440, 7/7 @360 · deployed 65/65 delivered @1440 (63 PASS + 2 override, pixel-only 64/65),
            65/65 @360 (58 PASS + 7 override) — gates/{prototypes,all}-{1440,360}/summary.md; wide 2560 report 56/65 within
Design      drift advisory only
To deliver  none
Content     0 pages awaiting content track
```

Scope: 70 planned URLs → 69 captured (1 source 404) → 65 delivered (4 planned URLs 301 to pages outside the plan; their targets are not migrated).
Site assembly: sitemap served 65 = assembled 65; redirects sheet 67 rows (`/` → `/us/en`, every source `.html` URL → its delivered path); 7 chrome documents `noindex`.
Links: 26 internal links localized; 1560 source-site targets outside the plan stay absolute (direction.md decision).

## Accepted residuals (overrides, per page reason in gates/all-<w>/overrides.json)

- 1440: generative-ai (11.53 %, Δh 330), mobility-advantage (1 missing string) — cluster-program residuals.
- 360: about, alliances, career-pathways, internships, generative-ai, converge, mobility-advantage — live mobile hero art direction and scroll-driven reveal states.

## Dynamic parity (stardust/qa/dynamics-report.md)

| feature | status | check | result |
|---|---|---|---|
| Header mega-menu | done | dom-count | PASS 45 triggers |
| YouTube embeds | done | video-plays | PASS, 9 playback requests |
| Home hero loop video (/us/en, /au/en) | done | video-plays | PASS, Δt 0.8 s |
| Accordions, office filter | done | dom-count | PASS |
| Office locations | done | dom-count | PASS 754 ≥ 469 |
| No page errors (7 template pages) | done | no-page-errors | PASS |
| Consent + tags | scaffolded-off | martech | PASS, no tag host requested |

Without a replayable check: header search (interim hand-off to the source search), locale selector (interim), Eloqua form (no page in scope carries it), sign-in links (external), Dbriefs cross-links and Target promo cards (authored snapshots), about brand film (click-to-play; headless environment limit, play() verified).

## Owner actions

- Turn on consent and tags: every part of stardust/martech-contract.json is carried over disabled (OneTrust, Launch/GTM, Analytics, pixels); enable the parts to keep and the OneTrust domain script for the new host (stardust/martech-handoff.md).
- Font licensing: Dcom-EDE, Adelle Sans and Sabon LT Pro are self-hosted as captured; confirm the web licences cover the new host.
- Site search: decide whether the header search keeps handing off to www.deloitte.com search results or gets a results page over the migrated pages (dynamic-features row 1, A1).
- Eloqua form: supply the form id, fields and consent text when a page with the form is migrated (row 7, A4).
- Locale scope and sign-in: confirm other country sites and My Deloitte stay external links (rows 2, 15).
- Classify the unknown XHR hosts (api.company-target.com, gigya, jnn-pa.googleapis.com) and supply the hero video stream source if the Scene7 rendition should replace the self-hosted loop (rows 6, 14).
- Header search typeahead: 2 header-contract differences are owner-class (the source typeahead API).
- Structured data: the source carries only per-image ImageObject JSON-LD; add page-type JSON-LD if wanted.
