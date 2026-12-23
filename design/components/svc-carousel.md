---
id: svc-carousel
version: 0.1.0
lifecycle: interim
---

# Story carousel

## 1. Requirements

## 2. Rules and reasons

story carousel on a grey band (live interactive-container carousel-cta):
head (title + intro), one slide at a time (text left, image right; image on top on narrow
screens), a scrollbar and previous / next controls.
Contract: design/components/svc-carousel.json

Authoring rows, classified by content (cells may be omitted):
  - a row without a picture = the head (heading + intro paragraphs)
  - a row with a picture = a slide: heading, text paragraph(s), action paragraph (a link,
    or bold text when the story has no page), and the picture.
