---
id: ev-sticky
version: 0.1.0
lifecycle: interim
---

# Ev sticky

## 1. Requirements

## 2. Rules and reasons

event-detail sticky bar: title + date, share bar and the event CTA.
Parked above the viewport; slides in on scroll-down once past its offset top (250px on
mobile) and out on any scroll-up (live sticky-bar.js). Also hosts the page's back-to-top.
Authored: paragraphs — the first non-link paragraph is the title, the rest the date line;
a paragraph holding a link is the CTA. Any cell may be omitted.
@ew-exempt "Print" / "Share" share-bar labels, social link labels — generated chrome
Contract: design/components/ev-sticky.json
