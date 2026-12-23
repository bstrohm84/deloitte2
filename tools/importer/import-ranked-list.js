/* eslint-disable */
/* global WebImporter */

import insIntroParser from './parsers/ins-intro.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import cardsVideoParser from './parsers/cards-video.js';
import cardsRecognitionParser from './parsers/cards-recognition.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import top10Transformer from './transformers/deloitte-top10.js';
import insightsChromeTransformer from './transformers/deloitte-insights-chrome.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';

const PAGE_TEMPLATE = {
  "name": "ranked-list",
  "urls": [
    "https://www.deloitte.com/us/en/insights/top-10-business-insights.html"
  ],
  "description": "Sortable list page of expandable accordion items with teaser and recognition cards",
  "blocks": [
    {
      "name": "ins-intro",
      "instances": [
        "div.htmlfragment #diclWrapper > section#banner:has(h1)"
      ]
    },
    {
      "name": "cards-teaser",
      "instances": [
        "div.htmlfragment #diclWrapper > section#top-articles:has(.article-box)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/insights/top-10-business-insights.html": [
          "#top-articles"
        ]
      }
    },
    {
      "name": "cards-video",
      "instances": [
        "div.htmlfragment #diclWrapper > section#more-insights-for-you:has(a.article-box)"
      ]
    },
    {
      "name": "cards-recognition",
      "instances": [
        "div.htmlfragment #diclWrapper > section#connected:has(.email-heading)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/insights/top-10-business-insights.html": [
          "#connected"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "page-intro",
      "name": "Page intro",
      "selector": [
        "div.htmlfragment #diclWrapper > section#banner"
      ],
      "style": null,
      "blocks": [
        "ins-intro"
      ],
      "defaultContent": []
    },
    {
      "id": "top-10",
      "name": "Top 10 list",
      "selector": [
        "div.htmlfragment #diclWrapper > section#top-articles"
      ],
      "style": null,
      "blocks": [
        "cards-teaser"
      ],
      "defaultContent": [
        "#top-articles div.article-head-left",
        "#top-articles div.article-head-right h4"
      ]
    },
    {
      "id": "more-insights",
      "name": "More insights for you",
      "selector": [
        "div.htmlfragment #diclWrapper > section#more-insights-for-you"
      ],
      "style": null,
      "blocks": [
        "cards-video"
      ],
      "defaultContent": []
    },
    {
      "id": "connected",
      "name": "Get connected",
      "selector": [
        "div.htmlfragment #diclWrapper > section#connected"
      ],
      "style": "light-grey",
      "blocks": [
        "cards-recognition"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/us/en/insights/top-10-business-insights.html": [
      "div.cmp-di-header.dcom-theme2-5",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "body.di-branded-landing-page.page > div:nth-child(15)",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.di-main__popup",
      "div.topArticle-popup",
      "#dicl-article-container",
      "div.leader-modal"
    ]
  }
};

const parsers = {
  'ins-intro': insIntroParser,
  'cards-teaser': cardsTeaserParser,
  'cards-video': cardsVideoParser,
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
// top10Transformer (early, beforeTransform) attaches the CSV card links/summaries and marks fragment widget chrome; insightsChromeTransformer removes the Insights header/footer in afterTransform only. No Dynamic Media transformer. Page metadata adds Template=insights, nav, footer.
const transformers = [cleanupTransformer, top10Transformer, insightsChromeTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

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
