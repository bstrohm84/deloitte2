---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-18T22:11:57Z
  againstInput: https://www.deloitte.com/us/en.html
  readArtifacts:
    - stardust/current/design/
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.deloitte.com/us/en.html,
promoted verbatim (no direct invocation, no creative decisions).

Hands-off mode activated 2026-12-18 (replica, --hands-off).

Promoted: stardust/current/design/ → design/ (at 2026-12-18T22:11:57Z) — full-prep branch at RECONCILE; DESIGN.md,
PRODUCT.md, context.json and components/ verbatim; design/tokens/ kept from the code (the first page's
Phase-3 lift, stardust/prototypes/shared/canon.css), front matter regenerated (preserve-direction § 1 refresh rule).

Roster: the 70 owner-named pages of stardust/.labs/site-plan.json (no crawl beyond the list, no volume cap);
65 in stardust/state.json — 1 source 404 (finance-dealmakers-divestitures-and-carve-outs-getting-to-success),
4 plan URLs that 301 to pages outside the plan (their targets are not migrated; the plan URLs become redirects).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(1 entry — R-01, the Dcom-EDE icon-font licensing alert, deferred; no design change — otherwise a pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Breakpoints: source breakpoints kept (767/1023 px as lifted); no target breakpoints.

## Decision — links to pages outside the plan (E2 link audit, 2026-12-19)

The page scope is fixed at the 70 pages of the site plan (65 delivered). Every internal source link whose target is a delivered page is root-relative (26 localized in E2, 10 documents redeployed live). The remaining source-host links point at pages outside the declared scope: this is **scope extension**, so they stay absolute to www.deloitte.com (no 404 on the new origin). The list with link counts is `stardust/rollout/e2-kept-absolute.tsv`. No captured page is repointed.
