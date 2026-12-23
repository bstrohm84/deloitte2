# Dynamic features plan — Deloitte US (draft, hands-off)

Source: stardust/dynamic-features.md (17 curated rows from 66 draft rows). Static first: every page ships as working static content before any phase wires behaviour.

| phase | deliverables | rows | verification | owner decision | effort |
|---|---|---|---|---|---|
| P1 chrome | header mega-menu, locale drawer (links out), Insights header menus, footer | 2, 3 | chrome-compare against the header contract | A2 locale scope | M |
| P2 client widgets | accordion, tabs, sliders, in-page nav, progress bar, scroll-to-top, reduce-motion | 8 | dynamics-check interaction replay | none | M |
| P3 index + search | helix-query.yaml (webcast metadata + site index), search widget + results page, Dbriefs listing | 1, 17 | search-query parity (count + titles) | A1 | M |
| P4 media + embeds | YouTube passthrough, hero video poster (stream pending), consent note on embeds | 5, 6, 16 | media presence check | A3 stream source | S |
| P5 forms | Eloqua form UI, submission blocked ("no backend connected") | 7 | form renders; submit shows notice | A4 Eloqua id | S |
| P6 martech (only on request) | scripts/martech.js scaffold, disabled | 12, 13, 14 | none until enabled | A5 tags + CMP | S |
| snapshots | office locator, experience modal, AEM globals, i18n dict | 4, 9, 10, 11 | static content present | revisit at rollout | — |
