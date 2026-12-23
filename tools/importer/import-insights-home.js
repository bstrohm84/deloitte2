/* eslint-disable */
/* global WebImporter */

import insIntroParser from './parsers/ins-intro.js';
import insightsMosaicParser from './parsers/insights-mosaic.js';
import cardsVideoParser from './parsers/cards-video.js';
import columnsTextParser from './parsers/columns-text.js';
import cardsRecognitionParser from './parsers/cards-recognition.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';
import insightsChromeTransformer from './transformers/deloitte-insights-chrome.js';

const PAGE_TEMPLATE = {
  "name": "insights-home",
  "urls": [
    "https://www.deloitte.com/global/en/insights.html",
    "https://www.deloitte.com/us/en/insights.html",
    "https://www.deloitte.com/us/en/insights/research-centers.html"
  ],
  "description": "Deloitte Insights front page: featured content mosaic, video cards, text columns and research tiles",
  "blocks": [
    {
      "name": "ins-intro",
      "instances": [
        "div.bodyresponsivegridcontainer div.content-width-di:has(div.cmp-di-title__page-intro)",
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(.cmp-di-promo-divider--section):has(div.cmp-di-link-list__content) > div.aem-Grid > div.responsivegrid:has(div.cmp-di-title):not(:has(a.cmp-promo-tracking))"
      ]
    },
    {
      "name": "insights-mosaic",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(.cmp-di-promo-divider--section) > div.aem-Grid > div.responsivegrid:has(div.cmp-di-link-list__content):has(a.cmp-promo-tracking)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/global/en/insights.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/us/en/insights.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(1) > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0"
        ]
      }
    },
    {
      "name": "cards-video",
      "instances": [
        "div.bodyresponsivegridcontainer div.responsivegrid:has(> div.aem-Grid > div.responsivegrid > div.aem-Grid > div.cmp-di-text):has(a.cmp-promo-tracking[href*=\"youtube.com/watch\"])"
      ],
      "pageInstances": {
        "https://www.deloitte.com/global/en/insights.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-di.pt-5.pb-5.no-float.aem-GridColumn--phone--hide.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0 > div > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/insights.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-di.pt-5.pb-5.no-float.aem-GridColumn--phone--hide.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0 > div > div:nth-child(3)"
        ]
      }
    },
    {
      "name": "columns-text",
      "instances": [
        "div.cmp-di-layout-container-background--light-blue div.responsivegrid:has(> div.aem-Grid > div.aem-GridColumn--default--7 + div.aem-GridColumn--phone--hide.aem-GridColumn--default--5)",
        "div.cmp-di-promo-divider--section div.responsivegrid:has(> div.aem-Grid > div.cmp-di-sectional-divider__vertical-band-right-black)",
        "div.cmp-di-layout-container-background--light-gray div.responsivegrid:has(> div.aem-Grid > div.cmp-di-sectional-divider__vertical-band-right):not(:has(div.promo))"
      ],
      "pageInstances": {
        "https://www.deloitte.com/global/en/insights.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.pt-5.pb-5.cmp-di-layout-container-background--light-blue.pt-mob-4.pb-mob-4.no-float.cmp-di-layout-container-background.aem-GridColumn.aem-GridColumn--default--12",
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-di.pt-5.pb-5.pt-mob-4.pb-mob-2.no-float.cmp-di-promo-divider--section.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div:nth-child(3)",
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.cmp-di-layout-container-background--light-gray.aem-GridColumn--phone--hide.no-float.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0"
        ],
        "https://www.deloitte.com/us/en/insights.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.pt-5.pb-5.cmp-di-layout-container-background--light-blue.pt-mob-4.pb-mob-4.no-float.cmp-di-layout-container-background.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div > div > div.responsivegrid.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--default--9.aem-GridColumn.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div > div > div:nth-child(3)",
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.content-width-di.pt-5.pb-5.pt-mob-4.pb-mob-2.no-float.cmp-di-promo-divider--section.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div:nth-child(3)",
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.cmp-di-layout-container-background--light-gray.aem-GridColumn--phone--hide.no-float.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0"
        ]
      }
    },
    {
      "name": "cards-recognition",
      "instances": [
        "div.bodyresponsivegridcontainer div.responsivegrid:has(> div.aem-Grid > div.cmp-di-sectional-divider__vertical-band-right > div.aem-Grid > div.promo + div.cmp-di-link-list)",
        "div.bodyresponsivegridcontainer div.promocontainer:has(div.cmp-di-promo-container__header):has(div.cmp-di-promo):not(div.content-width-di:has(div.cmp-di-link-list__content) *):not(div.cmp-di-layout-container-background--light-blue *)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/global/en/insights.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.pt-5.pb-5.mt-5.mt-mob-0.pt-mob-4.pl-mob-2.pr-mob-2.pl-tab-0.pr-tab-0.pb-mob-0.cmp-di-layout-container-background--light-gray.no-float.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/insights.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.pt-5.pb-5.mt-5.mt-mob-0.pt-mob-4.pl-mob-2.pr-mob-2.pl-tab-0.pr-tab-0.pb-mob-0.cmp-di-layout-container-background--light-gray.no-float.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div:nth-child(3)"
        ],
        "https://www.deloitte.com/us/en/insights/research-centers.html": [
          "#promo-container--29db24c9 > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-di-promo-container__content-item",
          "#promo-container--3205c35a > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-di-promo-container__content-item > div > div:nth-child(1)",
          "#promo-container--3205c35a > div > div.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--tablet--12.aem-GridColumn--phone--12.cmp-di-promo-container__content-item > div > div:nth-child(2)"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "featured",
      "name": "Insights intro and featured mosaic",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(.cmp-di-promo-divider--section):has(div.cmp-di-link-list__content)"
      ],
      "style": null,
      "blocks": [
        "ins-intro",
        "insights-mosaic"
      ],
      "defaultContent": [
        "div.cmp-di-title",
        "div.cmp-di-subtitle"
      ]
    },
    {
      "id": "page-intro",
      "name": "Page intro (title, subtitle)",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:has(div.cmp-di-title__page-intro)"
      ],
      "style": null,
      "blocks": [
        "ins-intro"
      ],
      "defaultContent": [
        "div.cmp-di-title__page-intro",
        "div.cmp-di-subtitle"
      ]
    },
    {
      "id": "spotlight",
      "name": "Spotlight topics (grey band)",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-layout-container-background--light-gray:has(div.promo):not(.aem-GridColumn--phone--hide)"
      ],
      "style": "light-grey",
      "blocks": [
        "cards-recognition"
      ],
      "defaultContent": [
        "div.cmp-di-title"
      ]
    },
    {
      "id": "videos",
      "name": "Videos",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:has(a.cmp-promo-tracking[href*=\"youtube.com/watch\"])"
      ],
      "style": null,
      "blocks": [
        "cards-video"
      ],
      "defaultContent": [
        "div.cmp-di-title",
        "div.cmp-di-subtitle"
      ]
    },
    {
      "id": "top-10",
      "name": "Top 10 Insights (light blue band)",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-layout-container-background--light-blue"
      ],
      "style": "light-blue",
      "blocks": [
        "columns-text"
      ],
      "defaultContent": [
        "div.cmp-di-title",
        "div.cmp-di-subtitle",
        "div.image"
      ]
    },
    {
      "id": "collections",
      "name": "Research centers / latest collections",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-promo-divider--section"
      ],
      "style": null,
      "blocks": [
        "columns-text"
      ],
      "defaultContent": [
        "div.cmp-di-title",
        "div.cmp-di-text"
      ]
    },
    {
      "id": "more",
      "name": "Videos, newsletters, Dbriefs (grey band)",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-layout-container-background--light-gray.aem-GridColumn--phone--hide"
      ],
      "style": "light-grey",
      "blocks": [
        "columns-text"
      ],
      "defaultContent": []
    },
    {
      "id": "research-centers-grey",
      "name": "Research center cards (grey band)",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(:has(div.cmp-di-link-list__content)):has(div.promocontainer.grey-background div.cmp-di-promo-container__header)"
      ],
      "style": "light-grey",
      "blocks": [
        "cards-recognition"
      ],
      "defaultContent": [
        "div.cmp-di-promo-container__header"
      ]
    },
    {
      "id": "research-centers",
      "name": "Research center cards",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di:not(:has(div.cmp-di-link-list__content)):has(div.promocontainer div.cmp-di-promo-container__header):not(:has(div.promocontainer.grey-background))"
      ],
      "style": null,
      "blocks": [
        "cards-recognition"
      ],
      "defaultContent": [
        "div.cmp-di-promo-container__header"
      ]
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/global/en/insights.html": [
      "div.cmp-di-header.dcom-theme2-5",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.deloitte.com/us/en/insights.html": [
      "div.cmp-di-header.dcom-theme2-5",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.deloitte.com/us/en/insights/research-centers.html": [
      "div.cmp-di-header.dcom-theme2-5",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-di-profile-promo-container__content > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-di-profile-promo-container__content > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-di-profile-promo-container__content > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-di-profile-promo-container__content > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-di-profile-promo-container__content > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-di-profile-promo-container__content > div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-di-profile-promo-container__content > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-di-profile-promo-container__content > div:nth-child(4) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1)",
      "div.cmp-di-profile-promo-container__content > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)",
      "div.di-promo-modal-container"
    ]
  }
};

