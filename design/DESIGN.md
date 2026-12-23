---
name: "Deloitte US"
colors:
  c-black: "#000000"
  c-white: "#ffffff"
  c-grey-1: "#d0d0ce"
  c-grey-2: "#53565a"
  c-grey-3: "#75787b"
  c-grey-bg: "#f5f6f6"
  c-line: "#ededed"
  c-blue: "#1076a8"
  c-blue-hover: "#0d5e86"
  c-link: "#007cb0"
  c-green: "#26890d"
  c-teal: "#0d8390"
  c-green-bright: "#009a44"
  c-accent: "#86bc25"
  c-mega-bg: "#121212"
  c-mega-tabs: "#292b2c"
  text: "#000000"
  background: "#ffffff"
  primary: "#e7e9e8"
  on-primary: "#000000"
  link: "#0076a8"
typography:
  display:
    fontFamily: "\"Open Sans\", open-sans-fallback, aptos, helvetica, \"Liberation Sans\", arimo, sans-serif"
    fontSize: "40px"
    fontWeight: 300
  headline:
    fontFamily: "\"Open Sans\", open-sans-fallback, aptos, helvetica, \"Liberation Sans\", arimo, sans-serif"
    fontSize: "24px"
    fontWeight: 300
  title:
    fontFamily: "\"Open Sans\", open-sans-fallback, aptos, helvetica, \"Liberation Sans\", arimo, sans-serif"
    fontSize: "16px"
    fontWeight: 700
  subtitle:
    fontFamily: "\"Open Sans\", open-sans-fallback, aptos, helvetica, \"Liberation Sans\", arimo, sans-serif"
    fontSize: "14px"
    fontWeight: 400
  body:
    fontFamily: "\"Open Sans\", open-sans-fallback, aptos, helvetica, \"Liberation Sans\", arimo, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "\"Open Sans\", open-sans-fallback, aptos, helvetica, \"Liberation Sans\", arimo, sans-serif"
    fontSize: "16px"
    fontWeight: 400
rounded:
  s: "8px"
  m: "10px"
  l: "16px"
  xl: "100px"
spacing:
  "2xs": "8px"
  xs: "14px"
  s: "16px"
  m: "32px"
  l: "40px"
  xl: "48px"
  "2xl": "50.4px"
  "3xl": "56px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.l}"
    padding: "24px"
---

<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-12-18T21:12:48Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/ (69 records)
  synthesizedInputs: []
  stardustVersion: 1.1.1
-->

# Deloitte US

Descriptive current-state design context for www.deloitte.com (US English), captured live from 69 pages on 2026-12-18. This describes what the site is, not what it should be.

## Overview

A restrained, corporate editorial system: black-and-white surfaces, large light-weight Open Sans headlines (300 weight at 40px), and a single brand accent, Deloitte green (#86bc25), used sparingly for rules, hover states and the logo dot. The home page leads with a full-bleed autoplay video hero (McLaren campaign) under a dark scrim. Interior pages use photo heroes, card grids of promos, and a black mega-footer ("Let's connect"). There are two templates. The corporate template (cmp-header, Open Sans) covers home, hubs, careers, legal and the Dbriefs webcasts. The Deloitte Insights template (cmp-di-header, Adelle Sans / Sabon LT Pro) covers /insights pages. Voice is professional-formal and third-person, with thought-leadership titles that often take a colon subtitle.

## Colors

- **Background #ffffff** and **text #000000**: the base pair on almost every surface. The footer and the header bar invert it (black ground, white text).
- **Primary #0076a8**: link blue and the blue pill button (#1076a8, "View On-demand", "Request a demo"). Blue fill bars are painted as a flat linear-gradient (rgb(0,124,176)).
- **Accent #86bc25**: Deloitte green on borders, accent rules, office-map markers and link hover (white to green in the header nav).
- **Surface #e7e9e8**: light grey bands (legal title band, ethics accordion).
- **Border #d0d0ce** and **text-secondary #53565a**: muted nav and meta text, and hairlines.
- **#1f1f1f**: heading colour in the Insights template.
- Social-share brand colours (#3b5998, #00a3e0, #cc2127) appear on share buttons only.

## Typography

- Corporate template: **Open Sans** for everything. Headlines are light (300) at 40px (h1–h3), 24px/300 for h4, 25px/600 for h5. Body is 16px/400, with some 20px lead paragraphs. Weights in use: 300, 400, 600, 700, 800.
- Insights template: **Adelle Sans Condensed / Adelle Sans** for headings and **Sabon LT Pro** for some text. These are licensed faces; check the licence before redeploying them.
- The scale is ad-hoc (40 → 25 → 24 → 16, ratios 1.6 / 1.04 / 1.5), not modular.
- Icons come from the icon font **Dcom-EDE** (icon-chevron-down, icon-chevron-right, icon-navicon, …, 40 glyphs in use).

## Layout

- The page is the AEM responsive grid (aem-GridColumn, 12 columns). Content blocks stack full width, with content-width containers inside. The container max-width was not measured in this pass.
- The spacing rhythm is mostly 16px. Common values: 8, 14, 24, 32, 40, 48 and 56px. Section padding is around 48px and grid gaps 24px.
- Detail pages (careers, webcasts) carry a sticky in-page navigation bar under the hero.
- Several pages overflow horizontally at 1440px because of an off-canvas "Select your location" drawer. Two pages (issues/generative-ai, offices) also overflow in layout.

## Elevation & Depth

The system is flat. The one recurring shadow is a soft card shadow, rgba(0,0,0,0.16) 0 3px 6px (56 uses: promo cards, menus). Depth otherwise comes from photography with dark gradient scrims (linear-gradient 90deg rgba(0,0,0,.8) → 0).

## Shapes

- The dominant shape is square-cornered: cards and bands have 0 radius.
- The radius area mode is 8px (header controls). Circles at 100% are used for icon buttons, avatars and social icons. Pills are used for buttons (87.5px and 100px) and chips. 16px appears on a few cards.

## Components

- **Site header**: a black bar with the Deloitte wordmark. Mega-menu items are "Who we are", "What we do", "Our Thinking" and "Careers", each with a featured-article promo, plus search and a locale switcher.
- **Insights header**: a separate DI header with a "For you" menu.
- **Site footer**: black, with the heading "Let's connect", four link columns and social icons.
- **Breadcrumb + language selector** row under the hero on interior pages.
- **Content modules** (34 candidates in stardust/migration.json): title-v2, text-v2, cta (hero/bg-image variants), promo cards in promocontainerv2, button, image, video, in-page-navigation, link-list, accordionv3, socialshare, co-branding, event-details-header-banner, article-info, authors, feedbackbanner, dual-animation-slider, mosaic-grid, tabs-v2 and others.

## Do's and Don'ts

- Do keep headlines large and light, with tight black-on-white contrast. Use green as an accent, never as a fill colour for large areas.
- Do keep the square-cornered cards and the flat surfaces. Use pills for buttons only.
- Do keep the video/photo hero with its dark scrim on landing pages. The home hero video is the signature medium.
- Don't merge the Insights template into the corporate one. They differ in header, typefaces and heading colour.
- Don't treat the footer heading set as a mid-page cross-promo. It is the global footer.
