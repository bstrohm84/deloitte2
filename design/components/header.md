---
id: header
version: 0.1.0
lifecycle: interim
---

# Header

## 1. Requirements

## 2. Rules and reasons

the deloitte.com chrome: black bar, click mega menus with tabbed panels,
search overlay, site selector dialog and the mobile drawer.
Contract: design/components/header.json

Content: the /nav document (path overridable by `nav` page metadata). Sections are
classified by content, not by index: brand (logo link), nav (nested list: top item >
tab > link > sub-link), tools (search link + placeholder, connect link, My Deloitte link
+ profile list), selector (current label, title, info, current list, location list) and
features (h3 naming a top item, picture, link, type line). Pages with `Template:
insights` render the Deloitte Insights chrome from ./header-insights.js instead.
