# EDS conversion log

## Publish decision (2026-12-18)

Decision: **publish**. Made by the site owner before the run (hands-off). Every delivered page, the redirects sheet and the chrome documents (nav, footer and their locale variants) go live on the aem.live origin (`deploy-batch.mjs` without `--no-publish`, or `POST https://admin.hlx.page/live/…`).

## Martech decision (2026-12-18)

Decision: keep the source site's analytics, tags and consent. Carried over through the dynamics martech flow with every contract part disabled; enabling a part stays with the owner.

## C0 foundation (2026-12-19)

- Tokens: lifted canon `:root` → `design/tokens` (`design-tokens.mjs from-css`) → `styles/tokens.css`
  (generated, loaded before styles.css; stylelint-ignored, checked by `lint:tokens`). Reset keeps the
  canon's `content-box` (the gated prototype and the live site); width+padding rules carry their own
  `box-sizing: border-box` as lifted.
- Fonts: Open Sans 300/400/600/700 (OFL) + proprietary Dcom-EDE, DI Dcom-EDE, Adelle Sans (+ Condensed),
  Sabon LT Pro self-hosted as captured — LICENSING ALERT, see fonts/LICENSING.md (register R-01).
- Chrome: `/nav` + `/footer` (noindex) → template-slotted header/footer blocks (click mega menu with
  tabs + feature card, search overlay, site selector dialog, mobile drawer). Insights template
  (metadata `Template | insights`, `nav | /insights-nav`, `footer | /insights-footer`) dispatches to
  `blocks/header/header-insights.js` / `blocks/footer/footer-insights.js` (dark DI chrome + subscribe banner).
- Home `/us/en` blocks and decode tiers: hero-fixed (template-slotted), video-hero (template-slotted;
  mp4 remuxed from fragmented CMAF to progressive — the media bus refused the capture,
  AEM_BACKEND_MP4_PARSING_FAILED), promo-cards (reconstructive), story-slider (reconstructive),
  feature-split (template-slotted). Section bars and bands are default content + section styles
  `bar-green|bar-blue|bar-teal|band|band-grey` (D1). Art direction: a second authored picture = mobile crop.
- Residuals: footer "Job Search" external icon needs the authored `<em>` marker (done); chrome-parity
  3 deltas per width (header position fixed vs live static-in-fixed-wrapper, the skip link's hidden
  text, footer sponsor img) — kept: the fixed host is what keeps the stitched header crop at parity.

## C-archetype listing — /us/en/services (2026-12-19)

- Blocks and decode tiers: svc-breadcrumb (template-slotted; authored `<ul>`, EW5 list rule),
  svc-hero (template-slotted; wide + narrow picture = art direction, editorial DA media
  `media/services/`), svc-list (reconstructive; card-as-link, EW6 unwrap; variant cell
  `green | plain`, @ew-exempt), svc-help (reconstructive; heading-as-link cards).
- D1 advisories (breadcrumb, hero, help as blocks): kept — each is a fixed bespoke composition
  (overlay crumb trail, image band with gradient, arrow-card band) that default content cannot carry.
  D3 advisory (svc-list rows 1 vs 2 cells): the optional variant cell.
- Omitted by decision: the two case-study sliders the live page ships hidden
  (cmp-layout-container--hide) — invisible on live and in the prototype; block-roundtrip run against
  the prototype minus that hidden node (stardust/.work/rollout/probes/archetype-listing/), exit 0,
  EW 63/64 editable + 1 exempt. Business Process Solutions / Cyber trailing empty paragraphs not
  authored (residual: 360 Δh +33 px).
- Gate (preview origin): 1440 aligned 0.09 % Δh 1; 360 aligned 0.36 % Δh 33; content MISSING 0 /
  HIDDEN 0; no captureState masks. Foundation request: nav "Services" hrefs localizable.

## archetype-program — /us/en/careers/executive-jobs (2026-12-19)

- Blocks (decode tier): program-breadcrumb, program-in-page-nav, program-hero, program-text
  (intro|why|commit|fine), program-share (template-slotted); program-stats, program-accordion,
  program-mosaic (reconstructive); program-cta, program-feedback (template-slotted).
  Module map: pg-sticky + back-to-top live inside program-share (sticky bar = EW4 copy of the bar);
  pg-col text runs = program-text/-share/-stats/-accordion; pg-cta = program-cta.
