# Site guide — www.deloitte.com → main--9ca42fe4--aemcoder.aem.live

> Generated 2026-12-19 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-18 to 2026-12-19. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 65 pages in `content/` (65 verified), plus 7 other documents (/footer-au, /footer, /insights-footer-global, /insights-footer, /insights-nav, /nav-au, /nav).
- **Not migrated as pages:** 4 URLs that redirected on the source (now redirect rows). Listed in `stardust/state.json` → `site.redirects`, `site.sourceMissing`, `site.appRoutes`.
- **Blocks:** 66 in `blocks/`. **Redirects:** 67 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `ev-banner` block, and what do I re-check if I change it?"
- "Build a new `article` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.deloitte.com, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/au/en` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

- Turn on consent and tags: every part of stardust/martech-contract.json is carried over disabled (OneTrust, Launch/GTM, Analytics, pixels); enable the parts to keep and the OneTrust domain script for the new host (stardust/martech-handoff.md).
- Font licensing: Dcom-EDE, Adelle Sans and Sabon LT Pro are self-hosted as captured; confirm the web licences cover the new host.
- Site search: decide whether the header search keeps handing off to www.deloitte.com search results or gets a results page over the migrated pages (dynamic-features row 1, A1).
- Eloqua form: supply the form id, fields and consent text when a page with the form is migrated (row 7, A4).
- Locale scope and sign-in: confirm other country sites and My Deloitte stay external links (rows 2, 15).
- Classify the unknown XHR hosts (api.company-target.com, gigya, jnn-pa.googleapis.com) and supply the hero video stream source if the Scene7 rendition should replace the self-hosted loop (rows 6, 14).
- Header search typeahead: 2 header-contract differences are owner-class (the source typeahead API).
- Structured data: the source carries only per-image ImageObject JSON-LD; add page-type JSON-LD if wanted.
- R-01 — Proprietary icon font (Dcom-EDE) needs a licensing confirmation (deferred; `stardust/replica/inconsistency-register.md`).

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| "Select your location" drawer + US-EN switcher; links to other country sites (/au/en, /in… | interim | Assumption A2: the locale links stay absolute to www.deloitte.com; only us/en (+ au/en, global/en/insights pages in scope) migrate |
| Eloqua-backed form (talent network / subscription) | scaffolded-awaiting-owner | Assumption A4: the UI is rebuilt and submission goes to "no backend connected" until the owner supplies the Eloqua form id, fields and consent text. Not regulated-pii (name/email) |
| OneTrust CMP (cookie banner; gates the video embeds — "Let's make this work" placeholder) | scaffolded-awaiting-owner | Assumption A5: martech is scaffolded off (only on request). Embeds render ungated with a consent note until the owner enables the CMP domain script on the new host |
| Tag stack: Adobe Launch, GTM, Adobe Analytics / ECID, Akamai mPulse, session replay, Dema… | scaffolded-awaiting-owner | Assumption A5 (as above): none run on the new host until the owner lists the properties to keep |
| "My Deloitte" sign-in / account links (my.deloitte.com) | interim | Assumption A6: the links stay as absolute links to my.deloitte.com, with no auth on the new host. Not decided-out: that needs the owner's statement |
| Promo cards in the `target-recommendations-bottom` slot (Adobe Target, curated fallback) | interim (authored snapshot) | Owner: personalization stays with Adobe Target (see martech contract `target`, off); interim = the captured curated cards authored |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary icon font (Dcom-EDE) needs a licensing confirmation — deferred (`stardust/replica/inconsistency-register.md`)
- **Accepted:** MISSING ICON "close modal dialog" (.bodyresponsivegridcontainer) — video.js player chrome (hidden 0×0 text-track settings modal close glyph, U+F115 VideoJS font) — the loop video is rebuilt as a native muted autoplay <video> with no player UI; nothing visible is lost (dynamic-features row 5) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ICON "previous slide" (.bodyresponsivegridcontainer) — Swiper's default arrow <svg> is rendered 0×0 (hidden) on live; the visible arrow is the Dcom-EDE chevron glyph, reproduced on the same button (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ICON "next slide" (.bodyresponsivegridcontainer) — Swiper's default arrow <svg> is rendered 0×0 (hidden) on live; the visible arrow is the Dcom-EDE chevron glyph, reproduced on the same button (`stardust/replica/accepted.json`)
- **Accepted:** MISSING SR-ONLY TEXT "Video Player is loading." (.bodyresponsivegridcontainer) — video.js loading-spinner announcement; the native <video> has no loading spinner to announce (vendor player UI, not page content) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING SR-ONLY TEXT "This is a modal window." (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content (`stardust/replica/accepted.json`)
- **Accepted:** MISSING SR-ONLY TEXT "Beginning of dialog window" (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content (`stardust/replica/accepted.json`)
- **Accepted:** MISSING SR-ONLY TEXT "End of dialog window" (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content (`stardust/replica/accepted.json`)
- **Accepted:** MISSING SR-ONLY TEXT "Close Modal Dialog" (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content; the loop video is a native muted autoplay <video> (dynamic-features row 5) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ARIA-LABEL "Modal Window" (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content; the loop video is a native muted autoplay <video> (dynamic-features row 5) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING ARIA-LABEL "Caption Settings Dialog" (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content; the loop video is a native muted autoplay <video> (dynamic-features row 5) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING TITLE "restore all settings to the default values" (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content; the loop video is a native muted autoplay <video> (dynamic-features row 5) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING TITLE "Done" (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content; the loop video is a native muted autoplay <video> (dynamic-features row 5) (`stardust/replica/accepted.json`)
- **Accepted:** MISSING TITLE "Close Modal Dialog" (.bodyresponsivegridcontainer) — video.js text-track settings modal (never opened: controls disabled on live) — vendor player UI, not page content; the loop video is a native muted autoplay <video> (dynamic-features row 5) (`stardust/replica/accepted.json`)
- **Decision:** Decision — links to pages outside the plan (E2 link audit, 2026-12-19) (`stardust/direction.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| ev-banner | event-detail header banner | 33 | teal |
| ev-body | event-detail body column | 33 | aside |
| ev-hero | event-detail hero image band | 33 | — |
| ev-inpage | event-detail in-page navigation | 33 | — |
| ev-learn | "Learn more about" horizontal link list | 32 | — |
| ev-related | grey related-content band holding one rounded white card and a title slot | 33 | no-card |
| ev-resources | event resources band | 33 | flush, banded, three-up |
| ev-sticky | event-detail sticky bar | 33 | — |
| feature-split | picture beside a heading, text and CTA | 4 | structure†, news†, panel† |
| hero-fixed | full-viewport campaign hero, fixed behind the following sections | 2 | — |
| ins-centers | Deloitte Insights promo sets | 4 | plain, listing†, two-up†, bands-below† |
| ins-columns | Deloitte Insights column sets | 1 | rail, spotlight, videos, top10, collections, promos |
| ins-intro | Deloitte Insights page intro | 5 | global† |
| ins-stories | Deloitte Insights lead stories | 1 | feature, pair, strip |
| landing-cards | linked text cards with a coloured left rule under an optional centred head | 1 | wide† |
| landing-collage | photo collage | 1 | — |
| landing-hero | landing page banner | 2 | gradient† |
| landing-mosaic | square linked tiles | 1 | — |
| landing-people | profile promos | 2 | centered† |
| landing-reveal | purpose band | 1 | — |
| landing-stats | statistics laid over a full-width picture | 1 | — |
| landing-text | a run of landing-page text | 2 | center, intro†, quote†, split, cta, after† |
| off-country | one country of the office locator | 1 | europe*, asia*, africa*, northamerica*, southamerica*, oceania*, australia* |
| off-filter | office locator region filter bar | 1 | — |
| off-hero | office locator top band | 1 | — |
| program-accordion | expandable panels | 2 | numbered† |
| program-breadcrumb | trail of parent pages, laid over the top-left of the hero | 3 | light* |
| program-cards | a grid of cards | 4 | link*, people, boxed, landing†, stack†, two†, related† |
| program-columns | a row of columns | 5 | labelled†, media-right, image-left, locations†, panel†, loose†, poster†, icons†, people† |
| program-cta | call to action with a large image on the left | 2 | banner† |
| program-embed | a third-party player or chart from one authored link, loaded when it nears the viewport | 2 | beside†, chart† |
| program-feedback | "Did you find this useful?" banner | 7 | — |
| program-hero | full-width banner image | 7 | overlay*, dark*, side†, poster† |
| program-in-page-nav | fixed "Jump to" rail on the right | 4 | — |
| program-mosaic | square story tiles | 1 | — |
| program-share | print + share bar of the text column, its sticky copy that slides in once the bar has scrolled out of view, and the back-to-top button | 2 | — |
| program-stats | a row of statistic cards, 3 or 2 per row | 1 | — |
| program-text | a run of the 700 px text column | 6 | commit, faq†, intro, figure*, wide†, full†, bare†, end†, why, fine, quicklinks†, spaced†, note† |
| promo-cards | curated article cards | 4 | spaced† |
| static-accordion | legal-page accordion | 1 | — |
| static-band | the page-end band of perspective pages | 5 | promos† |
| static-fab | floating quick links, fixed right | 5 | — |
| static-feedback | "Did you find this useful?" fragment | 4 | — |
| static-hero | perspective hero image band | 4 | — |
| static-links | perspective link list | 3 | — |
| static-sticky | perspective sticky page bar | 4 | — |
| static-table | perspective data table | 1 | — |
| static-text | perspective rich-text run in the 7/12 content column | 9 | legal*, subtitle*, spaced† |
| static-title | perspective page head in the 7/12 content column | 9 | legal* |
| story-slider | client stories | 4 | dual, flush† |
| svc-breadcrumb | breadcrumb trail laid over the top-left of the following hero | 3 | — |
| svc-carousel | story carousel on a grey band | 1 | — |
| svc-feed | listing feed snapshot | 2 | — |
| svc-help | "How else we can help" | 2 | — |
| svc-hero | listing page hero | 5 | padded* |
| svc-list | listing of service cards under a centred title and intro, on a grey band | 2 | banded, three-up |
| svc-media | image + text rows | 1 | panel |
| svc-split | two-column intro | 1 | — |
| video-hero | full-viewport looping video behind a centred statement and three CTAs | 2 | — |

In `blocks/` but used by no content document: cards, columns, hero, widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| article | — | — |
| insights | — | — |
| landing | — | — |
| listing | — | — |
| program | — | — |
| static | — | — |
| unique | — | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
