---
id: ins-columns
version: 0.1.0
lifecycle: interim
---

# Ins columns

## 1. Requirements

## 2. Rules and reasons

Deloitte Insights column sets: an optional heading row, then rows of columns
whose content stacks as items (insights template, global homepage).
Contract: design/components/ins-columns.json

Authoring: a first row holding only headings = the block head (title, subtitle). Every other
row is a set of columns; each cell is read in order, by content:
  - an image starts an item (it takes the heading and text that follow);
  - a heading starts an item (unless the current item holds only an image);
  - a list (ul / ol) is an item of its own (a list item's text after a line break is its
    description);
  - paragraphs join the current item (or start a text item); a wholly bold paragraph is the
    item's content-type label ("Article • 4-min read").
Variants: rail (side column of grouped lists; one row per group, the cell's leading heading
is the group title), spotlight, videos, top10, collections, promos.
