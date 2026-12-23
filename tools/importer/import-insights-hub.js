/* eslint-disable */
/* global WebImporter */

import insIntroParser from './parsers/ins-intro.js';
import cardsRecognitionParser from './parsers/cards-recognition.js';
import listFilterParser from './parsers/list-filter.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';
import insightsChromeTransformer from './transformers/deloitte-insights-chrome.js';

const PAGE_TEMPLATE = {
  "name": "insights-hub",
  "urls": [
    "https://www.deloitte.com/us/en/insights/industry.html",
    "https://www.deloitte.com/us/en/insights/multimedia.html",
    "https://www.deloitte.com/us/en/insights/topics.html"
  ],
  "description": "Hub page with a large video or promo hero, recognition and teaser card rows, story carousel and filterable listing",
  "blocks": [
    {
      "name": "ins-intro",
      "instances": [
        "div.bodyresponsivegridcontainer div.content-width-di:has(div.cmp-di-title__page-intro)"
      ]
    },
    {
      "name": "cards-recognition",
      "instances": [
        "div.bodyresponsivegridcontainer div.promocontainer:has(div.cmp-di-promo)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/insights/multimedia.html": [
          "body > div:nth-child(12) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(2)"
        ],
        "https://www.deloitte.com/us/en/insights/topics.html": [
          "#promo-container--b915545b > div > div > div > div:nth-child(1)",
          "#promo-container--b915545b > div > div > div > div:nth-child(2)"
        ]
      }
    },
    {
      "name": "list-filter",
      "instances": [
        "div.bodyresponsivegridcontainer section.filter-section:has(div.result-container)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/insights/industry.html": [
          "#diclWrapper > section"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "page-intro",
      "name": "Page intro (eyebrow, title, subtitle)",
      "selector": [
        "div.bodyresponsivegridcontainer div.content-width-di:has(div.cmp-di-title__page-intro)"
      ],
      "style": null,
      "blocks": [
        "ins-intro"
      ],
      "defaultContent": [
        "div.cmp-eyebrow__text",
        "div.cmp-di-title__page-intro",
        "div.cmp-di-subtitle"
      ]
    },
    {
      "id": "hub-listing",
      "name": "Hub listing (promo cards or filterable list)",
      "selector": [
        "div.bodyresponsivegridcontainer div.content-width-di:has(div.promocontainer div.cmp-di-promo, section.filter-section)"
      ],
      "style": null,
      "blocks": [
        "cards-recognition",
        "list-filter"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/us/en/insights/industry.html": [
      "div.cmp-di-header.dcom-theme2-5",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.di-main__popup",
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
    ],
    "https://www.deloitte.com/us/en/insights/multimedia.html": [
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
    ],
    "https://www.deloitte.com/us/en/insights/topics.html": [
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
  'cards-recognition': cardsRecognitionParser,
  'list-filter': listFilterParser,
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
