/* eslint-disable */
/* global WebImporter */

import insIntroParser from './parsers/ins-intro.js';
import staticTextParser from './parsers/static-text.js';
import accordionExpandParser from './parsers/accordion-expand.js';
import ctaBannerParser from './parsers/cta-banner.js';
import cardsRecognitionParser from './parsers/cards-recognition.js';
import insightsArticleTransformer, { articleLateTransformer } from './transformers/deloitte-insights-article.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import insightsChromeTransformer from './transformers/deloitte-insights-chrome.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';

const PAGE_TEMPLATE = {
  "name": "insights-article",
  "urls": [
    "https://www.deloitte.com/us/en/insights/topics/economy/global-economic-outlook/weekly-update.html"
  ],
  "description": "Deloitte Insights long-form article page with in-page links and Insights header and footer",
  "blocks": [
    {
      "name": "ins-intro",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid div.di-intro.cmp-di-intro:has(h1)"
      ]
    },
    {
      "name": "static-text",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.content-width-di div.cmp-di-article-left-right__sticky:has(> div.aem-Grid > div.cmp-di-text)",
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-di-article-left-right__sticky div.container.content-width-di-sm:has(div.cmp-di-text)",
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.content-width-di div.cmp-di-article-right__rail div.cmp-di-link-list"
      ]
    },
    {
      "name": "accordion-expand",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-di-sm div.accordion.panelcontainer:has(.cmp-di-accordion__item)"
      ]
    },
    {
      "name": "cta-banner",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-16:has(div.cmp-di-cta__container)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/insights/topics/economy/global-economic-outlook/weekly-update.html": [
          "body > div:nth-child(14) > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.js-bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div > div.responsivegrid.no-padding-footer.mt-mob-2.pb-3.pb-mob-3.pl-mob-2.pr-mob-2.pl-tab-2.pr-tab-2.dcom-theme2-16.mt-5.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "cards-recognition",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.content-width-di div.promocontainer:has(div.cmp-di-promo-container__header):has(div.cmp-di-promo)"
      ]
    }
  ],
  "sections": [
    {
      "id": "intro",
      "name": "Article intro",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid:has(div.cmp-di-intro)"
      ],
      "style": null,
      "blocks": [
        "ins-intro"
      ],
      "defaultContent": []
    },
    {
      "id": "article",
      "name": "Article body",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.content-width-di:has(div.cmp-di-article-left-right__sticky)"
      ],
      "style": null,
      "blocks": [
        "static-text",
        "accordion-expand"
      ],
      "defaultContent": []
    },
    {
      "id": "cta",
      "name": "Research center CTA",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-16:has(div.cmp-di-cta__container)"
      ],
      "style": null,
      "blocks": [
        "cta-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "related",
      "name": "Related content",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.content-width-di:has(div.cmp-di-promo-container__header)"
      ],
      "style": null,
      "blocks": [
        "cards-recognition"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/us/en/insights/topics/economy/global-economic-outlook/weekly-update.html": [
      "div.cmp-di-header.dcom-theme2-5",
      "#survey-modal-container",
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.di-promo-modal-container",
      "div.socialshare.cmp-di-share-inline-with-print > div:nth-child(1) > div:nth-child(1) > ul:nth-child(1) > li:nth-child(2) > ul:nth-child(2)",
      "#cmp-di-subnav-panel"
    ]
  }
};

const parsers = {
  'ins-intro': insIntroParser,
  'static-text': staticTextParser,
  'accordion-expand': accordionExpandParser,
  'cta-banner': ctaBannerParser,
  'cards-recognition': cardsRecognitionParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
// dropHiddenTransformer removes the elements cleanup marked, once blocks are located.
const sectionTransformers = [articleLateTransformer, dropHiddenTransformer, sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
// Deloitte Insights article (weekly economic update). Insights chrome removed; metadata Template insights, nav /insights-nav, footer /insights-footer.
const transformers = [insightsArticleTransformer, cleanupTransformer, insightsChromeTransformer, ...lateTransformers, ...correctionTransformers];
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
