# cluster-landing — state at session end (2026-12-19 15:11)

- Deployed + published (preview + live) via deploy-batch, ledger stardust/deploy/ledger-cluster-landing.json:
  /au/en, /us/en/about/sponsorships, /us/en/alliances, /us/en/about. Coverage rows: deployed (preview URLs).
- Render: `rendered 4, unchanged 0, refused 0, passthrough 0` (fidelityTier sibling, archetype us-en-html);
  state.json → migrated; content-count + content-fidelity gates and contentDeviations recorded.
- Gate 1440 (preview origin): all 4 PASS — about 2.7 %, au 5.56 % (Δh -173), alliances 7.6 % (Δh 42),
  sponsorships 5.86 % (Δh 147). Rounds: au 2, sponsorships 1, alliances 2, about 3 (+ confirmation run).
- Gate 360: sponsorships PASS 4.07 % (Δh -101). FAIL: alliances 9.6 % but offsets 568 > 551 (Δh 382),
  about 22.19 % unaligned (Δh 111), au 11.37 % (Δh -562 — US footer on the AU page). Rounds: 3 counted
  per page + 1 confirmation; cap reached — these are residuals (mobile hero art-direction, live empty CTA
  footprints, card-reveal / expanding-img scroll states; AU chrome = foundation request filed).
- New blocks: landing-hero, landing-mosaic, landing-text, landing-cards, landing-people, landing-collage,
  landing-stats, landing-reveal (contracts seeded + filled; design-validate --new-blocks exit 0). Additive
  variants on home blocks: hero-fixed subtitle, feature-split CTA row/panel/structure/news, promo-cards
  subtitle head/spaced, story-slider dual/flush — /us/en render unaffected by construction, but its gate
  rows are stale on the block-code key: re-gate us-en-html in the all-pages run.
- Masks added: all-1440 au-en-html 948:900, sponsorships 48:600; all-360 au-en-html 948:900, sponsorships 48:552.
- Done (finish session): 360 residuals accepted (rounds.mjs decide, all-pages stage) for alliances,
  about, au; eds-conversion-log.md entry + 11 design-debt looks written; deploy-batch re-run: 4/4
  already live (ledger); gate-evidence --unit exit 0 (3 failing rows = the recorded 360 residuals);
  foundation-freeze check exit 0. Unit complete.
