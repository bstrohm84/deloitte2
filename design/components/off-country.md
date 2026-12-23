---
id: off-country
version: 0.1.0
lifecycle: interim
---

# Off country

## 1. Requirements

## 2. Rules and reasons

one country of the office locator: title + location count, language / about /
contact links, social links, lead line, then groups of office cards (3 / 2 / 1 per row).
The region variant (africa, asia, europe, northamerica, oceania, southamerica, …) is what the
off-filter tabs filter on.
Contract: design/components/off-country.json

Authoring rows (classified by content; cells may be omitted):
  - title row: h3 "Country" with the count in <em> ("| 3 Locations")
  - links row: cell 1 a list (languages joined by "|", "About …", "Contact …"),
               cell 2 a list of social links (link text = accessible name, shown as icon)
  - lead row: a paragraph alone ("Offices in …")
  - group rows (one per office group): optional h3 city subtitle, then per office:
    h5 (office link), address paragraph(s), "Phone:" paragraph (tel: link),
    a paragraph of links ("View map", "Office details")
