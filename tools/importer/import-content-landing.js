/* eslint-disable */
/* global WebImporter */

import heroBannerParser from './parsers/hero-banner.js';
import shareBarParser from './parsers/share-bar.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsTileParser from './parsers/cards-tile.js';
import cardsNewsParser from './parsers/cards-news.js';
import embedIframeParser from './parsers/embed-iframe.js';
import columnsMediaParser from './parsers/columns-media.js';
import videoFeatureParser from './parsers/video-feature.js';
import cardsContactParser from './parsers/cards-contact.js';
import accordionExpandParser from './parsers/accordion-expand.js';
import cardsRecognitionParser from './parsers/cards-recognition.js';
import cardsVideoParser from './parsers/cards-video.js';
import carouselStoriesParser from './parsers/carousel-stories.js';
import heroPromoParser from './parsers/hero-promo.js';
import carouselQuoteParser from './parsers/carousel-quote.js';
import tabsCategoryParser from './parsers/tabs-category.js';
import tableDataParser from './parsers/table-data.js';
import cardsEventParser from './parsers/cards-event.js';
import evBannerParser from './parsers/ev-banner.js';
import keyFiguresParser from './parsers/key-figures.js';
import columnsTextParser from './parsers/columns-text.js';
import cardsHighlightParser from './parsers/cards-highlight.js';
import cardsLinkParser from './parsers/cards-link.js';
import videoPlaylistParser from './parsers/video-playlist.js';
import evResourcesParser from './parsers/ev-resources.js';
import columnsGalleryParser from './parsers/columns-gallery.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';

