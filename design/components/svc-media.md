---
id: svc-media
version: 0.1.0
lifecycle: interim
---

# Media rows

## 1. Requirements

## 2. Rules and reasons

image + text rows: the blue magazine call to action (panel, live cta-v4
image-left) and the image list under a centred head (live list-image-v2).
Contract: design/components/svc-media.json

Authoring rows, classified by content (cells may be omitted):
  - a row without a picture = the head: heading(s) then intro paragraphs (centred)
  - a row with a picture = an item: the picture cell, then a cell with the heading, the
    text paragraphs and link paragraph(s) (the last link paragraph(s) become buttons in
    the panel variant). In the list layout a linked heading also links the picture.
Variants: panel (blue rounded panel, large image left, outlined button).