// Deloitte Insights pages use the site's Insights header and footer (existing code:
// body.insights from metadata Template = insights, nav/footer fragments), as on the
// site's existing Insights pages. Global pages use the global Insights footer.
function insightsMetadata(url) {
  let path = '';
  try { path = new URL(url).pathname; } catch (e) { path = ''; }
  return {
    Template: 'insights',
    nav: '/insights-nav',
    footer: path.startsWith('/global/') ? '/insights-footer-global' : '/insights-footer',
  };
}

const parsers = {
  'ins-intro': insIntroParser,
  'insights-mosaic': insightsMosaicParser,
  'cards-video': cardsVideoParser,
  'columns-text': columnsTextParser,
  'cards-recognition': cardsRecognitionParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
// dropHiddenTransformer removes the elements cleanup marked, once blocks are located.
const sectionTransformers = [dropHiddenTransformer, sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
// insightsChromeTransformer removes the Insights header/footer fragments in afterTransform only.
const transformers = [cleanupTransformer, insightsChromeTransformer, ...lateTransformers, ...correctionTransformers];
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
    const meta = { ...WebImporter.Blocks.getMetadata(document), ...insightsMetadata(params.originalURL) };
    main.append(WebImporter.Blocks.getMetadataBlock(document, meta));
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
