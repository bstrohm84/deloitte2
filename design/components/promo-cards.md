---
id: promo-cards
version: 0.1.0
lifecycle: interim
---

# Promo cards

## 1. Requirements

## 2. Rules and reasons

curated article cards (title, description, type/read-time meta, image).
Contract: design/components/promo-cards.json
Schema: stardust/eds-schema/us-en.json (band, repeat group LI.promo-card). Reconstructive.

Authoring: optional head row (a heading alone) = the band title; then one row per card:
optional brand picture, heading holding the card link, description, type line, optional
read-time line; then optional tag icon picture + tag label, and the card picture (last).
The whole card is the link (EW6: the inner anchor is unwrapped after reading its href).
