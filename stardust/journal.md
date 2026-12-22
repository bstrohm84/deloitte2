
## Extract (site-scope)

- Scope: exactly the 70 URLs in stardust/.labs/site-plan.pages. Ran crawl.mjs with --pages-file, concurrency 2, wait medium and --dynamics. Real Chrome headless with STARDUST_STEALTH=0 (no stealth, no UA spoofing). No bot wall; no headed fallback.
- Result: 69/70 captured with live Playwright provenance (69/69 valid). 4 listed URLs 301 to new paths, and the target was captured (rows carry `redirectedFrom`). 1 failed: dbriefs-webcasts/finance-dealmakers-divestitures-and-carve-outs-getting-to-success.html returned HTTP 404 twice (retried once).
- Vision check (thumbnails, subagent): 5 pages recaptured at wait slow (2 OneTrust banners, 1 geo modal, 2 off-canvas location drawers). 3 remain suspect: generative-ai and offices have viewport-only screenshots (layout overflow); on predictrisk the H1 is dropped by the visibility filter, but it is present in the rendered HTML.
- Consent: OneTrust is auto-dismissed per context. Careers video embeds stay behind a consent placeholder.
- Page types (template-driven): article 34 (Dbriefs webcast/event detail), program 10, static 9, landing 5, listing 5, insights 5 (a separate Insights template, added to the catalog), unique 1. Archetypes and rep_url are in migration.json pageTypes[].
- Modules: 34 candidates from AEM component wrappers on 2 or more pages (migration.json modules[]). Typed slots were added to each page record.
- Census: style-census at 1440 over 69 pages → _brand-extraction.json. design/ was seeded and validated (exit 0) and brand-review.html rendered (8 tensions). cap-probe was not run: it writes stardust/replica/sizing.json, which is Track A's.
- Dynamics: detect on 7 archetype reps found 66 findings. They were curated into stardust/dynamic-features.md as 17 rows with hands-off assumptions A1–A6 and nothing decided-out.
- Sibling candidates were recorded but not captured, because the user named the scope.

## First page (Track A) — recreate and gate

- Captured https://www.deloitte.com/us/en.html into stardust/first-page/current (crawl --max 1 --dynamics; no bot wall, consent auto, no --headed); sizing: contentMaxWidth 1512, probeWidth 2560 (stardust/first-page/sizing.json). Assets harvested from the page's own responses (Open Sans 300/400/600, Dcom-EDE icon font, renditions, Scene7 loop mp4).
- Phase 2 (bounded-single): stardust/direction.md, design/ synthesized from the lift (0 validator errors), register with one deferred entry R-01 (Dcom-EDE licensing). Dynamics triage: stardust/first-page/dynamic-features.md (12 curated rows).
- Phase 3: stardust/prototypes/us-en-proposed.html + us-en-proposed.css on shared/canon.css, shared/motion.{css,js}; source-spec compare exit 0 at 1440 and 360 before round 1.
- Phase 4: 3 counted rounds per width (iter1 --full, iter2 pixel, iter3 --full). iter3: 1440 pixel 0.53% (aligned 0.38%), Δh 1, Clipped 0, content-diff 0🔴/0 nothing-lost, chrome-parity quiet; 360 pixel 0.98% (aligned 0.12%), Δh 0, Clipped 0, same probes clean. Video band masked (948:900) as captureState. Exit 2 remains only from "header contract: NOT COMPARED" — next: record the header contract, rounds.mjs decide (cap spent), cap-probe row, gate-all prototype table, then the gate end line.
- Interrupted at the coordinator's stop: prototype server (PID 24000) stopped; no background jobs left.

## Scope pruning (session 2)

- Removed 4 pages not selected in the site plan from stardust/state.json and stardust/migration.json (the 301 targets of plan URLs experienced-hires, join-deloitte-stride-cpa-licensure-program, join-deloitte-talent-networks, ai-enabled-depot-maintenance…): us-en-careers-experienced-professionals-html, us-en-careers-join-deloitte-stride-cpa-licensure-program-html-223c, us-en-careers-talent-network-html, us-en-dbriefs-webcasts-ai-enabled-sustainment-and-maintenance-html. state.json now 65 pages (article 33, program 7, static 9, landing 5, listing 5, insights 5, unique 1). No stardust/migrated or rollout coverage existed yet. The program rep (was talent-network) re-picked: us-en-careers-executive-jobs-html.

## Martech carry-over (session 2)

