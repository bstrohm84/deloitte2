---
id: static-sticky
version: 0.1.0
lifecycle: interim
---

# Static sticky

## 1. Requirements

## 2. Rules and reasons

perspective sticky page bar: small title (type + title), share bar (Print on
desktop, social links on mobile) and the page progress bar. Parked above the viewport; slides
in on scroll-down once past its offset top (250px on mobile) and out on any scroll-up (live
sticky-bar.js). Also hosts the page's back-to-top button and drives the progress bar.
Authored: paragraphs — with two or more, the first is the type label ("Perspective:") and the
rest the title; a single paragraph is the title. Any cell may be omitted.
@ew-exempt "Print" / "Share" share-bar labels, social link labels — generated chrome
Contract: design/components/static-sticky.json