- D1 🟡 justified: breadcrumb / in-page-nav / hero / text / cta are fixed live components
  (absolute crumb trail, fixed dot rail with scroll-spy, art-directed banner, 700 px column runs,
  large-image-left CTA) whose spacing is not default-content. D3 🟡: mosaic title row (1 cell) +
  story rows (3 cells); feedback rows by state.
- In-page-nav anchors author the pipeline heading ids (#why-deloitte, #commitments-to-our-people,
  #deloitte-leadership-stories-in-their-words, #ready-to-lead-with-deloitte).
- Motion implemented: scroll-spy, sticky share bar (.is-sticky), back-to-top, accordion toggle,
  mosaic tile open + story <dialog>. captureState none, no masks.
- Fix rounds: 360 round 1 content MISSING 4 (live mobile tiles expose "Find out more", hide the
  role line) → fixed. Gate (preview): 1440 aligned 0.71% Δh -9 PASS; 360 aligned 0.91% Δh 7 PASS.
- Feedback banner authored but hidden (hidden on live); thanks icon not carried (decorative, hidden).

## C-archetype article — /us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know (2026-12-19)

- Blocks (prefix `ev-`, reused by the 32 Dbriefs/event siblings) and decode tiers: ev-inpage
  (template-slotted; panel hidden with no anchors, as live), ev-sticky (template-slotted; fixed bar
  parked off-screen, `.is-sticky` on scroll-down past its offset / 250px mobile, out on scroll-up;
  also mounts the back-to-top button before the footer), ev-hero (template-slotted art direction:
  1–3 pictures = all | desktop+mobile | desktop+tablet+mobile), ev-banner (template-slotted, rows
  classified by content: h1 row = title, h2–h6 row = date, plain rows = badge then type, link
  paragraphs = CTA), ev-learn (template-slotted; mobile dropdown clones links with
  stripInstrumentation, EW4), ev-body (template-slotted; first of ≥2 rows = intro, rest = copy;
  generated share bar), ev-resources (reconstructive, one row per icon item; link → card-as-link,
  EW6), ev-related (template-slotted; empty grey band + card, as live).
- Every block tolerates omitted/extra cells (classification by content, leftovers kept).
- D1 🟡 single-column prose blocks (ev-inpage, ev-sticky, ev-hero, ev-learn, ev-related): bespoke
  components with generated chrome / behaviour, not default content.
- Presenters paragraph authored with `<b>` (not `<strong>`): delivery-lint `one-cta-per-p` targets
  buttonizable multi-link paragraphs; this is body copy with three bold links.
- Scoped overrides (foundation request filed): `html{overflow-x:hidden}` / `body{overflow-x:clip}`
  on event pages (live root clipping of the 700px "Recent On-demand" icon at 360), and no trailing
  22px line box under the footer (live event pages end at the footer bottom).
- Back-to-top hidden under 1024 (live: under 1201) — target breakpoints are mobile-first 768/1024.
- Gate (preview origin): 1440 aligned 0.2% Δh 1, 360 aligned 0.2% Δh 1; clipped 0; content
  MISSING 0 / HIDDEN 0. Round 1 fixes: share-link labels/href `#` as live, intrinsic-size icon.

## C-archetype insights — /us/en/insights/research-centers (2026-12-19)

- Chrome: foundation DI variant via metadata `Template | insights`, `nav | /insights-nav`,
  `footer | /insights-footer` (the "My Deloitte" subscribe banner rides the insights footer).
- Blocks (prefix `ins-`): ins-intro (template-slotted: h1 → title, the rest → subtitle; empty
  eyebrow slot + grey rule are generated chrome), ins-centers (reconstructive: a heading-only row
  starts a set, any row with an image/link is a card; first link → card-as-link, EW6).
  Module map: di-intro = ins-intro; di-sets = ins-centers; di-band (empty grey bands, hidden
  profile modals) = decorative ::before/::after of ins-centers; di-subscribe = foundation footer.
- D1 🟡 ins-intro: fixed 8/12 column with live spacing + rule, not default content. D3 🟡
  ins-centers: set-title rows (1 cell) vs card rows (2 cells: image | heading + description).
- Block CSS carries fallbacks for the `body.insights` --di-* tokens (local harness has no
  template class). captureState none, no masks.
- Gate (preview origin, round 1): 1440 aligned 0.69% Δh 0; 360 aligned 1.9% (unaligned 2.75%,
  4 offset steps 4px) Δh 0; clipped 0; content MISSING 0 / HIDDEN 0. No fix rounds needed.

## C-archetype static — /us/en/dbriefs-webcasts/dbriefs-cpe-information (2026-12-19)

- Blocks (prefix `static-`) and decode tiers: static-fab (reconstructive, one link paragraph per
  quick link; icon by href; generated toggle + backdrop, ≤1200 scroll toggle), static-sticky
  (template-slotted; type + title paragraphs, generated share bar, `.is-sticky` on scroll, page
  progress bar, back-to-top ≥1201), static-hero (template-slotted art direction 1–3 pictures,
  DA media `media/dbriefs-webcasts/`), static-title (template-slotted: paragraphs before the
  heading = tag, heading = title, rest = intro; generated share bar), static-text (template-slotted
  rich-text run, ×3), static-table (reconstructive: leading 1-cell rows = title, other rows = table
  rows; empty thead row as live), static-links (template-slotted; off-site links get target +
  external icon, self link aria-current), static-feedback (hidden, as live; @ew-exempt),
  static-band (page-end white space for the empty promo/spacer slots + pale-green band).
- D1 🟡 justified: every block sits in the live 7/12 content column (58.33 % of the 1400 grid,
  812 cap) with live float-column margins, generated chrome or behaviour — not default content.
  D3 🟡 static-table: title row (1 cell) + data rows (4 cells).
- Omitted by decision: hidden in-page-nav "Jump to:" panel (no anchors, hidden on live), hidden
  table caption duplicate, hidden link-list overflow toggle, hidden feedback thanks icon.
  block-roundtrip probe = prototype with static-* classes and the h1's inner `<span>` unwrapped
  (classifier read it as body); --ew exit 0 at 1440 and 360, EW 44/44.
- Scoped overrides (article's foundation request already filed): html/body root clipping and no
  trailing line box under the footer, keyed on `:has(.static-hero)`.
- localize-links run on a mirror of the whole tree, only this page written back (1 localized);
  the article page's link to this page is now localizable (left to its owner / C-final).
- Gate (preview origin): 1440 aligned 0.09 % Δh 1, 360 aligned 0.33 % Δh 1; clipped 0; content
  MISSING 0 / HIDDEN 0; no captureState masks. Round 1 (counted, 360 pre-gate): table cells
  `overflow-wrap: anywhere` (live word-break), table height 460 → 712 as live.

## C-archetype unique — /us/en/offices (2026-12-19)

- Blocks (prefix `off-`) and decode tiers: off-hero (template-slotted; rows classified by content:
  pictures = art-directed background via CSS vars, h1 row = intro, 2-cell rows = stats, heading row =
  "Primary offices" box with two generated empty slides, as live), off-filter (template-slotted;
  authored list -> region tabs, dropdown < 1024, sticky under the header via its wrapper, also mounts
  back-to-top), off-country (reconstructive; one block per country, region = variant; group rows
  segmented on h5, optional h3 city subtitle, empty subtitle generated aria-hidden).
- Dynamic row 9 (cr-office-locator, static-snapshot): the settled DOM authored as content (130
  countries, 754 offices); the region filter is client-only over the authored blocks.
- Content: source-relative hrefs restored to absolute www.deloitte.com (other-locale targets kept
  absolute); 39 empty live hrefs -> the page itself; 7 bare-text addresses authored as one paragraph;
  the three RTE "flush" paragraphs as one paragraph of lines; the Treviso clipped pasted line kept as a
  trailing line. Social links author their accessible name as link text (icon shown, text sr-only).
- Residual: 15 live empty `<p>&nbsp;</p>` spacers in office addresses are dropped by the delivery
  pipeline (-40 px each) — Δh within tolerance. D3 🟡 (mixed cell counts by role), justified.

## C-cluster static — 8 siblings of /us/en/dbriefs-webcasts/dbriefs-cpe-information (2026-12-19)

- Siblings forked from the archetype encoder (extract → gen, probes/cluster-static/): 3 perspective
  pages (HRCI, webcast help, forgot CPE) reuse fab/sticky/hero/title/text/table/links/feedback/band
  as-is; 5 legal pages (accessibility, ethics contacts, global report legal, PredictRisk privacy,
  Sustainability Fusion terms) use the shared `legal` looks: static-title (legal) grey band — row 1
  title + optional "Last updated", row 2 optional outlined pill (link or plain text), 5/2/5 of the
  900 column; static-text (legal) 900 column, (legal, subtitle) grey cmp-subtitle h3.
- New block static-accordion (reconstructive, one row per item: heading cell + panel cell; ethics
  contacts) — contract design/components/static-accordion.json; EW 34/34.
- Additive static-text levels h3/h4/ol/sub; static-title intro h2 (cmp-subtitle under the title).
- Design debt (stardust/replica/design-debt.json, one page each): static-text `spaced` (HRCI edge
  <br>/&nbsp; breaks the DA pipeline strips), static-band `promos` (HRCI curated promo cards shown
  below desktop; card-as-link EW6).
- Not encoded: new-window icon/target on authored text links (live per-link class, not derivable
  from the href); hidden Jump-to panel on webcast help; empty accordion on PredictRisk; PredictRisk
  in-page TOC anchors (#introduction …) have no target ids on EDS (live ids on text components).
- Feedback banner stays hidden on webcast help: the gate's frozen reference has it hidden (it only
  shows after analytics consent).
- localize-links run on a mirror of the whole tree, only these 8 pages written back.

## cluster-insights (C-cluster, template insights) — /us/en/insights/{topics,multimedia,industry}, /global/en/insights

- Encoder: archetype ins-intro + ins-centers (template-slotted / reconstructive as the archetype).
  Additive ins-centers: content-type label (wholly bold paragraph, or h5/h6 after the title →
  .ins-centers-type); look `plain` (white sets, no top band; 3 pages). Design debt (one page each):
  ins-centers `two-up`, `bands-below` (multimedia), `listing` (industry), ins-intro `global`.
- New blocks for the global DI homepage (compositions the archetype lacks): ins-stories
  (reconstructive, one row per story; looks feature / pair / strip; two images = art direction,
  narrow then wide — the source's per-breakpoint Scene7 crops) and ins-columns (reconstructive by
  content: head row, then rows of columns read as items; card-as-link EW6 for linked-heading items;
  looks rail / spotlight / videos / top10 / collections / promos). The lead section is a grid of
  the section's ins-stories + ins-columns(rail) wrappers (ins-stories.css). Contracts
  design/components/ins-stories.json, ins-columns.json; design-validate --new-blocks exit 0.
- Industry: the client-rendered filter bar, sort/view, "Showing 1-6 of 450" and pagination are not
  migrated (dynamic, contentDeviations[]); the first result page is authored and the controls'
  space is kept so the grid sits where it did.
- block-roundtrip --ew: topics / multimedia / industry closed (0 🔴). Global: the Path A' src is
  the hydrated capture's main region (no per-block sections), so the per-block structural diff is
  not meaningful; EW gate 25/25 editable, 0 dead, 0 duplicated; the published-origin content probe
  is MISSING 0 / HIDDEN 0 at both widths.
- Residuals: global 360 passes at 9.73 % aligned (bar 10 %) with Δh -214 — the served
  /insights-footer (US, research-centers column) is ~217px taller than the source's global DI
  footer (TOPICS column); foundation request filed. Topics 360: the source's empty 2-col promo
  container (~97px) above the cards is not reproduced (Δh 72, within tolerance). Global strip
  carousel: scrollable row + code-made "next" control instead of the source slider. Global 360
  "More from Deloitte Insights" group sits on grey (source white).
- Gate rounds: global 360 took four runs (one re-run on stale CDN code, one on a broken
  art-direction wrapper); the others passed in ≤2 counted rounds per width.
- localize-links: --dry-run over the tree; no link in these four files changes (targets not
  delivered); /insights-nav.html localizable links are chrome (frozen).

## cluster-listing (listing siblings: industries, events, our-thinking, case-studies-collection)

- Encoder: the services archetype (svc-*), Path A' clones under stardust/.work/rollout/cluster-listing/src
  (services migrated HTML forked, main = the sibling's block tables); content from
  gen-content.py (verbatim from the hydrated captures), chain.sh (localize on a whole-tree mirror,
  only these four written back; sanitise; delivery-lint 0/0/0). Variance probe:
  stardust/.work/rollout/cluster-listing/variance.json (exit 2: the archetype's svc-* selectors
  do not exist on the source — compositions compared by hand from layout trees).
- Industries: svc-hero + svc-list (banded, three-up) + svc-help, no new block. svc-list gains
  additive looks `banded` (head + intro on the mint band) and `three-up`, and the card bar colour
  words accessible-green | teal5 | blue10 | teal3 | green2 (cell 2, like green | plain).
- Events: svc-hero (new additive look `padded`, live muf-paddings below 1024px) + svc-feed +
  static-band (reused unchanged; the band geometry after an events feed is a scoped override in
  svc-feed.css). Our thinking: svc-hero + promo-cards (reused unchanged, home's insights logo) +
  svc-media (panel) + svc-media. Case studies: svc-breadcrumb + svc-hero + svc-split +
  svc-carousel + svc-feed. The promo-cards top space after the hero is a scoped rule in
  svc-hero.css.
- New blocks (compositions the archetype lacks): svc-feed (reconstructive — tab bar, event cards
  / story card-as-link, "Show more"; the narrow-screen dropdown button is a derived copy,
  @ew-exempt), svc-media (template-slotted head + image/text rows; panel look), svc-split,
  svc-carousel. Contracts design/components/svc-{feed,media,split,carousel}.json; design-validate
  --new-blocks exit 0.
- Dynamic: events (df-event-details) and case studies (df-blog-post) feeds are client-rendered;
  their settled cards are authored per dynamic-features "Hub card grids" (contentDeviations[]);
  the case-study feed shows the 8 hydrated stories (+7 behind "Show more" are not in the capture).
  Slide 1 "Read the story" opens a video modal on the source: authored as bold text, no link.
- block-roundtrip --ew: EW gate closed on every page (industries 25/25 + 6 exempt variant words,
  events 17/17, our-thinking 36/36, case studies 63/63; 0 dead, 0 duplicated). The structural
  per-block diff is not meaningful against the Path A' src (raw block tables, relative hrefs).
- The svc-hero / svc-list additive changes stale the services archetype's standing gate rows
  (reuse key: block code) — its render is unchanged; it needs a re-gate by its owner / the
  all-pages run.

## cluster-program — 6 siblings of /us/en/careers/executive-jobs (2026-12-19)

- Pages: /us/en/careers/{deloitte-open-talent-faqs, career-pathways, internships},
  /us/en/products/{converge, mobility-advantage}, /us/en/issues/generative-ai. Path A' clones
  (stardust/.work/rollout/cluster-program/src/), content generated from the hydrated captures by
  stardust/.work/rollout/probes/cluster-program/gen.mjs (verbatim serializer lib.mjs).
- Reused unchanged: static-fab (open-talent Contact Us), story-slider (gen-ai dual slider).
  Archetype blocks extended additively (archetype render unchanged): program-hero `overlay`
  (+ `dark`, `side`, `poster`) — text row over the banner; program-share — an optional CTA
  paragraph rides in the sticky bar; program-text `bare|faq|end|figure|wide|full|spaced|note|
  quicklinks`; program-cta `banner`; program-accordion `numbered`; program-breadcrumb `light`.
- New blocks (contracts design/components/program-{columns,cards,embed}.json): program-columns
  (template-slotted: text beside media, label column, icon features, people, fixed-bg panel),
  program-cards (reconstructive: landing / boxed / people / related / stack cards; card-as-link
  EW6 under `link`), program-embed (YouTube / Infogram from one authored link, lazy iframe; the
  link stays as a visually hidden caption). Social icon links keep their label in an sr span.
- Decode notes: this project's decorateButtons only buttons `<strong|em><a>`; DA normalises
  `<a><strong>` back to `<strong><a>`, so bold links in program-text.full / program-columns are
  reset to link style by CSS. In-page anchors author the pipeline heading ids (deviation logged).
- Variants used by one page → stardust/replica/design-debt.json (25 looks).
- Gate (preview origin), 3 counted rounds per width + confirmation round 4 (2026-12-19
  13:25–13:40, fresh EDS captures after e58fa36 / 97f92b7):
  1440 PASS: open-talent-faqs 0.87 %, career-pathways 1.47 %, converge 4.37 %, internships 6.64 %.
  Residuals 1440: mobility-advantage — pixel 8.35 % / offsets pass, content MISSING 1 (the
  "Laura Edell" profile link the live page repeats on the photo; the name link is served);
  generative-ai — aligned 11.53 % (was 14.47 %; round 4 fixed the insights grid: four 320px
  boxes with the live empty promo boxes, text over image), Δh 330 (5.5 %): story-slider (reused,
  read-only) lays the slider shorter and the bands below follow; the live "promo link" (apac
  trustworthy AI report) is an empty 8px promo card on the live page, not reproduced.
  360 PASS: open-talent-faqs (2.73 %, offsets within roster tolerance). Residuals 360 (round 4 =
  confirmation, unchanged from round 3): career-pathways 16.0 % (Δh -33), internships 32.0 %
  (Δh 59), mobility-advantage 20.7 % (Δh -360), converge 38.0 % (Δh 1174), generative-ai 38.4 %
  (Δh 683, MISSING 1 promo link as at 1440). Cause: the live mobile heroes use separate
  art-direction assets (e.g. career-pathways-mobile-image; converge lays its text over a tall
  crop) that the authored content does not carry, plus per-component mobile layouts
  (carousels scrolling sideways, 14px container copy, collapsed quick links/tabs). Closing them
  needs a content pass (mobile hero image rows, per-page variants), not CSS; left as debt.
- The additive changes to program-hero/-text/-share/-cta/-accordion/-breadcrumb stale the
  archetype's standing gate rows (reuse key: block code); its render is unchanged — re-gate the
  archetype in the all-pages run.

## cluster-article-1 — 8 siblings of /us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know (2026-12-19)

- Pages: /us/en/events/legals-role-in-the-race-to-embrace-genai and 7 Dbriefs webcasts
  (reinventing-finance, the-ai-workforce, treasurys-digital-asset, enhancing-assurance,
  strategic-divestitures, after-the-close, leveraging-tech-and-data). Encoder: archetype ev-*
  blocks, content from the hydrated capture (stardust/.work/rollout/cluster-article-1/
  gen-content.cjs, reusable by article-2..4; notes in stardust/rollout/units/article-notes.md).
  Decode tier unchanged: template-slotted (sticky, hero, banner, body), reconstructive
  (resources rows, profile cards).
- Variance probe (sibling-variance, exit 2): the ev-* probe selectors are EDS-only, so the live
  side reported MISSING; the real variance came from the captures: teal events banner, body with
  an aside CTA card, speaker text in the resources band, "Get in touch" profile slider, titled
  related band, no learn list / untitled learn list, smart-crop hero renditions, an empty grey
  theme2-13 band (14 of 32 article pages), resources without the empty accordion spacer.
- Block changes (all additive; archetype render unchanged): ev-banner `teal`; ev-body `aside`
  + 20px between several intro paragraphs; ev-resources speaker text, profile slider (photo
  links to the profile like live), `flush`, `banded`, empty ruled list without bottom margin;
  ev-related `ev-related-titled`; ev-learn `ev-learn-untitled` (inline on mobile). Contracts
  declare the looks. These stale the archetype's standing gate rows (reuse key: block code);
  re-gate it in the all-pages run.
- DA transport: a `<br>` at the edge of `<b>` (`…Inc.<br>&nbsp;…</b>`) is dropped — the encoder
  moves edge breaks out of inline elements. DA also drops trailing `<br><br>` inside a list item
  and nbsp-only paragraphs: not authorable.
- migrate.mjs render must run while the pages are `directed`; a re-render after
  `state.mjs advance --to migrated` takes branch A (fidelityTier archetype). The final re-render
  here did that; the sidecars' renderBranch/fidelityTier/archetypeSource/template were restored
  to A' / sibling / the archetype slug by hand (gates and variants kept).
- Gate (preview origin), 1440: 3 rounds, 360: 2 rounds — 8/8 PASS both widths. Worst aligned:
  1440 strategic-divestitures 1.28 % (Δh 49), 360 strategic-divestitures 1.09 % (Δh 49).
  Residual: strategic-divestitures Δh 49 at both widths — the live list item's trailing
  `<br><br>` and a `<p>&nbsp;</p>` blank line, both dropped by DA (offsets over the strict bound,
  within the roster tolerance; row PASS). reinventing 360 Δh 25, legal 360 Δh -19 (row PASS).

## cluster-landing — 4 siblings of /us/en (landing template, 2026-12-19)

- Pages: /us/en/alliances, /us/en/about, /us/en/about/sponsorships, /au/en. Path A' clones of the
  home archetype (us-en-html), `rendered 4, unchanged 0, refused 0, passthrough 0`, fidelityTier
  sibling; content-count + content-fidelity gates and contentDeviations recorded.
- New blocks (compositions the home archetype lacks; contracts seeded, design-validate
  --new-blocks exit 0): landing-hero, landing-mosaic, landing-text, landing-cards,
  landing-people, landing-collage, landing-stats, landing-reveal.
- Additive variants on home blocks (/us/en render unchanged by construction): hero-fixed
  subtitle, feature-split CTA row / `panel` / `structure` / `news`, promo-cards subtitle head /
  `spaced`, story-slider `dual` / `flush`. They stale us-en-html's standing gate rows (reuse
  key: block code) — re-gate it in the all-pages run.
- One-page looks → stardust/replica/design-debt.json (11 looks).
- Masks added: all-1440 au-en-html 948:900, sponsorships 48:600; all-360 au-en-html 948:900,
  sponsorships 48:552.
- Gate (preview origin), 1440: 4/4 PASS — about 2.7 %, au 5.56 % (Δh -173), alliances 7.6 %
  (Δh 42), sponsorships 5.86 % (Δh 147). 360: sponsorships PASS 4.07 % (Δh -101).
- Residuals 360 (3 counted rounds per page + confirmation; accept-residual recorded on the
  all-pages stage of each gate dir):
  alliances — aligned 9.6 % but offsets 568 > 551, Δh 382; about — 22.19 % unaligned, Δh 111.
  Cause: the live mobile heroes use art-direction assets the authored content does not carry,
  live empty CTA containers keep footprints, and the card-reveal / expanding-image sections are
  captured in scroll-driven states the static render does not reproduce.
  au — aligned 11.37 %, Δh -562: the frozen US footer is served on the AU page (the live AU
  footer is shorter); no AU nav/footer docs exist — foundation request filed
  (stardust/rollout/foundation-requests.md).

## cluster-article-3 — 8 siblings of /us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know (2026-12-19)

- Pages (Dbriefs webcasts): navigating-entity-restructuring, aerospace-defense-midyear-outlook,
  modernizing-internal-controls, the-intelligent-close, roots-of-energy-resilience,
  indirect-tax-legislative-updates, building-a-mission-ready-personnel-security-workforce,
  quarterly-accounting-roundup-q3-2026. Encoder: cluster-article-1's gen-content.cjs, copied to
  stardust/.work/rollout/cluster-article-3/ with one added rule. Decode tiers unchanged.
- Variance probe skipped (optional; article-1 measured template constancy).
- Block change (additive, CSS only): ev-related `no-card` — the live theme2-11 band whose
  `dcom-theme1-1` card sits in a `cmp-layout-container--hide` and carries no title shows only
  the band gap + title slot; the empty card added 264px (modernizing 1440 Δh -263, FAIL →
  0.22 % Δh 1 PASS). private-companies-tax-update-pillar-two (another cluster) has the same
  composition. Contract look declared in design/components/ev-related.json.
- Gate (preview origin): 8/8 PASS both widths. Residuals (row PASS): roots-of-energy Δh 25 at
  1440 and 360, building-a-mission-ready Δh 23 at 360 (small DA-transport blank-line drops, as
  article-1's strategic-divestitures).

## cluster-article-4 — 8 siblings of /us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know (2026-12-19)

- Pages: Dbriefs the-club, bridging-market-rails, frontline-workforce, 2026-nascio, audit-controls,
  private-companies-tax-update-pillar-two-2026, agentic-ai-gbs, talent-acquisition. Encoder:
  stardust/.work/rollout/cluster-article-4/gen-content.cjs (article-1's + article-3 `no-card` +
  `three-up`); `rendered 8, unchanged 0, refused 0, passthrough 0`, fidelityTier sibling.
- Block change (additive, archetype render unchanged): ev-resources `three-up` — live
  `data-desktop-slides="3"` lays three 289px profile cards per view above 1200px (measured:
  2-up 442px at ≤1200, 3-up from 1240). Only pillar-two among article captures carries it. Without
  it the third profile was clipped (content HIDDEN 2). Contract look in ev-resources.json.
- pillar-two also takes article-3's `ev-related no-card` (Δh -268 → 25 at 1440).
- DA media: names with a literal `%20` (`MnAR%205.7-*.webp`, `Digital%20revolution-*.webp`) are
  stored but the pipeline serves `about:error` (double-encoded `%2520` URL); re-uploaded as
  `MnAR-5.7-*` / `Digital-revolution-*` and the content repointed (the-club, bridging-market-rails).
- Gate (preview origin): 8/8 PASS both widths (1440 one fix round for pillar-two, 360 none).
  Worst aligned: 1440 bridging-market-rails 0.99 % (Δh 25), 360 bridging-market-rails 0.94 %
  (Δh 23). Residuals (row PASS): Δh 23–28 on five pages (DA blank-line drops, as article-1).

## C-final — foundation queue applied once (2026-12-19)

- freeze check at start: `foundation unchanged (33 files)`; after applying:
  `frozen 33 files → stardust/rollout/foundation-freeze.json`.
- (archetype-listing) /nav: the 2 Services hrefs were already `/us/en/services?icid=top_services`
  in content/nav.html (localized locally, never re-deployed); /nav re-PUT + published, served
  copy verified on .page and .live. The other 7 newly localizable nav hrefs left as-is (scope).
- (archetype-article) styles/styles.css: `html { overflow-x: hidden }`, `body { overflow-x: clip }`
  (live root clipping). The scoped `html:has(.ev-resources)` / `body:has(.ev-resources)` override
  in blocks/ev-resources/ev-resources.css removed (redundant); its `::after` rule kept.
- (archetype-insights) /insights-nav: Research centers href → `/us/en/insights/research-centers
  ?icid=disubnav_research-centers`.
- (cluster-insights) new chrome doc /insights-footer-global (verbatim from the global-en-insights
  capture footer: about text, DELOITTE INSIGHTS + TOPICS columns, Deloitte column, global legal
  links; the source shows no social row and no My Deloitte banner, so none authored). Wired by
  page metadata `footer: /insights-footer-global` on /global/en/insights (footer-insights.js
  renders it unchanged). Robots noindex.
- (cluster-landing) new chrome docs /nav-au + /footer-au from the au-en capture (devices nav tree,
  first curated promo per top item → DA media media/au-chrome/ (4 images), AU-EN label, AU search
  path, Let's Connect, no My Deloitte link → no account icon; footer: Let's connect + 4 primary,
  2 heading-less link columns, Follow us + 3 social, AU legal band). The selector list is
  client-loaded (empty in the capture): the shared location list of /nav reused, current =
  Australia. Three AU top/level titles carry no href on live → authored `#`. footer.js gained
  heading-less link columns (a lists-only section between top and legal). Wired by page metadata
  `nav: /nav-au`, `footer: /footer-au` on /au/en. Both Robots noindex.
- Deploy: 7 documents (/nav, /insights-nav, /nav-au, /footer-au, /insights-footer-global, /au/en,
  /global/en/insights) PUT → preview → live, 7 ok (ledger stardust/deploy/ledger-final.json).
- Re-gate (preview origin), 9/9 PASS at both widths. au-en-html 1440 Δh -173 → -35 (FAIL → PASS),
  360 Δh -562 → -43 (FAIL → PASS); global-en-insights-html 360 Δh -214 → 3 (FAIL → PASS).
  Pre-existing residuals logged, not iterated: us-en-offices-html Δh 541 (1440) / 912 (360)
  (row PASS; its 1440 origin re-freeze timed out, previous frozen reference used);
  global-en-insights-html aligned 5.6 % / 7.03 %.

## Redirects sheet (D-site, 2026-12-19)

- `/redirects.json` published from `stardust/redirects.tsv`: 67 rows — `/` and `/index.html` → `/us/en` (the source root 301s to `/us/en.html`), and each delivered page's source `.html` URL → its extensionless EDS path. Live: `/` 301 → `/us/en` 200.
- Not added: the 4 source URLs that 301 to pages outside this run's plan (experienced-hires, stride-cpa, talent-networks, depot-maintenance); their targets were never delivered.
