/* eslint-disable */
/* global WebImporter */

import evStickyParser from './parsers/ev-sticky.js';
import evBannerParser from './parsers/ev-banner.js';
import evLearnParser from './parsers/ev-learn.js';
import evBodyParser from './parsers/ev-body.js';
import evResourcesParser from './parsers/ev-resources.js';
import evRelatedParser from './parsers/ev-related.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import eventPageTransformer from './transformers/deloitte-event-page.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';

const PAGE_TEMPLATE = {
  "name": "webcast-detail",
  "urls": [
    "https://www.deloitte.com/us/en/dbriefs-webcasts/2026-nascio-deloitte-cybersecurity-study.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/aerospace-defense-midyear-outlook-and-airshow-insights.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/after-the-close-managing-the-hidden-risks-in-divestitures.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/ai-tokenomics-infrastructure-managing-enterprise-ai-economics.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/audit-controls-and-regulatory-evolution.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/beyond-the-numbers-how-an-ai-enabled-fpa-is-transforming-finance.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/bridging-market-rails-interoperability-and-fungibility.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/building-a-mission-ready-personnel-security-workforce.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/enhancing-assurance-coverage-through-integrated-risk-management.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/frontline-workforce-in-the-ai-era-hiring-scheduling-retention.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/indirect-tax-legislative-updates-california-colorado.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/leveraging-tech-and-data-strategy-for-private-markets.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/modernizing-internal-controls-for-private-companies.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-entity-restructuring-and-readiness-and-impacts-to-finance.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-private-credit-structures-federal-state-tax-considerations.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/pillar-two-from-first-filing-future-readiness.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/private-companies-tax-update-pillar-two-2026.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/quarterly-accounting-roundup-q3-2026-update-on-important-developments.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/reinventing-finance-creating-a-modern-multi-entity-reporting-model.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/retail-cpg-collaboration-growth-value-seeking-era.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/roots-of-energy-resilience-building-durable-energy-systems.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/strategic-divestitures-in-2026-what-sellers-must-get-right.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/talent-acquisition-in-the-ai-era-optimize-your-recruiting-strategy.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/taming-the-beast-what-financial-controllers-need-to-know-about-ai.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/the-ai-workforce-unlocking-potential-of-finance-talent-in-the-ai-era.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/the-club-turning-cost-transformation-potential-into-value.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/the-intelligent-close-navigating-ai-solutions-for-close-optimization.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/treasurys-digital-asset-blueprint-winning-framework-to-go-live.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/unleashing-the-potential-humans-x-ai-in-finance.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/what-does-the-rise-in-agentic-ai-mean-for-global-business-services.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/where-mobility-meets-finance-managing-tax-reimbursements.html",
    "https://www.deloitte.com/us/en/events/legals-role-in-the-race-to-embrace-genai.html"
  ],
  "description": "Detail page with a share bar, a body of text and an icon resource list, optionally recognition cards",
  "blocks": [
    {
      "name": "ev-sticky",
      "instances": [
        "div.bodyresponsivegridcontainer div.cmp-sticky-bar.cmp-sticky-bar--events"
      ]
    },
    {
      "name": "ev-banner",
      "instances": [
        "div.bodyresponsivegridcontainer div.event-details-header-banner"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/dbriefs-webcasts/2026-nascio-deloitte-cybersecurity-study.html": [
          "#event-template-page-55c0763662 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/after-the-close-managing-the-hidden-risks-in-divestitures.html": [
          "#event-template-page-016ce528d2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/ai-tokenomics-infrastructure-managing-enterprise-ai-economics.html": [
          "#event-template-page-471769a6a8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/audit-controls-and-regulatory-evolution.html": [
          "#event-template-page-bffad97222 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/beyond-the-numbers-how-an-ai-enabled-fpa-is-transforming-finance.html": [
          "#event-template-page-0d0944ca9e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/bridging-market-rails-interoperability-and-fungibility.html": [
          "#event-template-page-37f60f2878 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/building-a-mission-ready-personnel-security-workforce.html": [
          "#event-template-page-9538ce1294 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/enhancing-assurance-coverage-through-integrated-risk-management.html": [
          "#event-template-page-c51188b61e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/frontline-workforce-in-the-ai-era-hiring-scheduling-retention.html": [
          "#event-template-page-7c8f62d1c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/indirect-tax-legislative-updates-california-colorado.html": [
          "#event-template-page-db43c2d6c1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/modernizing-internal-controls-for-private-companies.html": [
          "#event-template-page-a959f1ed81 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-entity-restructuring-and-readiness-and-impacts-to-finance.html": [
          "#event-template-page-826feb3cc9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-private-credit-structures-federal-state-tax-considerations.html": [
          "#event-template-page-2f3ac64589 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/pillar-two-from-first-filing-future-readiness.html": [
          "#event-template-page-6021ffdd24 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/private-companies-tax-update-pillar-two-2026.html": [
          "#event-template-page-8066d7bfc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/quarterly-accounting-roundup-q3-2026-update-on-important-developments.html": [
          "#event-template-page-ab0aae2876 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/reinventing-finance-creating-a-modern-multi-entity-reporting-model.html": [
          "#event-template-page-3917a84e40 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/retail-cpg-collaboration-growth-value-seeking-era.html": [
          "#event-template-page-97d7cfe7a3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/roots-of-energy-resilience-building-durable-energy-systems.html": [
          "#event-template-page-61c7ee45e5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/strategic-divestitures-in-2026-what-sellers-must-get-right.html": [
          "#event-template-page-6c8bd3d19c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/talent-acquisition-in-the-ai-era-optimize-your-recruiting-strategy.html": [
          "#event-template-page-88b700ddd7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/taming-the-beast-what-financial-controllers-need-to-know-about-ai.html": [
          "#event-template-page-8d39c505b3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know.html": [
          "#event-template-page-e324b402af > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/the-ai-workforce-unlocking-potential-of-finance-talent-in-the-ai-era.html": [
          "#event-template-page-5b5d1740a0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/the-club-turning-cost-transformation-potential-into-value.html": [
          "#event-template-page-97560bac78 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/the-intelligent-close-navigating-ai-solutions-for-close-optimization.html": [
          "#event-template-page-32448083fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/treasurys-digital-asset-blueprint-winning-framework-to-go-live.html": [
          "#event-template-page-f75bf4129a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/unleashing-the-potential-humans-x-ai-in-finance.html": [
          "#event-template-page-8d61c794e8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/what-does-the-rise-in-agentic-ai-mean-for-global-business-services.html": [
          "#event-template-page-4b623ac085 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/where-mobility-meets-finance-managing-tax-reimbursements.html": [
          "#event-template-page-3e10bdf9b8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ]
      }
    },
    {
      "name": "ev-learn",
      "instances": [
        "div.bodyresponsivegridcontainer div.cmp-link-list-v3__horizontal-list-dropdown:not(.cmp-event-details__link-list--padding-top-bottom *)"
      ]
    },
    {
      "name": "ev-body",
      "instances": [
        "div.bodyresponsivegridcontainer div.responsivegrid.content-width-700--with-padding"
      ]
    },
    {
      "name": "ev-resources",
      "instances": [
        "div.bodyresponsivegridcontainer div.cmp-event-details__link-list--padding-top-bottom"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/dbriefs-webcasts/2026-nascio-deloitte-cybersecurity-study.html": [
          "#event-template-page-55c0763662 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/aerospace-defense-midyear-outlook-and-airshow-insights.html": [
          "#swiper-wrapper-80f7e24bf75ebc24",
          "#event-template-page-9ea2c822a8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/after-the-close-managing-the-hidden-risks-in-divestitures.html": [
          "#event-template-page-016ce528d2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/audit-controls-and-regulatory-evolution.html": [
          "#swiper-wrapper-ceec4e4248a0d915",
          "#event-template-page-bffad97222 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/bridging-market-rails-interoperability-and-fungibility.html": [
          "#event-template-page-37f60f2878 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/building-a-mission-ready-personnel-security-workforce.html": [
          "#event-template-page-9538ce1294 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/enhancing-assurance-coverage-through-integrated-risk-management.html": [
          "#event-template-page-c51188b61e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/frontline-workforce-in-the-ai-era-hiring-scheduling-retention.html": [
          "#event-template-page-7c8f62d1c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/leveraging-tech-and-data-strategy-for-private-markets.html": [
          "#event-template-page-45fd3e7077 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar__profile-promo.swiper.no-padding-left-right.mb-4.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
          "#event-template-page-45fd3e7077 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/modernizing-internal-controls-for-private-companies.html": [
          "#swiper-wrapper-c822123b63f0124a",
          "#event-template-page-a959f1ed81 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-entity-restructuring-and-readiness-and-impacts-to-finance.html": [
          "#event-template-page-826feb3cc9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-private-credit-structures-federal-state-tax-considerations.html": [
          "#event-template-page-2f3ac64589 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/private-companies-tax-update-pillar-two-2026.html": [
          "#swiper-wrapper-11d71a636b2dac38",
          "#event-template-page-8066d7bfc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/quarterly-accounting-roundup-q3-2026-update-on-important-developments.html": [
          "#event-template-page-ab0aae2876 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/retail-cpg-collaboration-growth-value-seeking-era.html": [
          "#event-template-page-97d7cfe7a3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar__profile-promo.swiper.no-padding-left-right.mb-4.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
          "#event-template-page-97d7cfe7a3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/roots-of-energy-resilience-building-durable-energy-systems.html": [
          "#event-template-page-61c7ee45e5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/strategic-divestitures-in-2026-what-sellers-must-get-right.html": [
          "#event-template-page-6c8bd3d19c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/talent-acquisition-in-the-ai-era-optimize-your-recruiting-strategy.html": [
          "#event-template-page-88b700ddd7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/taming-the-beast-what-financial-controllers-need-to-know-about-ai.html": [
          "#event-template-page-8d39c505b3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/the-club-turning-cost-transformation-potential-into-value.html": [
          "#event-template-page-97560bac78 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/the-intelligent-close-navigating-ai-solutions-for-close-optimization.html": [
          "#event-template-page-32448083fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12 > div > div.link-list-component.linklist-v3.cmp-link-list-v3.cmp-link-list-v3__horizontal-icon-list.mb-10.mb-mob-5.cmp-link-list-v3__horizontal-list--twin-border.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/treasurys-digital-asset-blueprint-winning-framework-to-go-live.html": [
          "#event-template-page-f75bf4129a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/unleashing-the-potential-humans-x-ai-in-finance.html": [
          "#event-template-page-8d61c794e8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.mt-15.mb-15.mt-mob-5.mb-mob-5.cmp-btn-container__with-line-break.cmp-event-details__link-list--padding-top-bottom.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "ev-related",
      "instances": [
        "div.bodyresponsivegridcontainer div.responsivegrid.dcom-theme2-11"
      ]
    }
  ],
  "sections": [
    {
      "id": "event-header",
      "name": "Event header (sticky event bar, hero image and event banner)",
      "selector": [
        "div.bodyresponsivegridcontainer div.responsivegrid.cmp-curated-nav--sibling:has(div.image--hero)",
        "div.bodyresponsivegridcontainer div.event-details-header-banner"
      ],
      "style": null,
      "blocks": [
        "ev-sticky",
        "ev-banner"
      ],
      "defaultContent": [
        "div.bodyresponsivegridcontainer div.image--hero"
      ]
    },
    {
      "id": "event-body",
      "name": "Event body (learn-more links, description, share bar, hosts and takeaways)",
      "selector": [
        "div.bodyresponsivegridcontainer div.responsivegrid.content-width-900--with-padding:has(div.cmp-link-list-v3__horizontal-list-dropdown)",
        "div.bodyresponsivegridcontainer div.responsivegrid.content-width-700--with-padding"
      ],
      "style": null,
      "blocks": [
        "ev-learn",
        "ev-body"
      ],
      "defaultContent": []
    },
    {
      "id": "event-resources",
      "name": "Resources band (get in touch profiles, Dbriefs resource links, speaker text)",
      "selector": [
        "div.bodyresponsivegridcontainer div.cmp-event-details__link-list--padding-top-bottom"
      ],
      "style": null,
      "blocks": [
        "ev-resources"
      ],
      "defaultContent": []
    },
    {
      "id": "related",
      "name": "Related content band (empty card, or the Our thinking title)",
      "selector": [
        "div.bodyresponsivegridcontainer div.responsivegrid.dcom-theme2-11"
      ],
      "style": null,
      "blocks": [
        "ev-related"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/us/en/dbriefs-webcasts/2026-nascio-deloitte-cybersecurity-study.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/aerospace-defense-midyear-outlook-and-airshow-insights.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/after-the-close-managing-the-hidden-risks-in-divestitures.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/ai-tokenomics-infrastructure-managing-enterprise-ai-economics.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/audit-controls-and-regulatory-evolution.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/beyond-the-numbers-how-an-ai-enabled-fpa-is-transforming-finance.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/bridging-market-rails-interoperability-and-fungibility.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/building-a-mission-ready-personnel-security-workforce.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/enhancing-assurance-coverage-through-integrated-risk-management.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/frontline-workforce-in-the-ai-era-hiring-scheduling-retention.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/indirect-tax-legislative-updates-california-colorado.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/leveraging-tech-and-data-strategy-for-private-markets.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/modernizing-internal-controls-for-private-companies.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.no-show",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-entity-restructuring-and-readiness-and-impacts-to-finance.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/navigating-private-credit-structures-federal-state-tax-considerations.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/pillar-two-from-first-filing-future-readiness.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/private-companies-tax-update-pillar-two-2026.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.no-show",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/quarterly-accounting-roundup-q3-2026-update-on-important-developments.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/reinventing-finance-creating-a-modern-multi-entity-reporting-model.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/retail-cpg-collaboration-growth-value-seeking-era.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "div.QSIWebResponsiveShadowBox",
      "div.QSIWebResponsive-creative-container-fade",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/roots-of-energy-resilience-building-durable-energy-systems.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/strategic-divestitures-in-2026-what-sellers-must-get-right.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/talent-acquisition-in-the-ai-era-optimize-your-recruiting-strategy.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/taming-the-beast-what-financial-controllers-need-to-know-about-ai.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/tech-trends-2026-what-cfo-should-know.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/the-ai-workforce-unlocking-potential-of-finance-talent-in-the-ai-era.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/the-club-turning-cost-transformation-potential-into-value.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/the-intelligent-close-navigating-ai-solutions-for-close-optimization.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/treasurys-digital-asset-blueprint-winning-framework-to-go-live.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/unleashing-the-potential-humans-x-ai-in-finance.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/what-does-the-rise-in-agentic-ai-mean-for-global-business-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/where-mobility-meets-finance-managing-tax-reimbursements.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.button",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/events/legals-role-in-the-race-to-embrace-genai.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "#modal-cta-0"
    ]
  }
};

const parsers = {
  'ev-sticky': evStickyParser,
  'ev-banner': evBannerParser,
  'ev-learn': evLearnParser,
  'ev-body': evBodyParser,
  'ev-resources': evResourcesParser,
  'ev-related': evRelatedParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
// dropHiddenTransformer removes the elements cleanup marked, once blocks are located.
const sectionTransformers = [dropHiddenTransformer, sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
// eventPageTransformer (early, beforeTransform only) fixes the hero image src and marks link-list
// dropdown / slider chrome for dropHiddenTransformer; no Dynamic Media or Insights chrome transformer.
const transformers = [cleanupTransformer, eventPageTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
