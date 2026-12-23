# Article (Dbriefs / event detail) siblings — encoder notes for article-2..4

Encoder (reusable, no edits needed per page):
- `stardust/.work/rollout/cluster-article-1/gen-content.cjs <slug>… --media-manifest <dir>/media-manifest.json`
  writes `content/<path>.html` from the hydrated capture; prints the variants it applied and one
  manifest per DA media scope (`-dbriefs-webcasts.json`, `-events.json`, `-people.json`; entries
  already in the media ledger are skipped). Set `UNIT=<unit>` so media lands in your work dir.
  Upload each with `da-media-upload.mjs --scope <scope> --manifest <file>`.
- `gen-src.cjs <slug>…` (UNIT env) → Path A′ src for `migrate.mjs render`
  (`--canon-css stardust/migrated/assets/shared/canon.css`).
- `chain.sh` (UNIT env, reads `$W/pages.txt`): localize on a mirror, `--check`, delivery-lint,
  media-reconcile, davids-model-lint, sanitise. `count.cjs <slug>…` = content-count evidence.

Variants added (additive; the archetype's render is unchanged):

| Variant | Block | Triggered by (source composition) | Content the encoder writes |
|---|---|---|---|
| `teal` | ev-banner | banner has `dcom-theme3-8` (events pages) | `ev-banner teal` |
| `aside` | ev-body | copy container holds a `cta-v3` card beside the text (two columns) | 3rd row = card: heading + `<p><strong><a>` CTA |
| speaker text | ev-resources | non-empty `text-v2` in the link-list region ("Host:/Panelists:" h4 + p) | a row with headings + paragraphs, no picture; empty ruled list kept |
| profile slider (`ev-resources-has-people`) | ev-resources | `.cmp-profile-promo` cards in the region ("Get in touch") | heading-only row (title) + one row per person: photo cell, `h4>a` name + location p + bio p |
| `flush` | ev-resources | link-list region has no empty `accordionv3` (and no speaker text) — drops the 64/40px accordion spacer | `ev-resources flush` |
| `banded` | ev-resources | an empty `dcom-theme2-13` container right before the region (14 of the 32 pages) — grey band 160/80px + 64/40px gap | `ev-resources banded` |
| `ev-related-titled` | ev-related | related band carries a title ("Our thinking") with the card hidden | one row with the `h3` only |
| `no-card` (cluster-article-3) | ev-related | theme2-11 band whose `dcom-theme1-1` card sits in a `cmp-layout-container--hide` and no title (modernizing-internal-controls, private-companies-tax-update-pillar-two) — else the empty card adds 264px | `ev-related no-card`; rule in stardust/.work/rollout/cluster-article-3/gen-content.cjs (CSS-only variant) |
| `three-up` (cluster-article-4) | ev-resources | profile slider `swiper-wrapper[data-desktop-slides="3"]` — 3 cards of 289px per view above 1200px (private-companies-tax-update-pillar-two) | `ev-resources … three-up`; rule in stardust/.work/rollout/cluster-article-4/gen-content.cjs |
| smart-crop hero | ev-hero (no CSS) | hero srcset has `:1920-x-880`-style renditions, no `:Desktop/:Tablet/:Mobile` | the renditions the browser picks at 1920 / 768 / 360 |
| no learn title | ev-learn (no CSS) | link list without "Learn more about" | `ev-learn` with the list only |
| no learn list | — | page has no learn list (events page) | block omitted |

Order: `state.mjs advance --to directed` → `migrate.mjs render` (branch A′, sibling tier) → gate rows
→ `advance --to migrated`. Re-rendering after `migrated` flips the sidecar to branch A / archetype tier.

Encoding rules learned:
- Body copy keeps `<b>`/`<i>` as authored (DA delivers them as strong/em); mapping to `<strong>`
  trips delivery-lint P1 one-cta-per-p on "Presenters:" paragraphs with several bold name links.
- Profile pages in article-2..4: retail-cpg (3), aerospace-defense (2, no learn title),
  modernizing-internal-controls (2), nascio (1 — the slider nav hides itself with one page),
  audit-controls (2), private-companies-tax (3).
- DA also drops a list item's trailing `<br><br>` and nbsp-only paragraphs (live blank lines): a
  page with them keeps a small Δh (strategic-divestitures 49px, row PASS).
- DA drops a `<br>` at the edge of an inline element (`…Inc.<br>&nbsp;…</b>`); the encoder moves
  edge breaks (with their trailing nbsp indent) outside the `<b>`/`<a>` — keep that rule.
- navigating-entity-restructuring has no "Past Event" badge: the badge row is simply not written.
- DA media named with a literal `%20` (encoder keeps the Scene7 asset name, e.g. `MnAR%205.7-Desktop.webp`)
  delivers `about:error` (deploy verify-fail): re-upload under a `-` name and repoint the content
  (cluster-article-4: the-club, bridging-market-rails).