const PAGE_TEMPLATE = {
  "name": "content-landing",
  "urls": [
    "https://www.deloitte.com/us/en/about/articles/shared-values.html",
    "https://www.deloitte.com/us/en/about/governance/network-brand-alliances.html",
    "https://www.deloitte.com/us/en/about/recognition/news.html",
    "https://www.deloitte.com/us/en/about/sponsorships.html",
    "https://www.deloitte.com/us/en/about/story/facts-and-figures.html",
    "https://www.deloitte.com/us/en/alliances/aws.html",
    "https://www.deloitte.com/us/en/alliances/deloitte-alliances.html",
    "https://www.deloitte.com/us/en/alliances/google.html",
    "https://www.deloitte.com/us/en/alliances/oracle.html",
    "https://www.deloitte.com/us/en/alliances/salesforce.html",
    "https://www.deloitte.com/us/en/alliances/servicenow.html",
    "https://www.deloitte.com/us/en/alliances/workday.html",
    "https://www.deloitte.com/us/en/careers/alumni.html",
    "https://www.deloitte.com/us/en/careers/career-pathways.html",
    "https://www.deloitte.com/us/en/careers/careers.html",
    "https://www.deloitte.com/us/en/careers/deloitte-life/awards-and-recognition.html",
    "https://www.deloitte.com/us/en/careers/deloitte-open-talent-faqs.html",
    "https://www.deloitte.com/us/en/careers/executive-jobs.html",
    "https://www.deloitte.com/us/en/careers/experienced-professionals.html",
    "https://www.deloitte.com/us/en/careers/internships.html",
    "https://www.deloitte.com/us/en/careers/life-at-deloitte.html",
    "https://www.deloitte.com/us/en/careers/student-careers.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/dbriefs-cpe-information.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/elite-hrci-recertification-credit-information.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/forgot-to-request-cpe-for-a-webcast.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html",
    "https://www.deloitte.com/us/en/dbriefs-webcasts/webcast-help.html",
    "https://www.deloitte.com/us/en/events.html",
    "https://www.deloitte.com/us/en/industries.html",
    "https://www.deloitte.com/us/en/industries/automotive/about.html",
    "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html",
    "https://www.deloitte.com/us/en/industries/consumer-products/about.html",
    "https://www.deloitte.com/us/en/industries/consumer/about.html",
    "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html",
    "https://www.deloitte.com/us/en/industries/energy/about.html",
    "https://www.deloitte.com/us/en/industries/financial-services/about.html",
    "https://www.deloitte.com/us/en/industries/government-public/about.html",
    "https://www.deloitte.com/us/en/industries/health-care/about.html",
    "https://www.deloitte.com/us/en/industries/industrial-construction/about.html",
    "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html",
    "https://www.deloitte.com/us/en/industries/insurance/about.html",
    "https://www.deloitte.com/us/en/industries/investment-management/about.html",
    "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html",
    "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html",
    "https://www.deloitte.com/us/en/industries/life-sciences/about.html",
    "https://www.deloitte.com/us/en/industries/mining-metals/about.html",
    "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html",
    "https://www.deloitte.com/us/en/industries/real-estate/about.html",
    "https://www.deloitte.com/us/en/industries/retail/about.html",
    "https://www.deloitte.com/us/en/industries/technology/about.html",
    "https://www.deloitte.com/us/en/industries/tmt/about.html",
    "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html",
    "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html",
    "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html",
    "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html",
    "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html",
    "https://www.deloitte.com/us/en/industries/transportation/about.html",
    "https://www.deloitte.com/us/en/issues/generative-ai.html",
    "https://www.deloitte.com/us/en/offices.html",
    "https://www.deloitte.com/us/en/our-thinking.html",
    "https://www.deloitte.com/us/en/products/converge.html",
    "https://www.deloitte.com/us/en/products/mobility-advantage.html",
    "https://www.deloitte.com/us/en/services.html",
    "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html",
    "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html",
    "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html",
    "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html",
    "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html",
    "https://www.deloitte.com/us/en/services/audit/services/audit.html",
    "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html",
    "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html",
    "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html",
    "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html",
    "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html",
    "https://www.deloitte.com/us/en/services/consulting/services/cyber.html",
    "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html",
    "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html",
    "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html",
    "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html",
    "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html",
    "https://www.deloitte.com/us/en/services/consulting/services/engineering.html",
    "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html",
    "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html",
    "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html",
    "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html",
    "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html",
    "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html",
    "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html",
    "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html",
    "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html",
    "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html",
    "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html",
    "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html",
    "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html",
    "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html",
    "https://www.deloitte.com/us/en/services/consulting/services/sap.html",
    "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html",
    "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html",
    "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html",
    "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html",
    "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html",
    "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html",
    "https://www.deloitte.com/us/en/services/tax/services/business-tax.html",
    "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html",
    "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html",
    "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html",
    "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html",
    "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html",
    "https://www.deloitte.com/us/en/services/tax/services/international-tax.html",
    "https://www.deloitte.com/us/en/services/tax/services/legal-business.html",
    "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html",
    "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html",
    "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html",
    "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html",
    "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html",
    "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html",
    "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html",
    "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html",
    "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html",
    "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html",
    "https://www.deloitte.com/us/en/about.html",
    "https://www.deloitte.com/us/en/alliances.html",
    "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html"
  ],
  "description": "Standard landing page: hero, image-and-text column sections, teaser, contact and tile card rows, story carousels and accordions",
  "blocks": [
    {
      "name": "hero-banner",
      "instances": [
        "div.breadcrumb-language-container ~ div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide)",
        "div.breadcrumb-language-container + div.responsivegrid > div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide)",
        "div.breadcrumb-language-container + div + div.responsivegrid > div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide)",
        "div.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width",
        "div.cmp-container.cmp-container-hero__premium-initiatives"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/about/articles/shared-values.html": [
          "#page-5b6f638406 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/about/recognition/news.html": [
          "#page-92543c4559 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.cmp-container-left-aligned.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/about/sponsorships.html": [
          "#page-b4f57ec381 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/alliances/salesforce.html": [
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.mb-10.mb-mob-5.medium.cmp-cta__translucent-25.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/alumni.html": [
          "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/careers/career-pathways.html": [
          "#page-3ed2676004 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/internships.html": [
          "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
          "#page-fe80c56114 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/careers/student-careers.html": [
          "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html": [
          "#page-ef36c128f9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/events.html": [
          "#page-96feaf7ca7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries.html": [
          "#page-a0ceb4093e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.cmp-container__gradient--dark.medium.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/issues/generative-ai.html": [
          "#page-6f58f044b5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/our-thinking.html": [
          "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/products/converge.html": [
          "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services.html": [
          "#page-6fe7f57119 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__bg-image.cmp-container--bg--content-width.full-bleed.medium.cmp-container__gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
          "#page-64a5182acc > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
          "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "share-bar",
      "instances": [
        "div.socialshare.cmp-share-bar"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/about/governance/network-brand-alliances.html": [
          "#page-684ed2b861 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/about/story/facts-and-figures.html": [
          "#page-70b54c9e32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/careers/deloitte-life/awards-and-recognition.html": [
          "#page-3c1acac9fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-700--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/deloitte-open-talent-faqs.html": [
          "#page-587dc44a79 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-700--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
          "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/dbriefs-cpe-information.html": [
          "#page-5ca69fef42 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/elite-hrci-recertification-credit-information.html": [
          "#page-af4543a7d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/forgot-to-request-cpe-for-a-webcast.html": [
          "#page-8cbf108080 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/webcast-help.html": [
          "#page-45bdac2924 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html": [
          "#page-35864f4e13 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.socialshare.cmp-share-bar.cmp-share-bar__save-left.no-padding-left-right.mb-4.mb-mob-3.aem-GridColumn--default--none.aem-GridColumn--phone--7.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--default--0"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [
        "div.promocontainerv2.cmp-promo-container--single-row-multi-columns:has(.cmp-promo-container__content-item, .swiper-slide):not(.cmp-layout-container--hide *)",
        "div.promocontainerv2.cmp-promo-container:has(> .cmp-promo-container--multiple-rows):not(.cmp-layout-container--hide *)",
        "div.cmp-mosaic-grid__tiles:has(.cmp-mosaic-grid__cell--text-tile):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/about/governance/network-brand-alliances.html": [
          "#page-684ed2b861 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/about/recognition/news.html": [
          "#page-92543c4559 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.mb-10.mb-mob-5.theme__primary--light.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/about/sponsorships.html": [
          "#our-roster > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-b4f57ec381 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div:nth-child(2) > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
          "#page-b4f57ec381 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div:nth-child(2) > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/alliances/aws.html": [
          "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-8.mb-mob-7.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(13)"
        ],
        "https://www.deloitte.com/us/en/alliances/google.html": [
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/alliances/oracle.html": [
          "#page-706389f741 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-8.mb-mob-7.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-706389f741 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/salesforce.html": [
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/servicenow.html": [
          "#page-03caf7e6e4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
        ],
        "https://www.deloitte.com/us/en/alliances/workday.html": [
          "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
          "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.layout-container-wrapper.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
          "#tabs-v2-1a77d405 > div.cmp-tabs__tabpanel-content.aem-Grid.aem-Grid--12"
        ],
        "https://www.deloitte.com/us/en/careers/student-careers.html": [
          "#recruiting-resources > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#applynow > div > div > div.cmp-cta__button-container.cmp-cta__button-container--auto-width.pl-mob-1.pr-mob-1"
        ],
        "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html": [
          "#page-ef36c128f9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.three-promos.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3",
          "#page-ef36c128f9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.three-promos.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/industries.html": [
          "#page-a0ceb4093e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4)",
          "#promo-container--064e23b4 > div > div > div > div:nth-child(1)",
          "#promo-container--064e23b4 > div > div > div > div:nth-child(2)",
          "#page-a0ceb4093e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--10.aem-GridColumn--offset--tablet--1.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.mt-8.mt-mob-2.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/industries/automotive/about.html": [
          "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#promo-container--explore > div > div > div > div:nth-child(1)",
          "#promo-container--explore > div > div > div > div:nth-child(2)",
          "#promo-container--explore > div > div > div > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
          "#mosaic-tile--eaca0e43 > a > div.cmp-mosaic-grid__img",
          "#mosaic-tile--eaca0e43 > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
          "#mosaic-tile--01a0013a > a > div.cmp-mosaic-grid__img",
          "#mosaic-tile--01a0013a > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
          "#mosaic-tile--6c4d600e > a > div.cmp-mosaic-grid__img",
          "#mosaic-tile--6c4d600e > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
          "#mosaic-tile--df1ecc7b > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
          "#mosaic-tile--dfea1ebb > a > div.cmp-mosaic-grid__panel.color-surface.with-animation",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-4",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-5",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-6",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-7"
        ],
        "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
          "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/industries/consumer/about.html": [
          "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#promo-container--sectors > div > div > div > div:nth-child(1)",
          "#promo-container--sectors > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
          "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
          "#promo-container--explore > div > div > div > div:nth-child(1)",
          "#promo-container--explore > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/energy/about.html": [
          "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(5) > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#promo-container--explore > div > div > div > div:nth-child(1)",
          "#promo-container--explore > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
          "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
          "#promo-container--e40bd5ab > div > div > div > div:nth-child(1)",
          "#promo-container--e40bd5ab > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/government-public/about.html": [
          "#page-257fee659e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
          "#promo-container--exploreGpsSection > div > div > div > div:nth-child(1)",
          "#promo-container--exploreGpsSection > div > div > div > div:nth-child(2)",
          "#promo-container--exploreGpsSection > div > div > div > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/industries/health-care/about.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-2",
          "#promo-v3-2c9fd87e > div.cmp-promo__image.\\33 \\:2.img-position-bottom",
          "#promo-container--cd220260 > div > div > div > div:nth-child(1)",
          "#promo-container--cd220260 > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/industrial-construction/about.html": [
          "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-0",
          "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
          "#promo-container--51ea957e > div > div > div > div:nth-child(1)",
          "#promo-container--51ea957e > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
          "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/industries/insurance/about.html": [
          "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3"
        ],
        "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-4",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-5",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-6",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-7"
        ],
        "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html": [
          "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--black.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-0"
        ],
        "https://www.deloitte.com/us/en/industries/life-sciences/about.html": [
          "#\\31  > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-0",
          "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-1",
          "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-3"
        ],
        "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
          "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--default--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-2",
          "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#promo-container--energy > div > div > div > div:nth-child(1)",
          "#promo-container--energy > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
          "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div:nth-child(1)",
          "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div:nth-child(3)",
          "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div:nth-child(4)",
          "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
          "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3",
          "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-4"
        ],
        "https://www.deloitte.com/us/en/industries/retail/about.html": [
          "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#promo-container--sectors > div > div > div > div:nth-child(1)",
          "#promo-container--sectors > div > div > div > div:nth-child(2)",
          "#promo-container--sectors > div > div > div > div:nth-child(3)",
          "#promo-container--sectors > div > div > div > div:nth-child(4)"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
          "#promo-container--serving-your-sector > div > div > div > div:nth-child(1)",
          "#promo-container--serving-your-sector > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/transportation/about.html": [
          "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
        ],
        "https://www.deloitte.com/us/en/issues/generative-ai.html": [
          "#promo-container--9f33fe04 > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-promo-container__content-item > div > div:nth-child(1)",
          "#page-6f58f044b5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(11) > div > div.promocontainerv2.cmp-carousel-scrollbar.swiper.mb-10.mb-mob-5.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
        ],
        "https://www.deloitte.com/us/en/our-thinking.html": [
          "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3) > div > div.responsivegrid.cmp-layout-container--width--100.aem-GridColumn.aem-GridColumn--default--12",
          "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(6) > div > div.responsivegrid.cmp-layout-container--width--100.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/products/converge.html": [
          "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3"
        ],
        "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
          "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-15.mt-mob-10.aem-GridColumn.aem-GridColumn--default--12",
          "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services.html": [
          "#promo-container--b3457a42 > div > div > div > div:nth-child(1)",
          "#promo-container--b3457a42 > div > div > div > div:nth-child(2)",
          "#promo-container--b3457a42 > div > div > div > div:nth-child(3)",
          "#promo-container--b3457a42 > div > div > div > div:nth-child(4)",
          "#promo-container--b3457a42 > div > div > div > div:nth-child(5)",
          "#page-6fe7f57119 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--10.aem-GridColumn--offset--tablet--1.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.mt-8.mt-mob-2.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-afe797ece0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#questions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-f2eddcd73b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/audit/services/audit.html": [
          "#a2 > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-0221753251 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
          "#page-1e46a03362 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
          "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(11) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-3 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-3c1e436469 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-3c1e436469 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-3c1e436469 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
          "#swiper-wrapper-7c62c883b92e6b7d"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
          "#promo-container--727a280a > div > div > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html": [
          "#ERP > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-904ed4afc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div:nth-child(2)",
          "#page-904ed4afc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-f171732ac7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0",
          "#page-f171732ac7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
          "#delivery-talent-solutions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-eae41d8ece > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
          "#swiper-wrapper-c3ff89b105d1910cd6"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
          "#page-bf543c1705 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
          "#page-e9cf988d79 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html": [
          "#explore > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-cf2169b0d6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
          "#page-90778cd9ed > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-90778cd9ed > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
          "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3",
          "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.three-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2",
          "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden.promocontainerv2-filter-id-3"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
          "#page-7d1bde8e7a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
          "#page-07a9a490c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
          "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-2",
          "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.theme__secondary--light-gray-1.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html": [
          "#page-fb89db45fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-fb89db45fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
          "#industry > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-9df1b77e97 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-9df1b77e97 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
          "#page-be60999a0b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-0fa055ecf5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-0fa055ecf5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html": [
          "#page-282ba50947 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-282ba50947 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#page-282ba50947 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
          "#explore > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
          "#page-ace42f859e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-ace42f859e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
          "#explore > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-9213fe2682 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html": [
          "#a2 > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-7001c8325d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
          "#solutions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-312519aaf9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
          "#page-312519aaf9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
          "#page-ccd12de210 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-ccd12de210 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html": [
          "#page-0fcf732bc2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-0fcf732bc2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
          "#page-0001564d4c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
          "#page-695322669f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--blue-5.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-695322669f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
          "#page-a0a4e73fe8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html": [
          "#page-f4ec0206a4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html": [
          "#page-d8d0bb67d3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
          "#page-fa7aaa3a34 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/international-tax.html": [
          "#page-2a343a738a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-2a343a738a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
          "#page-95247addbd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html": [
          "#page-baa62d97e6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--accessible-teal.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-baa62d97e6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--blue-5.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html": [
          "#page-5de249afac > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-5de249afac > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html": [
          "#page-c9f33fe981 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-c9f33fe981 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html": [
          "#page-46344ae7b0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-46344ae7b0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
          "#page-1e4b52d41d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html": [
          "#page-4c2a6ff602 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html": [
          "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--accessible-teal.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--blue-5.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html": [
          "#explore-wnt-services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-9beabd1510 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-3"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
          "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--accessible-teal.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
          "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
          "#page-5210318032 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
          "#page-a28d4bbc53 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
          "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
          "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1",
          "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.two-promos.cmp-promo-container--multi-layout-prefilter.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
          "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1 > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4",
          "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header—centered.cmp-carousel-scrollbar.swiper.cmp-carousel-scrollbar--slide-padding.cmp-promo-container--multi-layout-prefilter.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
        ],
        "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
          "#filterV2 > df-filter-page > df-blog-post > div > div > div"
        ],
        "https://www.deloitte.com/us/en/about.html": [
          "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-15.mb-mob-7.aem-GridColumn.aem-GridColumn--default--12 > div > div.title-v2.title.font-size__md.font-weight__light.cmp-title--gradient-green.align__center.mb-5.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--6.aem-GridColumn--offset--default--3.aem-GridColumn--offset--phone--0"
        ],
        "https://www.deloitte.com/us/en/alliances.html": [
          "#promo-container--3e6491f1 > div > div > div > div:nth-child(1)",
          "#promo-container--3e6491f1 > div > div > div > div:nth-child(2)",
          "#promo-container--3e6491f1 > div > div > div > div:nth-child(3)",
          "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10) > div > div > div > div.promocontainerv2.cmp-promo-container--single-row-multi-columns.mb-10.mb-mob-5.no-padding-left-right.cmp-promo-container__header--centered.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
        ],
        "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
          "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(11) > div > div > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0",
          "#d > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div.cmp-promo-container__content.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-promo-container-local__content.cmp-promo-container-local__content--publish-active-count-4"
        ]
      }
    },
    {
      "name": "cards-tile",
      "instances": [
        "div.cmp-mosaic-grid__tiles:has(.cmp-mosaic-grid__cell--image-tile):not(:has(.cmp-mosaic-grid__cell--text-tile)):not(.cmp-layout-container--hide *)",
        "div.promocontainerv2.cmp-carousel-scrollbar__download:has(.swiper-slide):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/about/recognition/news.html": [
          "#page-92543c4559 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/alliances/aws.html": [
          "#industries > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#offerings > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/alliances/google.html": [
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1) > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)",
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/alliances/oracle.html": [
          "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/alliances/salesforce.html": [
          "#indust > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#cloud > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/alliances/servicenow.html": [
          "#values > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/alliances/workday.html": [
          "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1) > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#offerings > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/careers/alumni.html": [
          "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.dcom-theme1-1.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-0.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.theme__primary--light.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width"
        ],
        "https://www.deloitte.com/us/en/careers/career-pathways.html": [
          "#page-3ed2676004 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
        ],
        "https://www.deloitte.com/us/en/careers/careers.html": [
          "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
        ],
        "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
          "#our-stories > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
          "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-0.swiper-unique-0.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
          "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
        ],
        "https://www.deloitte.com/us/en/careers/student-careers.html": [
          "#our-campus-hiring-areas > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles.cmp-mosaic-grid--weighted-tile-2 > div:nth-child(2)",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles.cmp-mosaic-grid--weighted-tile-2 > div:nth-child(3)",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles.cmp-mosaic-grid--weighted-tile-2 > div:nth-child(4)"
        ],
        "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
          "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#subsectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/consumer/about.html": [
          "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#insights > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/energy/about.html": [
          "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(7) > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
          "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--black.content-width-1400--with-padding--child.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/insurance/about.html": [
          "#serve > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.cmp-mosaic-grid--no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html": [
          "#delivering-value > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
          "body > div:nth-of-type(1) > div > div:nth-of-type(1) > div > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(9) > div > div:nth-of-type(1) > div > div:nth-of-type(2) > div > div > div:nth-of-type(2)",
          "body > div:nth-of-type(1) > div > div:nth-of-type(1) > div > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(9) > div > div:nth-of-type(3) > div > div:nth-of-type(2) > div > div > div:nth-of-type(2)"
        ],
        "https://www.deloitte.com/us/en/industries/retail/about.html": [
          "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#subsectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/technology/about.html": [
          "#our-thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about.html": [
          "#our-thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
          "#thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
          "#our-thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
          "#our-thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
          "#thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
          "#ourthinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#sectors > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/industries/transportation/about.html": [
          "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
          "#b > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#thinking > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
          "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__tertiary--cool-gray-11.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
          "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__tertiary--cool-gray-11.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.theme__primary--light.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
          "#page-fb7392b7e1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__tertiary--cool-gray-11.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-fb7392b7e1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.theme__surface--black.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html": [
          "#capabilities > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-ce76e36511 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--black.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
          "#explore-services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-eae41d8ece > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.cmp-mosaic-grid--no-gap.cmp-mosaic-grid--no-rounded-corner.mt-0.mt-mob-0.content-width-1400--with-padding--child.cmp-mosaic-grid--rectangle-tile.aem-GridColumn.aem-GridColumn--default--12.is-full-width"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
          "#solutions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
          "#performance > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
          "#page-07a9a490c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__surface--accessible-teal.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
          "#tabs-v2-99c67571 > div.cmp-tabs__tabpanel-content.aem-Grid.aem-Grid--12",
          "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--black.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#case-studies > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
          "#exploreorg > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
          "#tabs-v2-aa23c168 > div.cmp-tabs__tabpanel-content.aem-Grid.aem-Grid--12"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
          "#supply > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
          "#explore > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
          "#ourservices > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html": [
          "#page-3f57d8f831 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-95247addbd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.mosaic-grid__gradient--active.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
          "#solutions > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div:nth-child(4) > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#alliances > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
          "#help > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
          "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
          "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
          "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.content-width-1400--with-padding--child.theme__secondary--light-gray-1.pt-10.pt-mob-5.pb-10.pb-mob-5.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--black.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
          "#discover-more > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles",
          "#page-e148dc5c83 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.mt-0.mt-mob-0.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.cmp-mosaic-grid--rectangle-tile.aem-GridColumn.aem-GridColumn--default--12.is-full-width"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
          "#services > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ],
        "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
          "#c > div > div.aem-Grid.aem-Grid--12.no-padding.cmp-mosaic-grid__tiles"
        ]
      }
    },
    {
      "name": "cards-news",
      "instances": [
        "df-filter-page:has(.cmp-press-releases)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/about/recognition/news.html": [
          "#filterV2 > df-filter-page"
        ],
        "https://www.deloitte.com/us/en/careers/alumni.html": [
          "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(1)",
          "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(2)",
          "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(3)",
          "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(4)",
          "#list-image-v2-e9fed894 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned > div:nth-child(5)"
        ],
        "https://www.deloitte.com/us/en/careers/internships.html": [
          "#list-image-v2-fac0b6d3 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1 > div:nth-child(1)",
          "#list-image-v2-fac0b6d3 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1 > div:nth-child(2)",
          "#list-image-v2-fac0b6d3 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1 > div:nth-child(3)",
          "#list-image-v2-fac0b6d3 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1 > div:nth-child(4)"
        ],
        "https://www.deloitte.com/us/en/our-thinking.html": [
          "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.list-image.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.no-padding.mb-10.mb-mob-0.full-bleed"
        ]
      }
    },
    {
      "name": "embed-iframe",
      "instances": [
        "div.infogram.cmp-infogram:not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/about/story/facts-and-figures.html": [
          "#page-70b54c9e32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.responsivegrid.layout--rtl.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/careers.html": [
          "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "div.cta.cmp-cta__standard-img:not(.cmp-layout-container--hide *)",
        "div.cta.cmp-cta__banner:not(.cmp-cta__bg-img):not(.cmp-cta__banner--white):not(.cmp-layout-container--hide *)",
        "div.cta.cmp-cta__single-btn.cmp-cta__mutiple-buttons:not(.cmp-layout-container--hide *)",
        "div.cta.cmp-cta__client-stories:not(.cmp-layout-container--hide *)",
        "div.container.cmp-container:not(.cmp-container--locations):has(> div > div.cmp-content-width > div.cmp-container__row):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/alliances/aws.html": [
          "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__single-btn.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta__mutiple-buttons.pt-10.pt-mob-5.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/deloitte-alliances.html": [
          "#page-a4a74bc903 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(8)"
        ],
        "https://www.deloitte.com/us/en/alliances/google.html": [
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(15)",
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(16)"
        ],
        "https://www.deloitte.com/us/en/alliances/oracle.html": [
          "#page-706389f741 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/salesforce.html": [
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1)",
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1200--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)",
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ],
        "https://www.deloitte.com/us/en/alliances/servicenow.html": [
          "#page-03caf7e6e4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1200--with-padding.cmp-layout-container--show--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/workday.html": [
          "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/career-pathways.html": [
          "#page-3ed2676004 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/careers.html": [
          "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
          "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10) > div > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.small.mt-10.mt-mob-5.mb-10.mb-mob-5.cmp-cta__banner.aem-GridColumn.aem-GridColumn--default--12",
          "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10) > div > div.cta.cta-v4.cmp-cta.cmp-cta__banner.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.no-padding-left-right.content-width-1400--with-padding--child.mt-10.mt-mob-5.mb-10.mb-mob-5.cmp-cta__banner--light-blue-1.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
          "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
          "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.cmp-container__left-text__right-video-image.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
          "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10)"
        ],
        "https://www.deloitte.com/us/en/careers/internships.html": [
          "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.dcom-theme1-1.aem-GridColumn.aem-GridColumn--default--12",
          "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__banner.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta--stack-btn-down.mb-8.mb-mob-4.pt-0.pt-mob-0.aem-GridColumn.aem-GridColumn--default--12.aos-init.aos-animate",
          "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.medium.cmp-cta__banner.cmp-cta--stack-btn-down.cta-v4.cmp-cta.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.aos-init.aos-animate"
        ],
        "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
          "#page-fe80c56114 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.dcom-theme1-1.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/student-careers.html": [
          "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div.cta.medium.cmp-cta__banner.cmp-cta--stack-btn-down.cta-v4.cmp-cta.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta__banner--bg-teal1.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12",
          "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9) > div > div.cta.cmp-cta__banner--light-gray-2.cta-v4.cmp-cta.cmp-cta__banner.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta--stack-btn-down.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12",
          "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cmp-cta__banner--bg-teal1.cta-v4.cmp-cta.cmp-cta__banner.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.cmp-cta--stack-btn-down.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.aos-init.aos-animate"
        ],
        "https://www.deloitte.com/us/en/industries/automotive/about.html": [
          "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-4591269196 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
          "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/consumer/about.html": [
          "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
          "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/energy/about.html": [
          "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
          "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/government-public/about.html": [
          "#page-257fee659e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-257fee659e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-0.dcom-theme1-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.mb-0.aem-GridColumn.aem-GridColumn--default--12",
          "#page-257fee659e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/health-care/about.html": [
          "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/industrial-construction/about.html": [
          "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
          "#page-f988d9757c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
          "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1)",
          "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/industries/insurance/about.html": [
          "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-39546b3e48 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-8997121154 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html": [
          "#page-89716d474a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-89716d474a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)"
        ],
        "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html": [
          "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--80--tablet.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mb-10.mb-mob-5.dcom-theme2-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12",
          "#page-b89ae3c1ef > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-0.dcom-theme1-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/life-sciences/about.html": [
          "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--80--tablet.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mb-10.mb-mob-5.dcom-theme2-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12",
          "#page-ab7794ecd8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-0.dcom-theme1-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
          "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
          "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
          "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-a4bff54f18 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/retail/about.html": [
          "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/technology/about.html": [
          "#page-2cf7275e61 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#\\31 9c6dc01 > div.cmp-dual-slider-v2__slide.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
          "#page-2cf7275e61 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
          "#page-2cf7275e61 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about.html": [
          "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
          "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
          "#page-d1aea7ab94 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-d1aea7ab94 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
          "#page-57aeb715ae > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-57aeb715ae > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
          "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
          "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
          "#page-565a6d6749 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-565a6d6749 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
          "#page-565a6d6749 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
          "#page-6d57462730 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-6d57462730 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ],
        "https://www.deloitte.com/us/en/industries/transportation/about.html": [
          "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/issues/generative-ai.html": [
          "#page-6f58f044b5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(5)",
          "#page-6f58f044b5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme5-11.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/our-thinking.html": [
          "#page-521a7aacf1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(5)"
        ],
        "https://www.deloitte.com/us/en/products/converge.html": [
          "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.cta.cta-v4.cmp-cta.cmp-cta__client-stories.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.no-padding-1024-768.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html": [
          "#page-afe797ece0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-afe797ece0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
          "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)",
          "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-5.dcom-theme1-1.rounded-corners-1.mt-0.mt-mob-0.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0",
          "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--80--tablet.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-5.dcom-theme2-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
          "#page-d70958433f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-d70958433f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)",
          "#page-d70958433f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html": [
          "#page-f2eddcd73b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-f2eddcd73b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/audit/services/audit.html": [
          "#page-0221753251 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-0221753251 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
          "#page-1e46a03362 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
          "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
          "#page-3c1e436469 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
          "#page-3093541b6d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
          "#page-20c4d47c8d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-20c4d47c8d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
          "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--80--tablet.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-5.dcom-theme2-1.rounded-corners-1.pt-5.pb-5.pl-15.pr-15.pl-tab-5.pr-tab-5.pt-tab-10.pb-tab-5.pl-mob-2.pr-mob-2.pt-mob-5.pb-mob-3.aem-GridColumn.aem-GridColumn--default--12",
          "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div.cta.cta-v4.cmp-cta.cmp-cta__standard-img.cmp-cta__standard-img--align-center.cmp-cta__standard-img--large.cmp-cta__standard-img--large--left-50.cmp-cta__standard-img--large--left.cmp-cta__button--full-width--mobile.cmp-cta__button--equal-width--tablet.mt-10.mb-10.mb-mob-5.dcom-theme1-1.rounded-corners-1.aem-GridColumn.aem-GridColumn--default--12",
          "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
          "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
          "#page-fb7392b7e1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html": [
          "#page-ce76e36511 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html": [
          "#page-904ed4afc5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
          "#page-f171732ac7 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
          "#page-eae41d8ece > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
          "#page-bf543c1705 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
          "#page-e9cf988d79 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html": [
          "#page-cf2169b0d6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
          "#page-90778cd9ed > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
          "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
          "#page-7d1bde8e7a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
          "#page-07a9a490c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
          "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
          "#page-9df1b77e97 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
          "#page-be60999a0b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html": [
          "#page-0fa055ecf5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html": [
          "#page-282ba50947 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
          "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(16) > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.content-width-1400--with-padding.mb-8.mb-mob-4.cmp-dual-slider__video--no-padding.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0",
          "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(16) > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.content-width-1400--with-padding.mb-8.mb-mob-4.cmp-dual-slider__video--no-padding.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-1"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
          "#page-ace42f859e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
          "#page-9213fe2682 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html": [
          "#page-7001c8325d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
          "#page-312519aaf9 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
          "#page-ccd12de210 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html": [
          "#page-0fcf732bc2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-0fcf732bc2 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-8.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
          "#page-0001564d4c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
          "#page-695322669f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
          "#page-a0a4e73fe8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-a0a4e73fe8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html": [
          "#page-f4ec0206a4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html": [
          "#page-d8d0bb67d3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
          "#page-fa7aaa3a34 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-fa7aaa3a34 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html": [
          "#page-3f57d8f831 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-3f57d8f831 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/international-tax.html": [
          "#page-2a343a738a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
          "#page-95247addbd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html": [
          "#page-baa62d97e6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-baa62d97e6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html": [
          "#page-5de249afac > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html": [
          "#page-c9f33fe981 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-c9f33fe981 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.mt-8.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html": [
          "#page-46344ae7b0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
          "#page-1e4b52d41d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-1e4b52d41d > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html": [
          "#page-4c2a6ff602 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html": [
          "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-7fc65388fa > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21)"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html": [
          "#page-9beabd1510 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
          "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
          "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
          "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
          "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)",
          "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21) > div > div:nth-child(1)",
          "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(21) > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
          "#page-5210318032 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
          "#page-a28d4bbc53 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
          "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
          "#page-e148dc5c83 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)",
          "#page-e148dc5c83 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-10.mb-10.mt-mob-7.mb-mob-10.mb-tab-10.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
          "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
          "#page-64a5182acc > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/about.html": [
          "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10) > div > div.container.responsivegrid.cmp-container.display-flex.cmp-container__sectional-wrapper.aem-GridColumn.aem-GridColumn--default--12",
          "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme5-11.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances.html": [
          "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.content-width-1400--with-padding.mt-10.mt-mob-5.mb-10.mb-mob-5.cmp-container-full-width-column.aem-GridColumn.aem-GridColumn--default--12",
          "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "video-feature",
      "instances": [
        "div.video.cmp-video.cmp-video__modern:not(:has(.cmp-video__playlist)):not(.cmp-layout-container--hide *)",
        "div.cmp-video__container-video.dynamic-media-player:not(:has(.playlist-wrapper))"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/alliances/aws.html": [
          "#video > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12"
        ],
        "https://www.deloitte.com/us/en/alliances/google.html": [
          "#video-d9f59415 > div > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12 > div > div > div > div > div.video-container"
        ],
        "https://www.deloitte.com/us/en/alliances/oracle.html": [
          "#page-706389f741 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme3-5.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/salesforce.html": [
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme3-5.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/workday.html": [
          "#video > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12 > div > div > div > div > div.video-container"
        ],
        "https://www.deloitte.com/us/en/careers/student-careers.html": [
          "#videos > div > div > div > div > div > div.video-container"
        ],
        "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
          "#page-4c7c791fff > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.pt-10.pt-mob-5.content-width-1400--with-padding--child.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
          "#page-f008969e01 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.pt-10.pt-mob-5.content-width-1400--with-padding--child.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
          "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.video.cmp-video.cmp-video__modern.cmp-video__16-9.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
          "#page-d70958433f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.video.cmp-video.cmp-video__modern.cmp-video__16-9.no-padding-left-right.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "cards-contact",
      "instances": [
        "div.promocontainerv2.cmp-carousel-scrollbar__profile-promo:has(.swiper-slide):not(.cmp-layout-container--hide *)",
        "div.profilepromo.cmp-profile-promo:not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/alliances/aws.html": [
          "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar__profile-promo.cmp-carousel-scrollbar__profile-promo--sme.swiper.no-padding-left-right.cmp-carousel-scrollbar__profile-promo--alliance-leader-margin-0.content-width-1400--with-padding.cmp-carousel-scrollbar--no-padding.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-1.swiper-unique-1.swiper-initialized.swiper-horizontal.swiper-backface-hidden"
        ],
        "https://www.deloitte.com/us/en/alliances/deloitte-alliances.html": [
          "#page-a4a74bc903 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/alliances/google.html": [
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(8)",
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(10)"
        ],
        "https://www.deloitte.com/us/en/alliances/oracle.html": [
          "#swiper-wrapper-e00b27be60781e9b"
        ],
        "https://www.deloitte.com/us/en/alliances/salesforce.html": [
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/alliances/servicenow.html": [
          "#swiper-wrapper-4b810e104686a859e3"
        ],
        "https://www.deloitte.com/us/en/alliances/workday.html": [
          "#swiper-wrapper-1021072ca1fd365254"
        ],
        "https://www.deloitte.com/us/en/industries/automotive/about.html": [
          "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
          "#swiper-wrapper-104ee4e565910f59ec"
        ],
        "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
          "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/consumer/about.html": [
          "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
          "#swiper-wrapper-7eab7df8ca239a92"
        ],
        "https://www.deloitte.com/us/en/industries/energy/about.html": [
          "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
          "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/government-public/about.html": [
          "#swiper-wrapper-dbd7e32595288c15"
        ],
        "https://www.deloitte.com/us/en/industries/health-care/about.html": [
          "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/industrial-construction/about.html": [
          "#swiper-wrapper-df6f74a71465f5b4"
        ],
        "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
          "#swiper-wrapper-b7b14be9ba3dc635"
        ],
        "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
          "#swiper-wrapper-92e426e5574acd67"
        ],
        "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html": [
          "#page-89716d474a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html": [
          "#swiper-wrapper-1f54e1106a10525fe6"
        ],
        "https://www.deloitte.com/us/en/industries/life-sciences/about.html": [
          "#swiper-wrapper-d2c67d10d9f193809"
        ],
        "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
          "#swiper-wrapper-696c6c034e3c3c33"
        ],
        "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
          "#swiper-wrapper-f38d25143f2aa2bb"
        ],
        "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
          "#swiper-wrapper-26c901b104ae1ef7e"
        ],
        "https://www.deloitte.com/us/en/industries/retail/about.html": [
          "#swiper-wrapper-2c9d41ef8a454732"
        ],
        "https://www.deloitte.com/us/en/industries/technology/about.html": [
          "#swiper-wrapper-107366890b0e63fb5"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about.html": [
          "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
          "#swiper-wrapper-b3a79fcef68c059a"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
          "#swiper-wrapper-d312db61025fc694d"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
          "#swiper-wrapper-7fbf994b384fb96a"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
          "#swiper-wrapper-a8833aa8e3d25bb0"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
          "#swiper-wrapper-5e01023e278d12979"
        ],
        "https://www.deloitte.com/us/en/industries/transportation/about.html": [
          "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/issues/generative-ai.html": [
          "#swiper-wrapper-fd434b44c8ec3643"
        ],
        "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
          "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(19)"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html": [
          "#page-35864f4e13 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html": [
          "#swiper-wrapper-1de752c5f7efa19b"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
          "#page-488248d2d1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html": [
          "#page-f2eddcd73b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ],
        "https://www.deloitte.com/us/en/services/audit/services/audit.html": [
          "#swiper-wrapper-172af0281078b306a"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
          "#swiper-wrapper-4ab95a336da07933"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
          "#swiper-wrapper-96101f4955b2e42ed"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
          "#swiper-wrapper-25552444e842efa5"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
          "#swiper-wrapper-63282b5a99d37105"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
          "#swiper-wrapper-8cf8e107f8cc2f749"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
          "#page-6617c79a32 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
          "#swiper-wrapper-7d830f132112a56f"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
          "#swiper-wrapper-72895c821b0f5b2f"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html": [
          "#swiper-wrapper-c5154106605adc1aa"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
          "#swiper-wrapper-243f23de2c6180af"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
          "#swiper-wrapper-73c6e124230dfd38"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
          "#swiper-wrapper-fa58deaa17ea7429"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html": [
          "#swiper-wrapper-24fccf16f104ebb8"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
          "#swiper-wrapper-601d155681f5bfbb"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
          "#swiper-wrapper-35a62d9b99355e8a"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
          "#swiper-wrapper-be834a1f55cb5fc6"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
          "#swiper-wrapper-eaa69485c8243445"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html": [
          "#swiper-wrapper-16a3ba9aeac101b36"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
          "#swiper-wrapper-8ca2f583e89f10a4d"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
          "#swiper-wrapper-0addae17b992816b"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html": [
          "#swiper-wrapper-3c9657c3b4840f43"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html": [
          "#swiper-wrapper-2e51efa9b4957681"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
          "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
          "#swiper-wrapper-b6caef107d7ac52f5"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
          "#swiper-wrapper-43f9bfc10d4ea50e7"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html": [
          "#swiper-wrapper-55115ce131a5d3fc"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
          "#swiper-wrapper-7f6d1d266d55b2a5"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
          "#page-ccd12de210 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html": [
          "#swiper-wrapper-64d92d5f3e9d62a5"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
          "#swiper-wrapper-0360c043abb51758"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
          "#swiper-wrapper-37a98fd7d6107effc"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
          "#swiper-wrapper-99de94b4d6c3a3c1"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html": [
          "#swiper-wrapper-d97c7bfd3366354b"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html": [
          "#swiper-wrapper-4e43e89c1fd64b77"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
          "#swiper-wrapper-9a6ef9cf5767b7105"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html": [
          "#swiper-wrapper-e2a4f48cda653a56"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/international-tax.html": [
          "#swiper-wrapper-da5fa5a4949410a7"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
          "#page-95247addbd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html": [
          "#swiper-wrapper-746515abc542cacc"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html": [
          "#swiper-wrapper-143381995bc164d10"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html": [
          "#swiper-wrapper-0c95494a3cdaf2b4"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
          "#swiper-wrapper-8bd2cc6a42d5ac4c"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html": [
          "#swiper-wrapper-d29c02aca0e0e348"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html": [
          "#swiper-wrapper-290e045d698d1b19"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
          "#swiper-wrapper-2e271c7aa5697c31"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
          "#swiper-wrapper-357ff6356f9107fd"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
          "#swiper-wrapper-7f18a4c2210ca7ec1"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
          "#page-a3e5038866 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
          "#swiper-wrapper-ea514e657f80faa3"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
          "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
          "#swiper-wrapper-8c10ab8cb9597476c"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
          "#swiper-wrapper-10e191f08176282e8"
        ],
        "https://www.deloitte.com/us/en/alliances.html": [
          "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.pt-10.pt-mob-5.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div"
        ],
        "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
          "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(23) > div > div"
        ]
      }
    },
    {
      "name": "accordion-expand",
      "instances": [
        "div.accordionv3.cmp-accordion-v3:not(.cmp-layout-container--hide):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/alliances/aws.html": [
          "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-layout-container--show.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
          "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.cmp-layout-container--mosaic-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(12)"
        ],
        "https://www.deloitte.com/us/en/careers/alumni.html": [
          "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.no-padding-left-right.mb-10.mb-mob-5.cmp-accordion-v3--standard--has-circle.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
          "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.responsivegrid.mt-6.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.no-padding-left-right.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/student-careers.html": [
          "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.no-padding-left-right.mb-10.mb-mob-5.cmp-accordion-v3--standard--has-circle.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/transportation/about.html": [
          "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.dcom-theme2-13.pt-15.pt-mob-7.content-width-1400--with-padding--child.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
          "#page-fb7392b7e1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-layout-container--show.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
          "#page-7d1bde8e7a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
          "#case-studies > div > div.show-link.mt-4.cmp-mosaic-grid__external--link",
          "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12",
          "#page-c8a47762d8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.theme__secondary--light-gray-1.content-width-1400--with-padding--child.pt-10.pt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-promo-container__footer.aem-Grid.aem-Grid--12"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
          "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.mosaic-grid.cmp-mosaic-grid.pl-mob-0.pr-mob-0.theme__primary--light.content-width-1400--with-padding--child.theme__surface--accessible-teal.aem-GridColumn.aem-GridColumn--default--12.is-full-width > div > div.aem-Grid.aem-Grid--12.no-padding > div > div > div.show-link.mt-4",
          "#page-983edf9b09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
          "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-layout-container--show.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
          "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-layout-container--show.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
          "#page-5210318032 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mt-8.mt-mob-7.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.accordionv3.accordion.panelcontainer.cmp-accordion-v3.cmp-accordion-v3--standard.cmp-accordion-v3--standard--has-icon.cmp-accordion-v3--standard--has-circle.no-padding-left-right.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "cards-recognition",
      "instances": [
        "div.list-image:has(.cmp-list-image-v2):not(.cmp-layout-container--hide *)",
        "div.cmp-list-image-v2.aem-Grid:not(.list-image *):not(.cmp-layout-container--hide *)",
        "div.statistics.cmp-statistics:not(.theme__secondary--light-blue-1):not(.theme__secondary--light-teal-1):not(.theme__secondary--light-green-1):not(.cmp-layout-container--hide *)",
        "div.pull-quote.cmp-pull-quote:not(.cmp-carousel-scrollbar *):not(.cmp-layout-container--hide *)",
        "div.cmp-container.cmp-container--locations:not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/alliances/aws.html": [
          "#page-04bcc74b10 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.dcom-theme2-11.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.list-image.cmp-list-image-v2--left-svg-with-right-content.cmp-list-image-v2--link-with-chevron--center-aligned.mb-10.mb-mob-5.content-width-1400--with-padding--child.full-bleed.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/google.html": [
          "#page-f821a1725c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.dcom-theme2-11.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.list-image.cmp-list-image-v2--left-svg-with-right-content.cmp-list-image-v2--link-with-chevron--center-aligned.mb-10.mb-mob-5.content-width-1400--with-padding--child.full-bleed.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/alliances/salesforce.html": [
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.dcom-theme2-11.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.list-image.cmp-list-image-v2--left-svg-with-right-content.cmp-list-image-v2--link-with-chevron--center-aligned.mb-10.mb-mob-5.content-width-1400--with-padding--child.full-bleed.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/alumni.html": [
          "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pt-10.pb-10.pt-mob-5.pb-mob-5.mb-0.mb-mob-0.aem-GridColumn.aem-GridColumn--default--12 > div > div.container.responsivegrid.cmp-container--2-col-text-mosaic.content-width-1400--with-padding.aem-GridColumn.aem-GridColumn--default--12",
          "#page-330ec532e3 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div:nth-child(8)"
        ],
        "https://www.deloitte.com/us/en/careers/career-pathways.html": [
          "#page-3ed2676004 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.display-flex.cmp-container__sectional-wrapper.cmp-container--locations.pt-10.pt-mob-5.pb-10.pb-mob-5.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/deloitte-life/awards-and-recognition.html": [
          "#page-3c1acac9fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-700--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.mt-6.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(24)"
        ],
        "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
          "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.responsivegrid.mt-6.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(3)",
          "#page-f44b7c12b1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div.responsivegrid.mt-6.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(4)"
        ],
        "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
          "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div.promocontainerv2.cmp-carousel-scrollbar.cmp-carousel-scrollbar--no-padding.cmp-carousel-scrollbar__download.swiper.no-padding-left-right.swiper__mobile--disabled.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2.swiper-unique-2.swiper-initialized.swiper-horizontal.swiper-backface-hidden",
          "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.container.responsivegrid.cmp-container.display-flex.cmp-container__sectional-wrapper.cmp-container--locations.pt-10.pt-mob-5.pb-10.pb-mob-5.content-width-1400--with-padding--child.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
          "#page-fe80c56114 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.list-image.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--column.cmp-list-image-v2--row.mb-8.mb-mob-7.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
          "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)"
        ],
        "https://www.deloitte.com/us/en/industries/consumer/about.html": [
          "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)"
        ],
        "https://www.deloitte.com/us/en/industries/insurance/about.html": [
          "#swiper-wrapper-d9f2788dc3a31d76"
        ],
        "https://www.deloitte.com/us/en/industries/retail/about.html": [
          "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)"
        ],
        "https://www.deloitte.com/us/en/industries/transportation/about.html": [
          "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)",
          "#about"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
          "#swiper-wrapper-dc92e47fdf9e5116"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
          "#list-image-v2-69500415 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
          "#list-image-v2-cc80cb1 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
          "#list-image-v2-8a464d5e > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
          "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-mob-5.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12",
          "#list-image-v2-acc90b05 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2",
          "#page-021a49975f > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.no-float.cmp-layout-container--show.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
          "#list-image-v2-28e00bc5 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1.cmp-list-image-v2--left-aligned"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html": [
          "#list-image-v2-4ce3f422 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
          "#list-image-v2-31e178a8 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
          "#list-image-v2-607ca01c > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
          "#swiper-wrapper-d5c1ad0383da7c75"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
          "#list-image-v2-79f9391c > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
          "#list-image-v2-fb8c5c46 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
          "#swiper-wrapper-cd04a68d48cd57ad"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
          "#list-image-v2-6212b68 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
          "#list-image-v2-52a8966f > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--column-with-logo-link"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
          "#list-image-v2-ebeedc16 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2",
          "#page-b1f167d017 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(18)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
          "#list-image-v2-e8abdcef > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
          "#list-image-v2-196ca506 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
          "#list-image-v2-e6a66f34 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1",
          "#list-image-v2-780ff56b > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2.cmp-list-image-v2--left-aligned"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
          "#list-image-v2-b15b0a22 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio1-1",
          "#list-image-v2-1ec3e728 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2.cmp-list-image-v2--left-aligned"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html": [
          "#swiper-wrapper-c11046dee96d2c6c1"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html": [
          "#swiper-wrapper-0b97242cabf110c6a"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
          "#accolade",
          "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme3-13.no-float.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
          "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
          "#difference"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
          "#difference"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
          "#difference"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
          "#page-c6c9489944 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
          "#page-e148dc5c83 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.no-float.cmp-layout-container--show.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
          "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.no-float.cmp-layout-container--show.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.list-image.cmp-list-image-v2--left-svg-with-right-content.cmp-list-image-v2--link-with-chevron--center-aligned.mb-10.mb-mob-5.content-width-1400--with-padding--child.full-bleed.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/about.html": [
          "#expanding-image-v1-6737c008 > div.cmp-expanding-img__content-section"
        ],
        "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
          "#list-image-v2-22fe5d7c > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--ratio3-2"
        ]
      }
    },
    {
      "name": "cards-video",
      "instances": [
        "div.playlist-wrapper"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/alliances/google.html": [
          "#video-d9f59415 > div > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12 > div > div > div > div > div.playlist-wrapper"
        ],
        "https://www.deloitte.com/us/en/alliances/workday.html": [
          "#video > div.cmp-video__container-video.dynamic-media-player.cmp-video-16-9.no-padding.aem-GridColumn.aem-GridColumn--default--9.aem-GridColumn--tablet--12.aem-GridColumn--phone--12 > div > div > div > div > div.playlist-wrapper"
        ],
        "https://www.deloitte.com/us/en/careers/student-careers.html": [
          "#videos > div > div > div > div > div > div.playlist-wrapper"
        ]
      }
    },
    {
      "name": "carousel-stories",
      "instances": [
        "div.dual-animation-slider:not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/alliances/google.html": [
          "#e374fb5b"
        ],
        "https://www.deloitte.com/us/en/alliances/oracle.html": [
          "#dual-animation-slider-v1-5d12f554"
        ],
        "https://www.deloitte.com/us/en/alliances/salesforce.html": [
          "#page-a44f9b0da0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pt-10.pb-10.pt-mob-5.pb-mob-5.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0.cmp-dual-slider-1"
        ],
        "https://www.deloitte.com/us/en/alliances/servicenow.html": [
          "#a337a0f9"
        ],
        "https://www.deloitte.com/us/en/alliances/workday.html": [
          "#\\37 69f0b50"
        ],
        "https://www.deloitte.com/us/en/industries/automotive/about.html": [
          "#page-127b7f7c5e > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
          "#dual-animation-slider-v1-2577afd4"
        ],
        "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
          "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mt-10.mt-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
        ],
        "https://www.deloitte.com/us/en/industries/consumer/about.html": [
          "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ],
        "https://www.deloitte.com/us/en/industries/energy/about.html": [
          "#page-18082646a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ],
        "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
          "#\\37 b0d6195"
        ],
        "https://www.deloitte.com/us/en/industries/health-care/about.html": [
          "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0",
          "#page-90d34d02cf > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ],
        "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
          "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
        ],
        "https://www.deloitte.com/us/en/industries/insurance/about.html": [
          "#\\37 c3cfed6"
        ],
        "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
          "#dual-animation-slider-v1-d989c6ba"
        ],
        "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
          "#dual-animation-slider-v1-9513a4f1"
        ],
        "https://www.deloitte.com/us/en/industries/retail/about.html": [
          "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.content-width-1400--with-padding--child.mt-10.mt-mob-5.overflow-hidden.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ],
        "https://www.deloitte.com/us/en/industries/technology/about.html": [
          "#page-2cf7275e61 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mb-10.mb-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-1"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about.html": [
          "#page-86e61e6144 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mb-10.mb-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
          "#page-57aeb715ae > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mb-10.mb-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
          "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mt-10.mt-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
          "#page-565a6d6749 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mt-10.mt-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
          "#page-6d57462730 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mb-10.mb-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
        ],
        "https://www.deloitte.com/us/en/industries/transportation/about.html": [
          "#page-a8abd2a205 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.dual-slider-v2.cmp-dual-slider-v2.content-width-1400--with-padding.mt-10.mt-mob-5.cmp-dual-slider-v2__video--no-padding.overflow-hidden.cmp-dual-slider-v2__with-video.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-v2-0"
        ],
        "https://www.deloitte.com/us/en/issues/generative-ai.html": [
          "#dual-animation-slider-v1-aea8d3f4"
        ],
        "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
          "#dual-animation-slider-v1-acc727fc"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
          "#ba2bbb5d"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
          "#\\37 1fdb0aa"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
          "#\\39 3975320"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
          "#dual-animation-slider-v1-614ad791"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
          "#\\32 21193ce"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
          "#cefc23f7"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
          "#dual-animation-slider-v1-9fd985ab"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
          "#dual-animation-slider-v1-41c43ea7"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
          "#\\39 65c1d81"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
          "#dual-animation-slider-v1-e64682dc"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
          "#dual-animation-slider-v1-711f3f91"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
          "#page-fa7aaa3a34 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.cmp-layout-container--show.mt-8.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
          "#dual-animation-slider-v1-dc639ba8"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
          "#page-75cf99949c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-8.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
          "#dual-animation-slider-v1-a07050c1"
        ],
        "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
          "#page-64a5182acc > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.pl-mob-0.pt-10.pt-mob-5.pb-10.pb-mob-5.mb-10.mb-mob-5.overflow-hidden.dcom-theme2-11.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-interactive-container__content"
        ],
        "https://www.deloitte.com/us/en/alliances.html": [
          "#page-3634315a09 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mb-10.mb-mob-5.content-width-1400--with-padding--child.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12 > div > div.dual-animation-slider.container.responsivegrid.cmp-dual-slider.cmp-dual-slider__with-video.cmp-dual-slider--controls--mb-0.cmp-dual-slider__video--no-padding.aem-GridColumn.aem-GridColumn--default--12.cmp-dual-slider-0"
        ]
      }
    },
    {
      "name": "hero-promo",
      "instances": [
        "div.responsivegrid:not(div.breadcrumb-language-container + div):not(div.breadcrumb-language-container + div + div) > div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/alliances/workday.html": [
          "#page-de98a92a35 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.mb-10.mb-mob-5.medium.cmp-cta__bg-gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/careers.html": [
          "#page-31a639e561 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.cmp-cta__translucent-35.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
          "#page-9a046e73fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.no-padding.cmp-cta__bg-img.cmp-cta__bg-img--hero.full-bleed.large.cmp-cta__bg-gradient--dark.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
          "#page-82050058ba > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
          "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div:nth-child(1)"
        ],
        "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
          "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div.responsivegrid.cmp-layout-container--show.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
          "#page-d1aea7ab94 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
          "#page-57aeb715ae > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
          "#page-963279bc71 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14) > div > div:nth-child(1)"
        ],
        "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
          "#page-6d57462730 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(14)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
          "#page-1e46a03362 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
          "#page-90778cd9ed > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
          "#page-fdbf471b68 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
          "#page-be60999a0b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
          "#page-6e4335382a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
          "#page-5210318032 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
          "#page-7f561c85f8 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(22)"
        ]
      }
    },
    {
      "name": "carousel-quote",
      "instances": [
        "div.cmp-carousel-scrollbar.swiper:not(.promocontainerv2):not(.cmp-interactive-container__content *):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/careers/internships.html": [
          "#page-92006b9b2c > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-810--with-padding.display-flex.pt-10.pt-mob-5.responsiveGrid-directChild--fullWidth.aem-GridColumn.aem-GridColumn--default--12 > div > div.infogram.cmp-infogram.cmp-infogram__standard--v2.no-padding.mb-10.mb-mob-5.aem-GridColumn.aem-GridColumn--default--12.cmp-infogram__no-outline"
        ],
        "https://www.deloitte.com/us/en/careers/student-careers.html": [
          "#page-234a95cac6 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div:nth-child(2) > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(10)"
        ],
        "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
          "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div"
        ],
        "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
          "#page-12c8ebbf06 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div > div > div"
        ],
        "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
          "#page-85a5379641 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(18) > div > div > div > div"
        ]
      }
    },
    {
      "name": "tabs-category",
      "instances": [
        "div.cmp-tabs:has(div.cmp-tabs__tablist):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
          "#our-people > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
        ],
        "https://www.deloitte.com/us/en/offices.html": [
          "#filterBarv2"
        ],
        "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
          "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(15)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
          "#services > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
          "#\\35 760d3a1 > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
          "#\\32 3741215 > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
        ],
        "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
          "#a1953953 > div.cmp-tabs__tablist.cmp-tabs__tablist--horizontal.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--8.aem-GridColumn--phone--12"
        ]
      }
    },
    {
      "name": "table-data",
      "instances": [
        "table.cmp-table"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/dbriefs-webcasts/dbriefs-cpe-information.html": [
          "#page-5ca69fef42 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.responsivegrid.cmp-container--2-col-text-mosaic.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--7 > div > div.responsive-table.cmp-table-black.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12 > section > table"
        ]
      }
    },
    {
      "name": "cards-event",
      "instances": [
        "div.cmp-event-details__card-wrapper",
        "df-event-details"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html": [
          "#filterV2 > df-filter-page > df-event-details > div > div > div"
        ],
        "https://www.deloitte.com/us/en/events.html": [
          "#filterV2 > df-filter-page > df-event-details"
        ]
      }
    },
    {
      "name": "ev-banner",
      "instances": [
        "df-filter-bar:not(df-filter-page *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/events.html": [
          "#filterBarv2"
        ],
        "https://www.deloitte.com/us/en/offices.html": [
          "#container-v2-13221e99 > div > div:nth-child(1)"
        ],
        "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
          "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(8)"
        ],
        "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
          "#filterBarv2"
        ]
      }
    },
    {
      "name": "key-figures",
      "instances": [
        "div.statistics.cmp-statistics:is(.theme__secondary--light-blue-1, .theme__secondary--light-teal-1, .theme__secondary--light-green-1):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
          "#page-51fa3058a1 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme4-3.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
        ],
        "https://www.deloitte.com/us/en/industries/consumer/about.html": [
          "#page-d5220683fb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(13) > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
        ],
        "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
          "#page-54e20f1e33 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme4-3.aem-GridColumn.aem-GridColumn--default--12 > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
        ],
        "https://www.deloitte.com/us/en/industries/retail/about.html": [
          "#page-d2a805a40b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(13) > div > div > div.cmp-statistics__wrapper.cmp-statistics__cards.cmp-statistics-cards--multi-column"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
          "#promo-container--727a280a > div > div > div > div:nth-child(1)"
        ]
      }
    },
    {
      "name": "columns-text",
      "instances": [
        "div.cta.cmp-cta__banner.cmp-cta__banner--white",
        "div.card-reveal-promo"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/issues/generative-ai.html": [
          "#promo-container--9f33fe04 > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-promo-container__content-item > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/products/converge.html": [
          "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7) > div > div:nth-child(4)"
        ],
        "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
          "#page-cada23f5c4 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.mt-10.mt-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.container.responsivegrid.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/about.html": [
          "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(4)",
          "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(7)"
        ],
        "https://www.deloitte.com/us/en/alliances.html": [
          "#aeed58ef > div > div > div > div.cmp-cta__button-container.cmp-cta__button-container--auto-width.pl-mob-1.pr-mob-1"
        ]
      }
    },
    {
      "name": "cards-highlight",
      "instances": [
        "div.promocontainerv2.cmp-promo-container:has(> .cmp-promo-container--multiple-rows):not(.cmp-layout-container--hide *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/products/converge.html": [
          "#page-095caa528b > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding--child.pb-10.pb-mob-5.aem-GridColumn.aem-GridColumn--default--12 > div > div.promocontainerv2.cmp-promo-container.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.aem-GridColumn--offset--phone--0.aem-GridColumn.aem-GridColumn--default--12.promocontainerv2-filter-id-2"
        ]
      }
    },
    {
      "name": "cards-link",
      "instances": [],
      "pageInstances": {
        "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html": [
          "#page-35864f4e13 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--tablet--12.aem-Grid--default--12.aem-Grid--phone--12 > div.responsivegrid.content-width-1400--with-padding.no-padding-mobile.promocontainerv2--with-mobile-spacing.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-700--with-padding.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div:nth-child(8)"
        ]
      }
    },
    {
      "name": "video-playlist",
      "instances": [
        "div.video.cmp-video:has(.cmp-video__playlist)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
          "#page-d01c47eb62 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12)"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
          "#page-07a9a490c5 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(12) > div > div.video.cmp-video.cmp-video__modern.cmp-video__16-9.cmp-video__text-on-right.no-padding-left-right.mb-8.mb-mob-4.aem-GridColumn.aem-GridColumn--default--12.cmp-video__modern--desktop-layout"
        ],
        "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html": [
          "#page-fb89db45fd > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ]
      }
    },
    {
      "name": "ev-resources",
      "instances": [
        "div.cmp-list-image-v2--column-with-logo-link:not(.list-image *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
          "#list-image-v2-1283f000 > div.aem-Grid.aem-Grid--default--12.aem-Grid--tablet--12.aem-Grid--phone--12.cmp-list-image-v2.cmp-list-image-v2--column-with-logo-link"
        ],
        "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
          "#swiper-wrapper-ebfd2628a4d0d2dc"
        ]
      }
    },
    {
      "name": "columns-gallery",
      "instances": [
        "div.photo-collage"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/about.html": [
          "#page-73174c65eb > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.mb-15.mb-mob-7.aem-GridColumn.aem-GridColumn--default--12 > div > div.photo-collage.no-padding.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "page-hero",
      "name": "Page hero",
      "selector": [
        "div.breadcrumb-language-container ~ div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide)",
        "div.breadcrumb-language-container + div.responsivegrid:has(> div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide))",
        "div.breadcrumb-language-container + div + div.responsivegrid:has(> div.aem-Grid > div.cta.cmp-cta__bg-img--hero:not(.cmp-cta--hide))",
        "div.breadcrumb-language-container ~ div.responsivegrid:has(> div.aem-Grid > div.cmp-container__bg-image, > div.aem-Grid > div.cmp-container-hero__premium-initiatives)"
      ],
      "style": null,
      "blocks": [
        "hero-banner"
      ],
      "defaultContent": [
        "div.cmp-in-page-nav__section",
        "li.cmp-breadcrumbs__list-item",
        "div.cta.cmp-cta__bg-img--hero div.title-v2",
        "div.cta.cmp-cta__bg-img--hero div.element__secondary"
      ]
    },
    {
      "id": "light-teal-band",
      "name": "Light teal band (video / media highlight)",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme3-5, .dcom-theme3-11, .dcom-theme3-13):not(.cmp-layout-container--hide)"
      ],
      "style": "light-teal",
      "blocks": [
        "video-feature",
        "cards-video",
        "columns-media",
        "carousel-stories"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    },
    {
      "id": "after-light-teal-band",
      "name": "Content after the light teal band",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme3-5, .dcom-theme3-11, .dcom-theme3-13):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
      ],
      "style": null,
      "blocks": [
        "columns-media",
        "carousel-stories",
        "cards-tile",
        "cards-teaser"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    },
    {
      "id": "light-green-band",
      "name": "Light green band",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid.dcom-theme5-11:not(.cmp-layout-container--hide)"
      ],
      "style": "light-green",
      "blocks": [
        "columns-media",
        "video-feature",
        "cards-teaser"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    },
    {
      "id": "after-light-green-band",
      "name": "Content after the light green band",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid.dcom-theme5-11:not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
      ],
      "style": null,
      "blocks": [
        "columns-media",
        "cards-teaser",
        "cards-tile"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    },
    {
      "id": "bright-blue-band",
      "name": "Bright blue band",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid.dcom-theme4-3:not(.cmp-layout-container--hide)"
      ],
      "style": "bright-blue",
      "blocks": [
        "columns-media",
        "cards-teaser"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    },
    {
      "id": "after-bright-blue-band",
      "name": "Content after the bright blue band",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid.dcom-theme4-3:not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
      ],
      "style": null,
      "blocks": [
        "columns-media",
        "cards-teaser",
        "cards-tile"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    },
    {
      "id": "light-grey-band",
      "name": "Light grey band (our thinking / insights)",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide)"
      ],
      "style": "light-grey",
      "blocks": [
        "cards-teaser",
        "cards-tile",
        "hero-promo",
        "cards-recognition",
        "key-figures",
        "carousel-stories",
        "columns-media"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container",
        "div.cmp-promo-container__header",
        "div.cmp-promo-container__footer"
      ]
    },
    {
      "id": "after-light-grey-band",
      "name": "Content after the light grey band",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
      ],
      "style": null,
      "blocks": [
        "columns-media",
        "cards-teaser",
        "cards-tile",
        "carousel-stories",
        "accordion-expand"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    },
    {
      "id": "light-grey-band-2",
      "name": "Second light grey band (explore / related)",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo)) ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide)"
      ],
      "style": "light-grey",
      "blocks": [
        "cards-teaser",
        "cards-tile",
        "hero-promo",
        "columns-media"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container",
        "div.cmp-promo-container__header"
      ]
    },
    {
      "id": "after-light-grey-band-2",
      "name": "Content after the second light grey band",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo)) ~ div.responsivegrid:is(.dcom-theme2-13, .dcom-theme2-11):not(.cmp-layout-container--hide) ~ div:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):not(:has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo))"
      ],
      "style": null,
      "blocks": [
        "columns-media",
        "cards-teaser"
      ],
      "defaultContent": [
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    },
    {
      "id": "contact",
      "name": "Get in touch / contacts",
      "selector": [
        "div.breadcrumb-language-container ~ div.responsivegrid:not(.dcom-theme2-13):not(.dcom-theme2-11):not(.dcom-theme3-5):not(.dcom-theme3-11):not(.dcom-theme3-13):not(.dcom-theme5-11):not(.dcom-theme4-3):not(.cmp-layout-container--hide):has(div.promocontainerv2.cmp-carousel-scrollbar__profile-promo, div.profilepromo.cmp-profile-promo)"
      ],
      "style": null,
      "blocks": [
        "cards-contact"
      ],
      "defaultContent": [
        "div.cmp-meet-author",
        "div.title-v2",
        "div.subtitle-v2",
        "div.text-v2",
        "div.element__secondary",
        "div.cmp-cta__button-container"
      ]
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/us/en/about/articles/shared-values.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/about/governance/network-brand-alliances.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/about/recognition/news.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "#modal-cta-1d68afda0"
    ],
    "https://www.deloitte.com/us/en/about/sponsorships.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/about/story/facts-and-figures.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/alliances/aws.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_267554640 > div:nth-child(7) > div:nth-child(13)",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "#dynamicmedia_267554640 > div:nth-child(8)",
      "#dynamicmedia_267554640 > div:nth-child(8)",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1f1af7180",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0757e7791",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3893a63b2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--95d40dcd0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--aab212431",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f97aaa1b2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b4f00fdf3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4bb104834",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--041143895",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-f4c00da0"
    ],
    "https://www.deloitte.com/us/en/alliances/deloitte-alliances.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/alliances/google.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_99182400 > div:nth-child(7) > div:nth-child(13)",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "#dynamicmedia_99182400 > div:nth-child(8)",
      "#dynamicmedia_99182400 > div:nth-child(8)",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d171a5e90",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--96909e921",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8b076a322",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2941e7283",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7cf788da0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--39fe24101",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2f4fcef72",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5e0954953",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9104d6ec0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c1cf46c31",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "#modal-cta-998b13470"
    ],
    "https://www.deloitte.com/us/en/alliances/oracle.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--103b4dbd0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a0631cc81",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8009a47f2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--382405fb3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8612aa3c4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9ab904895",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--741b76976",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c0787e957",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--102b74d18",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--081479959",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cf9747a410",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--40b7e63f11",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--265a30d112",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--70377b3613",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--dec95c0514",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0e9c5e7515",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/alliances/salesforce.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "#modal-cta-1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b573f7a00",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e5e737441",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5d9267f92",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a7cb9b1b3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5dd46e774",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bd318e005",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ae2ed2000",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c37af2621",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6c52be642",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--878bd6b93",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--601fa7574",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/alliances/servicenow.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-d1ddc3c80",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c8466cff0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8a54571d1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4acb982d2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bc6596910",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--32b730df1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ea4320982",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6fb50c423",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--89126e354",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3dc5870d5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4cf6c20a6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--76f399077",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/alliances/workday.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_66219248 > div:nth-child(7) > div:nth-child(13)",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "#dynamicmedia_66219248 > div:nth-child(8)",
      "#dynamicmedia_66219248 > div:nth-child(8)",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-9186da3a0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--79972ba60",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--765b57821",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6b0824bb2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c66004123",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fecb35154",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6c1991725",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a54dd8950",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bdf3e6441",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d2ace3f22",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f01a59e93",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d851bace4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7661618e5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1d4e9c4c6",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/careers/alumni.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "#modal-cta-modal--b36d9c8e0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--af2228201",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--954d575c2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0ab616923",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/careers/career-pathways.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/careers/careers.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/careers/deloitte-life/awards-and-recognition.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/careers/deloitte-open-talent-faqs.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/careers/executive-jobs.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "#modal-cta-modal--14d8472a0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--474d001e1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--734053c42",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d6253c933",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/careers/experienced-professionals.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/careers/internships.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "div.QSIWebResponsiveShadowBox",
      "div.QSIWebResponsive-creative-container-fade",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/careers/life-at-deloitte.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/careers/student-careers.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.cmp-button__modal",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "#modal-cta-1"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/dbriefs-cpe-information.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/elite-hrci-recertification-credit-information.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/forgot-to-request-cpe-for-a-webcast.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/upcoming-webcasts.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "#contactform",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/dbriefs-webcasts/webcast-help.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/events.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/industries.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/industries/automotive/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/banking-capital-markets/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#subscriptionform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8e1250de0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1c8ee3fb1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--939cee4a2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ad67a2e03",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fe5314734",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--621b024c5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--35d292d30",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d2208c621",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--30e8424d2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9fec13013",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d1c3b5b14",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2e52a03e5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ca780b3a6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--810132b47",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ef8025d08",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e4bd326f9",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6d5c457d10",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/consumer-products/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c8f263220",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f39dbb6b1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--28e166d72",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c58193ff3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c88aae1c0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--148dbe4a1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/consumer/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--90cb86170",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6ad14f6d1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c4dfd3ef2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--96168a113",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cd6db85d4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f40fe0990",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0c9d16fa1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0da6c5c42",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--be4df9473",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1a77aea74",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/industries/energy-chemicals/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/energy/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/financial-services/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#subscriptionform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f863aac50",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3f4a71191",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7da6f37e2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9b8702093",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/industries/government-public/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "div.QSIWebResponsiveShadowBox",
      "div.QSIWebResponsive-creative-container-fade",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/health-care/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/industrial-construction/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/industry-advantage-business-transformation.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d90c73ee0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fc893ac81",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--45139f6e2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b846dfd93",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9a3b91eb4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c89362bc5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "#contactform",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/industries/insurance/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#subscriptionform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5f9756080",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--517ae2261",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6f98b91e2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f51a74483",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--dc30f0f40",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c6e31a5a1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d97c91d92",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--81cc69e93",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--dd013e7b4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--730d0d5e5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c58ea7bd6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/investment-management/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#subscriptionform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4d8358ad0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8655e1f41",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f76ea0622",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--488eddc03",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--804a34894",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--298944f35",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--de73551d0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a3cc21951",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--482bf9972",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8ade07c93",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0b9ca34c4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cd82aa0e5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0ec70e036",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d472744e7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--697272268",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--28d6e33c9",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--29c038bb10",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/investment-management/about/private-equity.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/life-sciences-health-care/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fade85cc0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--704f15721",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--280ae1032",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a5ab6c2f3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3569fea94",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--dd1b46d85",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--41f743216",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5533a61a7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fc61a2408",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--54b8c3319",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fba65b9910",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--25be7e8f11",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/life-sciences/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--53da62e00",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8b97fb591",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f273b09d2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9d8a5cc73",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a93ff6fd4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--50d45f885",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a5347e886",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--029304f17",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/mining-metals/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "div.QSIWebResponsiveShadowBox",
      "div.QSIWebResponsive-creative-container-fade",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/industries/power-utilities-renewables/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/real-estate/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#subscriptionform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b2ccf2750",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d4b0b2f61",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ad78b8fa2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--864598bd3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--52821c1c4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4b8a5e3b5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2f7fa1080",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f5238bde1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d16c99752",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f9e2bce63",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--dbab16e14",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--653f8f185",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cf4c66ba6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/retail/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2c264b2a0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d82b478e1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b03961812",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--17f84d7b3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e4b1c0c64",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c10b35bb5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--98a65fc30",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b43fab841",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ffd7e1262",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/technology/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--03b2d2f60",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--33bf3eff1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--41ba26062",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/tmt/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a79cb8810",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f032c7931",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f8aad2df2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--77589a953",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c7eaed4b4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d28d9b695",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--42b17d476",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0a1f7b8d7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5ad524878",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7aa0de919",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--17e8c13c10",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--04a4f17f11",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/tmt/about/interactive-gaming.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--90f3d4940",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ade60c691",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--26c7a6c22",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4814179c3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9062a36a4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2fa094a75",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/industries/tmt/about/media-entertainment.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d36284dd0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cbb6db941",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f42070502",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--435d33403",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9366efb24",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c976965e5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/industries/tmt/about/semiconductor-industry.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/tmt/about/sports-industry.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--59471f110",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--791588561",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7f2f9d212",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b810239a3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f54bc7f64",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4a955c115",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/industries/tmt/about/telecom-industry.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4869650d0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b558ccfe1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--667aa1a72",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/industries/transportation/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f6cac7b90",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9460bb3f1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a1a0e1bc2",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/issues/generative-ai.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/offices.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/our-thinking.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "#modal-cta-820ae1f70"
    ],
    "https://www.deloitte.com/us/en/products/converge.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "#modal-cta-1"
    ],
    "https://www.deloitte.com/us/en/products/mobility-advantage.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/audit-assurance/articles/transparency-report.html": [
      "div.cmp-sticky-bar__inner",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/audit-assurance/services/accounting-reporting-assurance.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-1415f01e0"
    ],
    "https://www.deloitte.com/us/en/services/audit-assurance/services/assurance.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b0004c8e0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5845a47b1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b2b719fe2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--284db1cb3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-5cbb75d0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contact-us",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/audit-assurance/services/internal-audit.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1fbc2fb20",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3d046c1d1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d6ffbc742",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5bc404be0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7daaa8891",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--98b9c7462",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4bf9b9cb3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contact-us",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/audit-assurance/services/specialized-assurance.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/audit/services/audit.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.responsivegrid.bodyresponsivegridcontainer > div:nth-child(2) > div:nth-child(12) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--476421a00",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0947d6231",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-297177fb0"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/ai-and-cybersecurity-solutions.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f27a63a10",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cffb69e31",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a90eeec52",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7ed2431f3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e8530c404",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f5e6b5635",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/artificial-intelligence-and-data.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
      "#dynamicmedia_27708642 > div:nth-child(7) > div:nth-child(13)",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "#dynamicmedia_27708642 > div:nth-child(8)",
      "#dynamicmedia_27708642 > div:nth-child(8)",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/cloud-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a7c8d5b20",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0566fc181",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--09025e062",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6d5b2b783",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1a71c4bd4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8dcf0dc55",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/cyber-defense-resilience.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--99644d480",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6ec3979c1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f8dba1cd2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cb66689e3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/cyber-strategy-transformation.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a12f62ec0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7b7cecdf1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8ce6c4a82",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d439731c3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--371ddadf4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1f4b879a5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/cyber.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.no-show",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-managed-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0f007bb50",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5bc0bd1e1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0f85129a2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6f2670d93",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b6efb5e64",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c102f34b5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/cybersecurity-platformization.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.no-show",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/digital-trust-and-privacy.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.no-show",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--87a680d30",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7c085cca1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2542e4142",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--249dbcc43",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--986a4bdf4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/emerging-erp-solutions.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8e0be5a90",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ebb38cbc1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3c87f5992",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3eaf48413",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--de2887c10",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5220660c1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f0a3b80d2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/engineering-ai-data.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/engineering.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--af4b06920",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--935a067e1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b3b1c5c52",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--776e5ca43",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1eb66bdf0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--eb068c161",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e1a97e1d2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/enterprise-security.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--708c49c70",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7a59f34a1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--de8da6402",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d53a4c263",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b17a8e344",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/enterprise-technology-performance.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/forensic-discovery-financial-crime.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-11445d760"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/hr-strategy-technology.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.no-show",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c48fadd50",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0a67a24e1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--dc011e7b2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--17ee859e3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2ff632844",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--86ec7e365",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-693abaca0",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/human-capital.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/infrastructure-real-estate.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/insights-innovation-operate.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bf4935de0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--dafb16b61",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--98f526212",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6d6178f63",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b0a939754",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bc820db45",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/managed-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--569b2b280",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e648d9d11",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--db5ca4502",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ca19d8d63",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7b6f7e054",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--03aaeb965",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d29ce0876",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--29e510a27",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1fbe20200",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7ca683b61",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5ce5684f2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a17719753",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--714b6ce94",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cdd878035",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0f4578a80",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1c9291ce1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f0a354262",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4e1d5c8e3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--aab83f354",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--006f6e515",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--169c5eef6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d61e43d37",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--97b6629d0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5fcac5031",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1ae8db332",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ff121afc3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6f7be97c4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9588a1015",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--192433f36",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--76eaa87d7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--aa4ae0320",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--08cf71941",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--684fe7412",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1e80744c3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--308c97814",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--86f395255",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4c4d689e6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--51d8ce770",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5deef2a41",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3033f0872",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--31a53bce3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e253b5be4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--084c1d6b5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b2782a6a6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--77cfe29c7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--93d90d290",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fda1745d1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c9f0652f2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d22cbcc33",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--402bb8894",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bd12b8f55",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--18e74df06",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3497d73b7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d2c69cad0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ea417f8e1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6ec51d6a2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f20d4d3c3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bf2fdd614",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0312a4c65",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1f3e7be50",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ddc21fec1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5fadf4252",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fb4adee93",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c64843574",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--76e3c4da0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--00271fbe1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--faf471612",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7b68bf873",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--eb21d2f54",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--86f529525",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ccadfab66",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8284a3c30",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c5da90801",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--216054d72",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cb0a87453",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--32ec77e94",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--82f5814a5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--577c32f56",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6e62787f7",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/mergers-acquisitions.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--431395c50",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--785fa6691",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b76efdd82",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bec143a53",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/operations-industry-domain-solutions.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c69eff1a0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fe3a36e81",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0e6a32ff2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f4316c683",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--346c33b04",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9a4e1caf5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9558eca96",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--efac2a417",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c5e046c58",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--50c818ca9",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e505f00610",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6934703811",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/organization-workforce-change.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d0752c580",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--945ae1391",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8eab64a42",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f73bfb553",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f448bd544",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-666d13430",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-693abaca0",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/regulatory-financial-risk.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4613dd420",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--116ed1da1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-43cb1c030"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/restructuring-turnaround-cost-transformation.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ea4d48cb0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e30ac4501",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-18f1705b0"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/risk-regulatory-forensic.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--59ee30290",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d23effea1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3162a4912",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--57a24fef3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/sap.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f1cb25c30",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2e997e4f1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8354565e2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f6abff1a3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--88237f2c4",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/strategy-business-design.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal.no-show",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--375db74b0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e2a40b7d1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b54c55a32",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--54ded0573",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/strategy-transactions.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d7be6a4a0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d959d72e1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--adbca0da2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/supply-chain-network-operations.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b54661100",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--946910621",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f8c5eff12",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--740f84a43",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--41aabd9f4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7317d38c5",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/sustainability.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--352e78070",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--09a0f78f1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/consulting/services/valuation-modeling.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f9a1116c0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a08003751",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/business-process-solutions.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e95c3c080",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ce69a48c1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/business-tax.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cdd4616a0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c600ddfc1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d6d2afc22",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3f4fb7333",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a4ffc85c4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8220c2b55",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--aa1b4a846",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--db2b3fca7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--79ee0c8d8",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--45f61e2b0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9d8823fb1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--152cf94c2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--157dffc43",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8004a0ac4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4962f0885",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3b7b23656",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2eec530e7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ac606db28",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--01aaf3399",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/direct-tax.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--236470c00",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2379f8b91",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--293490c72",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--47432fff3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9224f2bb4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1c6add4a5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--579f5abc6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/ges-mobility.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/ges-reward.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/global-employer-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--53bb52ab0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a59110a51",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/indirect-tax.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "div.QSIWebResponsiveShadowBox",
      "div.QSIWebResponsive-creative-container-fade",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5ab883270",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e8edbbf51",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e61e15832",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--48c9ba383",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--bf29a8334",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/international-tax.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--db38748d0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f3d478361",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0c6219b12",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--197277193",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b363acd84",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fe6d66d35",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--264f1af56",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ab07d4fc7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6726c2208",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0000dc809",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4c1c7bb710",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--efa90cda11",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--098ccad012",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--05c17fbb13",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/legal-business.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ccd6becf0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9d662ef61",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f25259e32",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--be6c7d563",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/legal-entity-management-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/m-and-a-tax-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5594abe50",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--aaab58f41",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--20b379422",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--094d2f573",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a86de6c24",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/multistate-tax.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--dcdcac330",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5bd70a571",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a51e53b42",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--66f3cf1b3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a7eaa2b24",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d843262f5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8ea74e4b6",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ef8984c27",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--db80cecd8",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0c22c9989",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--58464d2c10",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/national-federal-tax-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3a761f7f0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a1ed6c521",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--95d62cca2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ea1da3f93",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a41c2b644",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/technology-consulting.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/transfer-pricing.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/unlocking-value-contract-lifecycle-management.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal.no-show",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/services/tax/services/washington-national-tax.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2c1346300",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--a83b15d91",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--86f8db962",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4a1afcc23",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5ba04cfb4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--f475b6e55",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--abb24c276",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cd37e8b57",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c7fa379a8",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--e07ba3249",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--aa55363310",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--86369f6111",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--953ddf4312",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--96148b0913",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/blockchain-digital-assets.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0745351f0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9c8c3f181",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cab2bfc62",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0f40bd733",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--12dddbeb4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--750f68715",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8b46a7c96",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--aa55eafe7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9aa691140",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--85df86bb1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5bf4df9d2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--785d05933",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8159112a4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--439791220",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--113212b01",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--70de51ab2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--904aad1b3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#subscriptionform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/finance.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c3dff3200",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--0d4d287c1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d0537b132",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7612b7bb3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/infrastructure.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--44b8f5500",
      "#modal-cta-modal--dae14ef81",
      "#modal-cta-modal--1c5f51402",
      "#modal-cta-modal--ce59c9d23",
      "#modal-cta-modal--8a90799a4",
      "#modal-cta-modal--d9d02b845",
      "#modal-cta-modal--72ea75146",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/mergers-acquisitions-restructuring-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--12c9fcec0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--de8769d11",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--28c22c852",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cf90ba313",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--16cdfd6e4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/private-equity-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "div.QSIWebResponsiveShadowBox",
      "div.QSIWebResponsive-creative-container-fade",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/mergers-acquisitions/services/sustainable-infrastructure-m-and-a-strategy.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--fa0fea2a0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--38f658cb1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--d0d960522",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ed182e333",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--90395e6b4",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cebb4c2d0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b8d9b31d1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--ab649cfe2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7a4b28a73",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1f6955304",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b95774d75",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1e7f58d66",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c3c534ad7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--186f94668",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--66c6c33d0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7eea1b201",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--beffceb72",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--84e42a143",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/space.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--1dff2fec0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5b9ac5cd1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9d8a5cb02",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9afdc58e0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--16abea221",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--150977782",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--70ca968f3",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--7d264a8c4",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/sustainability.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--cd07a8910",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5deabc371",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--6ca491182",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--c85fdf3d0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--93ea1cbe1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0"
    ],
    "https://www.deloitte.com/us/en/what-we-do/capabilities/trade-tariffs-supply-chain.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4c11476a0",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--db52980e1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--803bbf802",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--9188b3483",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--3784c7784",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--328c677e5",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--8e35b6526",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--4e6a9aef7",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--b9f3639f8",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/what-we-do/case-studies-collection.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/about.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-playback-rate.vjs-menu-button",
      "div.vjs-chapters-button.vjs-menu-button",
      "div.vjs-descriptions-button.vjs-menu-button",
      "div.vjs-subs-caps-button.vjs-menu-button",
      "div.vjs-audio-button.vjs-menu-button",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/alliances.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#contactform",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-0",
      "div.modal.fade"
    ],
    "https://www.deloitte.com/us/en/services/deloitte-private/services/deloitte-private-company-services.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--914f19c00",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--2aa9ab4a1",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--5ad44c9d2",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "#modal-cta-modal--74698a553",
      "div.modal.fade"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'share-bar': shareBarParser,
  'cards-teaser': cardsTeaserParser,
  'cards-tile': cardsTileParser,
  'cards-news': cardsNewsParser,
  'embed-iframe': embedIframeParser,
  'columns-media': columnsMediaParser,
  'video-feature': videoFeatureParser,
  'cards-contact': cardsContactParser,
  'accordion-expand': accordionExpandParser,
  'cards-recognition': cardsRecognitionParser,
  'cards-video': cardsVideoParser,
  'carousel-stories': carouselStoriesParser,
  'hero-promo': heroPromoParser,
  'carousel-quote': carouselQuoteParser,
  'tabs-category': tabsCategoryParser,
  'table-data': tableDataParser,
  'cards-event': cardsEventParser,
  'ev-banner': evBannerParser,
  'key-figures': keyFiguresParser,
  'columns-text': columnsTextParser,
  'cards-highlight': cardsHighlightParser,
  'cards-link': cardsLinkParser,
  'video-playlist': videoPlaylistParser,
  'ev-resources': evResourcesParser,
  'columns-gallery': columnsGalleryParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
// dropHiddenTransformer removes the elements cleanup marked, once blocks are located.
const sectionTransformers = [dropHiddenTransformer, sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [cleanupTransformer, ...lateTransformers, ...correctionTransformers];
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
