---
id: ev-banner
version: 0.1.0
lifecycle: interim
---

# Ev banner

## 1. Requirements

## 2. Rules and reasons

event-detail header banner: status badge, event type, date block, title, CTA.
Authored rows, classified by content (any may be omitted, extra rows are kept):
 - a row with the h1 → title; its link paragraphs → CTA
 - a row with another heading (h2–h6) → date block (heading + its paragraphs)
 - rows of plain paragraphs → with two or more such rows the first is the badge
   ("Past Event") and the next the type; a lone plain row is the type when it holds
   several paragraphs (kind, then sub-lines), else the badge
 - link paragraphs outside the date block → CTA
Contract: design/components/ev-banner.json
