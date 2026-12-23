---
id: svc-feed
version: 0.1.0
lifecycle: interim
---

# Listing feed

## 1. Requirements

## 2. Rules and reasons

listing feed snapshot (live df-filter-page: events / blog-post feeds): an optional
title, the filter tab bar, then a grey band of cards and an optional "Show more" control.
The live feed is client-rendered; its settled cards are authored here (dynamic-features
"Hub card grids": authored, not index-fed). Contract: design/components/svc-feed.json

Authoring rows, classified by content (any may be omitted, order kept):
  - a row holding only a heading = the feed title (above the tab bar)
  - a row holding only a list without a heading = the tab bar; one item per tab, the count
    in bold ("All <strong>2</strong>"); an item without a count is the "More filters" control
  - a row with a heading and a picture = a card. Event card: the picture cell may carry the
    date badge paragraphs (day, then month); the text cell holds the linked heading, a bold
    type paragraph ("Virtual: Webinar"), a list of date parts, the description and one link
    paragraph per action. Story card (no date badge, no date list): linked heading,
    description, bold type paragraph, read-time paragraph — the whole card is the link.
  - a row holding only a paragraph after the cards = the "Show more" control
The block reads `svc-feed-events` when any card is an event, else `svc-feed-stories`.
