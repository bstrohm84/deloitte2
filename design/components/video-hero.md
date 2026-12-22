---
id: video-hero
version: 0.1.0
lifecycle: interim
---

# Video hero

## 1. Requirements

## 2. Rules and reasons

full-viewport looping video behind a centred statement and three CTAs.
Contract: design/components/video-hero.json
Schema: stardust/eds-schema/us-en.json (section video-hero). Template-slotted.

Authoring rows: 1. link to the mp4 (root-relative /media/… path), 2. h2, lede, CTAs
(<em> links = outlined buttons). Delivered: autoplay muted loop (captureState promise).
@ew-exempt <p> video source link (row 1) — configuration, rendered as the <video> source