- Owner decision (made before the run): keep the source's analytics, tags and consent, everything disabled. spec-martech.mjs on home + the 7 archetype reps → stardust/martech (OneTrust 1 domain script, Adobe Launch 87 rules / 107 data elements, 2 GTM containers saved). dynamics-plan.mjs --martech --chrome → stardust/martech-contract.json + stardust/martech-handoff.md (consent model owner-decision; routes adobe-launch + 1, all enabled:false; aemMartech off; target off). GTM-M3GCS24P / GTM-5KS878 read by a throwaway extractor into tagNotes (cited). martech-scaffold.mjs → scripts/martech.js (no CMP · 0 routes enabled), hooked into scripts.js / consented.js / consent-check.js.

## source-fidelity-gate — first page us-en gate closed (2026-12-18)

- Header contract compared against stardust/chrome/header-contract.json: round 1 49 errors → mega-menu panels re-measured, Blockchain promo headings, motion (100 ms background-color), click-outside close, Tab/Escape/aria-expanded, search panel and the 161-link location selector added (shared/motion.{css,js}, prototype header) → round 2 2 errors (search typeahead suggestions come from the site's search backend; classed `owner` in stardust/chrome/header-decisions.json) → round 3 CAPPED.
- Page gate: rounds.mjs extend after iter3 (failed only on the not-yet-compared header contract); iter4 --full both widths: 1440 0.53%/aligned 0.38% Δh 1, 360 aligned 0.12% Δh 0, chrome-parity quiet, Clipped 0; its one nothing-lost (hidden Services promo card dropped by the header rework) restored, standalone content-diff-iter4b 0🔴/0🟡; accept-residual recorded to close the triple.
- cap-probe PASS @2560 (0/9 rows); prototype table (stardust/first-page/gates/prototypes-<w>, masks.json = the video captureState mask) PASS at 1440 and 360. source-spec compare now lists 3 video-section CTAs as missing: they are hidden until scrolled by the AOS slide-up the motion pass implemented (the gate's content-diff finds them).

## reconcile-first-page — Track B spec promoted, first page recorded (2026-12-18)

- Promoted stardust/current/design/ → design/ (DESIGN.md, PRODUCT.md, context.json, components/ verbatim; tokens/ kept from the code; front matter regenerated; design-validate exit 0, 4 block-without-contract warnings). Root DESIGN.md/PRODUCT.md links; design/ + root links added to .hlxignore. direction.md rewritten on the full-prep branch with the roster.
- stardust/reconcile-first-page.md: page type, blocks, scope, canon confirmed; dynamics corrected (3 first-page rows added as 18–20); chrome deferred to the insights archetype (DI header variant); listings deferred to D2.
- state.json us-en-html → approved (hands-off, prototype stardust/prototypes/us-en-proposed.html).

## recreate — listing archetype us-en-services-html approved (2026-12-18)

- iter3 --full confirmation both widths: 1440 0.36%/aligned 0.20% Δh 1; 360 0.41%/0.13% Δh 1; content-diff 0/0; Clipped 0; chrome-parity quiet; cap-probe PASS@2560; motion 1 parity (card bar hover). Footer crop 360 2.09% (bar 2%) from a shared 1 px footer heading→link gap in shared/canon.css (19 live vs 18) — queued as a canon fix once the parallel archetypes finish.

## recreate — program archetype us-en-careers-executive-jobs-html approved (2026-12-18)

- iter3 --full confirmations: 1440 0.20%/aligned 0.07% Δh 1; 360 0.65%/0.25% Δh 1; content-diff 0/0; Clipped 0; chrome-parity quiet; cap-probe PASS@2560. Interaction parity: in-page-nav scroll-spy, sticky share bar, back-to-top, accordion, mosaic story dialog (motion-compare 8 parity, 0 extra). Stats description heights frozen as captured (JS equalised). Footer crop 360 97.91% — same shared 1 px footer gap as the listing (canon fix queued).

## recreate — article archetype us-en-dbriefs-webcasts-tech-trends-2026-what-cfo-should-know-html approved (2026-12-18)

- iter3 --full pass + iter4 free confirmation: 1440 0.25%/aligned 0.09% Δh 1; 360 0.13% Δh 0; content-diff 0/0; Clipped 0; chrome-parity quiet; cap-probe PASS@2560. Motion: sticky event bar (thresholds lifted), back-to-top, 360 "Learn more about" dropdown, hover states; dead entries = class flips on hidden/empty live nodes.
- Shared-layer concerns queued for canon (apply after the archetype wave, before C0): html overflow-x hidden / body overflow-x clip; Open Sans 700 face; missing icon glyphs; footer first-column 1 px (also listing + program); back-to-top belongs to chrome; home-only tracking line after the footer.
- Remaining types: static (us-en-dbriefs-webcasts-dbriefs-cpe-information-html), insights (us-en-insights-research-centers-html), unique (us-en-offices-html). Brief: stardust/.work/replica/archetype-brief.md.

## recreate — static archetype us-en-dbriefs-webcasts-dbriefs-cpe-information-html approved (2026-12-19)

- 1440 iter3 confirmation: 0.25%/aligned 0.09% Δh 1; 360 iter3: 0.32% Δh 0; content-diff 0/0 (hidden feedback block replicated); Clipped 0; chrome-parity quiet; cap-probe PASS@2560 (sticky-bar columns made proportional). Rounds 2/3 at 1440, 1/3 at 360.
- Motion: sticky bar, back-to-top, progress bar, floating Contact Us/RFP — 9 match at 1440, 7 at 360. Reuses article layers unedited; share/sticky/back-to-top bar are canon candidates. Remaining: insights, unique (in flight).

## recreate — insights archetype us-en-insights-research-centers-html approved (2026-12-19)

- 1440 iter4 --full: 0.66% Δh 0; 360 iter4 --full: aligned 1.90% (1 px offsets) Δh 0; content-diff 0/0; Clipped 0; chrome-parity quiet; cap-probe PASS@2560 (content width 1574 above 1440). Rounds 2/3 per width. Residual: 360 footer crop 2.06% (glyph anti-aliasing), justified.
- Insights carries its own dark header/footer (shared/<slug>-di-chrome.css/js); motion: header dropdowns, For You panel, menu drawer, My Deloitte scroll banner. R-01 extended to Adelle Sans, Adelle Sans Condensed, Sabon LT Pro. sizing.json (1512) vs insights 1574 noted for canon. Remaining: unique (in flight).

## recreate — unique archetype us-en-offices-html approved (2026-12-19)

- 1440 iter2 --full: 0.01% Δh 1; 360 iter2 --full: 1.14% Δh 2 (436 volatile rows masked); content-diff 0🔴/0🟡 both widths; Clipped 0; chrome-parity quiet; cap-probe PASS@2560. 360 fixes: primary-offices title 14px <768, swiper slide role=group aria-label "1 / 2"/"2 / 2".
- 266k px page at 360: reference frozen standalone (reference.mjs --timeout 3600, ~40 min), gate run with GATE_SNAPSHOT=0, GATE_STITCH_TIMEOUT=3600, GATE_PROBE_TIMEOUT=10800 (content-diff ~80 min). IMAGERY GAP 14 vs 6 advisory: every source-only img renders 0x0.
- Motion: tab filter, dropdown (<1024), sticky bar, back-to-top — parity; only utility/BEM marker classes differ. All 7 archetypes approved. Prototype tables (gate-all --stage prototype, 1440 + 360, state.json roster) were started and stopped at the boundary — re-run them next (offices needs GATE_STITCH_TIMEOUT=3600 GATE_PROBE_TIMEOUT=10800), then recreate end.

## recreate — end: prototype tables (2026-12-19)

- gate-all --stage prototype, state.json roster, 7 archetypes: 1440 7/7 PASS, 360 7/7 PASS (worst: insights 360 aligned 1.9%; offices 360 1.14% Δh 2).
- Served with the range-capable static server (stardust/first-page/tools/serve.mjs): python http.server lacks Range, the home loop video never paints. masks.json (prototypes-1440/360) carries the archetype's captureState mask 948:900 for us-en-html (hero loop video), as in Track A's table.
- Next: Phase 5 handoff (migrate → deploy → rollout); martech flow before deploy.

## migrate plan — 7 archetypes placed (2026-12-19)

- migrate.mjs render, Path A, canon stardust/prototypes/shared/canon.css: rendered 7, refused 0. Broken links are out-of-plan targets (E2 repoints them). modules[] recorded per archetype for rollout B. Siblings (58) render per template after its C-archetype unit.

## A-inventory — 65 pages in the roster (2026-12-19)

- inventory.mjs: 65 pages (7 archetypes pending, 58 content-pending); 5 of the 70 plan URLs are not separate pages (1 source 404, 4 that 301 to a captured target). rollout.json site: aemcoder/9ca42fe4 ref main, live host main--9ca42fe4--aemcoder.aem.live.

## B-block — 31 template-disjoint blocks (2026-12-19)

- blocks.mjs + plan.mjs: 31 distinct module blocks, each converted on its archetype. Block ids prefixed per template (pg-, pi-, ev-, svc-, di-) because same-named sections differ per template's prototype; this keeps the C-archetype units disjoint so they run concurrently.

## B2-dynamic — 20 rows verified, martech scaffolded off (2026-12-19)

- dynamics-detect re-run on the 7 archetypes (61 findings): 20 curated rows hold, row 13 evidence widened (dotomi, tapad, akstat.io — same disposition). dynamics-plan --target-origin main--9ca42fe4--aemcoder.aem.live --martech → stardust/dynamics/dynamic-features.generated-plan.{json,md}; search API + i18n dictionaries 404 on target as rows 1/2/3/10/15 expect.
- Martech: OneTrust, Adobe Launch, 2 GTM containers, Web SDK, Target — 5 parts all disabled; scaffold current (scripts/martech.js unchanged).

## C-deliver — foundation + home archetype live (2026-12-19)

- C0: styles/tokens/fonts/favicon/head, header+footer blocks with an insights chrome variant (metadata Template|insights, /insights-nav, /insights-footer); /nav /footer docs noindex, published. Frozen 33 files.
- Home /us/en live: gate 1440 0.28% / 360 0.20% aligned, Δh ≤1, clip 0, content 0; crop header/footer ≤1.37%; chrome-parity 3 residual deltas per width (fixed header element vs fixed wrapper, skip link sr text, footer sponsor image) in eds-conversion-log.md. Licensing alert: Dcom-EDE, Adelle Sans, Sabon LT Pro self-hosted as captured.

## C-deliver — archetypes listing, program, article live (2026-12-19)

- listing /us/en/services: 1440 0.09% / 360 0.36% (Δh 33 at 360, empty trailing paragraphs), blocks svc-*; program /us/en/careers/executive-jobs: 0.71% / 0.91%, 10 program-* blocks; article (Dbriefs) tech-trends-2026: 0.2% / 0.2%, 8 ev-* blocks built for sibling variance. All gate-evidence exit 0, foundation unchanged.
- Foundation requests queued for C-final: nav Services links → /us/en/services; site-wide overflow-x clip (scoped override in ev-resources meanwhile).
- Remaining: archetype units static, insights, unique; then 9 cluster units (siblings render after their archetype), gate-all, final.

## C-deliver — gate-all 1440 and 360 on the published origin (2026-12-19)

- gate-all-1440: 63 PASS / 2 FAIL of 65 (generative-ai 11.53 % Δh 330, mobility-advantage MISSING 1 — cluster-program residuals).
- gate-all-360: 58 PASS / 7 FAIL of 65 — about 22.19 %, alliances 9.6 % Δh 382 (cluster-landing), and 5 program siblings on mobile hero art direction (career-pathways, internships, generative-ai, converge, mobility-advantage), all at round cap as recorded.
- Remaining: gate-all-wide (report), final (update-coverage --gate, C-deliver end).
- gate-all-wide (report, 2560): 56 within / 9 over of 65 — offices (the 266k-px locator; origin height unstable at 2560), global insights 20 %, about, generative-ai, internships, au, home (video-hero frame at 2560). Advisory, not a delivery criterion.
- Accept-residual overrides written for the 9 closed rows (all-1440 2, all-360 7), reasons per page in overrides.json; --compare-only rebuilt both tables: 65 delivered per width, measured numbers kept beside the override.

## C-deliver — final: coverage carries the gate tables (2026-12-19)

- foundation-freeze check: 33 files unchanged. update-coverage --gate all-1440 and all-360: 65/65 rows matched each, 0 status flips; 65 pages deployed, 0 with a failing gate (9 rows under documented accept-residual overrides).
- C-deliver closed. Next: D-site (sitemap, redirects sheet, / answers 200, assemble --verify-origin), then D2, E, E2, F–I.

## D-site — sitemap served 65, redirects wired (2026-12-19)

- redirects.tsv written (67 rows: `/`, `/index.html` → /us/en; 65 `.html` → extensionless), PUT to DA /redirects.json, preview + live 200; live `/` 301 → /us/en 200.
- 7 chrome docs (nav, footer, insights-nav/-footer/-footer-global, nav-au, footer-au) noindex on live; assemble --verify-origin: served 65 = assembled 65.

## D2-dynamic — parity 9/9 checks PASS on the live origin (2026-12-19)

- stardust/dynamics/parity.json: 21 features (10 done, 6 interim, 5 scaffolded-awaiting-owner); dynamics-check on aem.live: 9 PASS / 0 FAIL (mega-menu 45 triggers, YouTube playback 9 requests, hero loop video plays on /us/en and /au/en, accordion + office filter, 754 office cards ≥ 469, no page errors on 7 pages, martech gate: no tag host requested).
- No query index needed: no delivered block is index-fed (Dbriefs cross-links and promo cards are authored snapshots). Header search stays a hand-off to the source search results page (outside the plan; A1). About brand film: click-to-play, play() verified; headless click on native controls recorded as an environment limit.

## E-full-site — 65/65 verified on the live origin (2026-12-19)

- verify.mjs --base aem.live: 65 checked, 65 verified, 0 failed (200, no about:error, internal hrefs resolve, gate pass not false).
- Render check per template: no-page-errors on the first page of each of the 7 templates (D2 replay); restoreAtDelivery (home hero autoplay muted loop) playing on /us/en and /au/en, Δt 0.8 s.

## E2-link-audit — 26 links localized, internal hrefs 21/21 resolve (2026-12-19)

- localize-links: 26 source-host links to delivered pages made root-relative in 10 documents (nav, footer, insights-nav + 7 pages), redeployed live (deploy-batch 10/10 ok); --check exit 0.
- 21 distinct root-relative hrefs GET on aem.live: pages 200, 4 media 301 → stored copy; 1 protocol-relative external.
- 1560 source-host targets outside the plan stay absolute (scope extension, decision in direction.md; list rollout/e2-kept-absolute.tsv).

## F-optimize — gate PASS, 0 open P1 (2026-12-19)

- optimize --all on aem.live: 65 pages; open P1 0 · P2 55 · P3 4; source parity 39 (informational). Health 42 (seo 84, ai 0 — the 55 P2 are JSON-LD present on the source, absent on the delivered page; a11y/xpage not assessed).

## G-aem — no project edits; 59 findings accepted with reasons (2026-12-19)

- autofix-aem --dry-run: JSON-LD fixers manual; title fixers would draft truncated titles from the h1 — not applied (replica keeps captured strings verbatim).
- 55 jsonld P2 accepted: the source's JSON-LD is only per-image ImageObject stubs from its image component (contentUrl on media.deloitte.com), no page-level schema. 4 title-length P3 accepted: titles are the source's verbatim.
- optimize re-run: open P1 0 · P2 0 · P3 0; source parity 39 informational. No code or content changed, so verify stays 65/65.

## H-report — report.md, site index, learnings (2026-12-19)

- stardust/rollout/report.md: 65/65 verified, 7 templates, 31 modules verified, health 100 (59 accepted), pixel tables, parity table, Owner actions (8).
- coverage block rows recorded verified (31); site-index.mjs wrote stardust/README.md, site-index.json and the AGENTS.md/README.md marker blocks; learnings.md 4 pending entries.

## I-dashboard — dashboard, DA block library, header parity on the live host (2026-12-19)

- da-library: 59 blocks (139 variants), 13 template docs PUT + previewed, config library tab written.
- Header parity at the published stage: chrome-explore on aem.live (--root '#header'; 1440 6 controls/24 states, 390 2 controls/74 states truncated depth 4). Round 1: 5 errors — the What we do feature card's link text carried its type label ("… Service"); nav.html link text fixed to "Blockchain & Digital Assets", /nav redeployed live. Round 2: 2 errors, both owner-classed (search typeahead backend). Prototype-stage verdict kept at .work/chrome/header-parity-prototype.json.
- dashboard.mjs written. Local done-check: header_parity (2 owner) + rollout_incomplete; the runner's check lists rollout_incomplete only.

## Handoff — complete (2026-12-19)

- done-check (runner): complete, no gaps. 65/65 pages live and verified on main--9ca42fe4--aemcoder.aem.live; gate-all 1440 and 360 65/65 delivered (9 documented overrides); dynamics 9/9; optimize 0 open; redirects and sitemap served.
- Owner actions in stardust/rollout/report.md § Owner actions (martech enablement, font licences, search backend, Eloqua, locale/sign-in, unknown hosts, typeahead, JSON-LD).
