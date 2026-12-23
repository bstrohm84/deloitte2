# Learnings — www.deloitte.com replica run (2026-12-19)

### Redirects sheet never seeded when no spec knowledge exists
- failure class: path-safety
- evidence: at D-site, `seed-redirects.mjs` wrote 0 rows (migration 0) because the run had no `stardust/spec/knowledge/`; the live root `/` answered 404 and every source `.html` URL 404'd until rows were written from coverage by hand (67 rows).
- proposed change: `skills/rollout/scripts/seed-redirects.mjs` — derive `migration` rows (source path → delivered path) from `coverage/pages.json` `source.sourceUrl` when no knowledge is present, and add the `/` + `/index.html` rows when the source root redirects.
- status: pending

### Coverage block rows left `pending` after every page verified
- failure class: silent-ledger
- evidence: `coverage/blocks.json` read 31/31 pending at H-report although all 65 pages were verified; the C-deliver chain never called `update-coverage.mjs --block`, and the plan's module ids (di-*, pi-*, pg-*) do not match the delivered EDS block names.
- proposed change: `skills/replica/reference/handoff-contract.md` § 3 row C — the cluster verdict records `--block <id> --status deployed --eds-name <block>` for each module it delivered.
- status: pending

### Click-to-play native video not replayable headless
- failure class: dynamic-gap
- evidence: `video-plays` with `trigger` on a `<video controls preload=none>` (/us/en/about) stayed paused (readyState 0) in headless Chromium; `video.play()` played it (readyState 4, 3.9 s).
- proposed change: `skills/dynamics/scripts/dynamics-check.mjs` video-plays — when the trigger is the `<video controls>` element itself, call `play()` after the click and record it as a programmatic start.
- status: pending

### Autofix drafts truncated titles in a replica run
- failure class: content-rewrite
- evidence: `autofix-aem.mjs --dry-run` proposed h1-derived, truncated titles for 4 pages whose `<title>` equals the source's verbatim; flagged only because the parity compare sees `&` vs `&#x26;`.
- proposed change: `skills/rollout/scripts/optimize.mjs` source-parity — decode entities before comparing titles; `autofix-aem.mjs` — never draft content in a `flow: replica` project.
- status: pending
