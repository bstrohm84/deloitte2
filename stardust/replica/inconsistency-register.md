# Inconsistency register — www.deloitte.com replica

Everything not listed here is frozen; any design delta found by the gate is a defect, not an improvement.

## R-01 — Proprietary icon font (Dcom-EDE) needs a licensing confirmation

- **Evidence:** the live page renders every UI glyph (nav chevrons, search, globe, contact, profile,
  slider arrows, link arrows, external-link marks, social icons) from the `Dcom-EDE` face,
  `https://www.deloitte.com/etc.clientlibs/modern/clientlibs/clientlib-site/resources/fonts/fonticons/Dcom-EDE-July2025.woff`
  (captured: stardust/first-page/current/assets/fonts/Dcom-EDE-July2025.woff; harvest manifest
  stardust/first-page/current/assets/harvest-manifest.json). Text faces are Open Sans 300/400/600 (SIL OFL — no alert).
- **Finding:** a proprietary brand face is self-hosted as captured (recreation-procedure § Fonts policy);
  its licence for the new host is not evidenced in the capture — a licensing alert, not a look change.
- **Minimal change:** none to the design. Ship the captured file as-is; deploy raises its licensing
  alert (fonts/LICENSING.md + the hand-off line); the owner confirms or supplies the licensed file.
- **Status:** deferred
- **Where:** all page types (header, footer, slider controls, text links)
- **Extended (2026-12-19, insights archetype):** Deloitte Insights pages also render proprietary text faces
  Adelle Sans, Adelle Sans Condensed, Sabon LT Pro and a newer Dcom-EDE file; self-hosted as captured under
  stardust/prototypes/assets/us-en-insights-research-centers-html/ — same licensing alert, no look change.
