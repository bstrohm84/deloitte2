---
id: svc-list
version: 0.1.0
lifecycle: interim
---

# Svc list

## 1. Requirements

## 2. Rules and reasons

listing of service cards under a centred title and intro, on a grey band.
Each card is one link (card-as-link): title, description, "Find out more" affordance.
Contract: design/components/svc-list.json

Authoring rows: a head row (heading + intro paragraphs), then one row per card:
  cell 1: heading, description paragraph(s), a paragraph holding the card link
  cell 2 (optional): variant word.

@ew-exempt metadata — the variant cell (cell 2) is never displayed
