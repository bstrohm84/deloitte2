---
id: off-hero
version: 0.1.0
lifecycle: interim
---

# Off hero

## 1. Requirements

## 2. Rules and reasons

office locator top band: background image, intro (h1 + text), region numbers,
and the "Primary offices of Deloitte Global" box (shown under 768 px only, as live).
Contract: design/components/off-hero.json

Authoring rows (classified by content, any order, cells may be omitted):
  - image row: 1–3 pictures = all widths | desktop + mobile | desktop + tablet + mobile
  - intro row: h1 + paragraph(s)
  - stat rows: two cells, number | label (one row per stat)
  - promo row: a heading (h2–h6) alone — the primary offices title

The primary offices slides hydrate empty on live (two address/phone slots): they are
generated as empty presentational containers.
