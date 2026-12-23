<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-12-18T21:13:05Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/pages/ (69 records)
  synthesizedInputs: []
  stardustVersion: 1.1.1
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred. Basis: the site's navigation and page copy.

- Executives and decision-makers at enterprises and the public sector, looking for audit, tax, consulting and advisory services.
- Finance, tax and accounting professionals who attend Dbriefs webcasts and need CPE / HRCI credit information.
- Job seekers: experienced professionals, students and interns, executives and contractors (Careers section).
- Journalists, partners and alliance ecosystems (About, Alliances, Newsroom).

## Product Purpose

_provenance: inferred. Basis: the og:description and the hub pages.

The site is the US member-firm site of Deloitte. It presents services, industries and thought leadership ("Our thinking", Deloitte Insights). It runs the event and webcast programme (Dbriefs) and recruits talent. The og:description reads: "Discover industry insights and audit, tax, and consulting services that drive impact from Deloitte's global network of member firms."

## Positioning

_provenance: inferred. Basis: the captured headings.

Positioning rests on the scale of the network and on thought leadership: "Together makes progress" (site title), research centers, Deloitte Insights, and client "Stories of Impact".

## Capabilities and Constraints

- AEM-built: AEM core components on a responsive grid, plus experience fragments for the header and footer.
- Two templates: the corporate site (Open Sans) and Deloitte Insights (Adelle Sans / Sabon LT Pro, separate header).
- Dynamic surface: search, the locale selector, consent-gated video embeds (OneTrust), and webcast listings ("Upcoming Dbriefs"). Details are in stardust/current/_dynamics.json and stardust/dynamic-features.md.
- Some captured pages are past-event webcasts, which are time-bound content.

## Brand Commitments

- Name: Deloitte. The wordmark has a green dot (stardust/current/assets/logo.svg).
- Register: **brand**. These are marketing and thought-leadership surfaces with no authentication.
- Personality: professional-formal, confident and restrained. Light large headlines, black/white contrast and a sparing green accent.
- Observed anti-references: no playful illustration, no rounded "app" cards, no saturated colour fields beyond the green accent and the blue buttons.

## Evidence on Hand

- 69 live page captures: stardust/current/pages/<slug>.json plus a rendered DOM .html for each.
- Full-page screenshots: stardust/current/assets/screenshots/.
- Computed-style census: stardust/current/_computed-styles.json.
- Brand surface: stardust/current/_brand-extraction.json.
- Logo SVG: stardust/current/assets/logo.svg. The favicon was not captured.
- Absent: font files, testimonials and press assets. Do not fabricate them.

## Product Principles

_provenance: inferred. Basis: the page structure.

1. Insight first: thought leadership sits next to services on every hub.
2. Credibility through specifics: named presenters, dates, CPE credit details, client stories.
3. One brand, two editorial voices: corporate and Insights.

## Accessibility & Inclusion

The site publishes an accessibility statement (/us/en/legal/accessibility-statement.html), and a reduce-motion toggle is present on some pages. Its target standard is not captured here.
