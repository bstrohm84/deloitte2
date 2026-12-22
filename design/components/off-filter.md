---
id: off-filter
version: 0.1.0
lifecycle: interim
---

# Off filter

## 1. Requirements

## 2. Rules and reasons

office locator region filter bar: tabs at >= 1024 px, a dropdown button below.
Clicking a tab shows only the off-country blocks carrying that region variant ("All" shows
every country). The bar sticks under the fixed header while the countries scroll (live
filter-v2 `.sticky`). Also mounts the page's back-to-top button before the footer.
Contract: design/components/off-filter.json

Authoring: one row, one cell holding a list — one item per tab label. The first item is
the "show all" tab; every other label filters on its lower-cased letters
("North America" -> off-country (northamerica)).

@ew-exempt derived — the dropdown button label is a presentational copy of the active tab
