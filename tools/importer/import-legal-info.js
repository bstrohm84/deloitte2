/* eslint-disable */
/* global WebImporter */

import heroTitleParser from './parsers/hero-title.js';
import accordionExpandParser from './parsers/accordion-expand.js';
import staticTextParser from './parsers/static-text.js';
import legalPageTransformer from './transformers/deloitte-legal-page.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';

const PAGE_TEMPLATE = {
  "name": "legal-info",
  "urls": [
    "https://www.deloitte.com/us/en/legal/accessibility-statement.html",
    "https://www.deloitte.com/us/en/legal/deloitte-ethics-contacts.html",
    "https://www.deloitte.com/us/en/legal/global-report-legal.html",
    "https://www.deloitte.com/us/en/legal/predictrisk-privacy-notice.html",
    "https://www.deloitte.com/us/en/legal/sustainability-fusion-framework-terms-of-use.html"
  ],
  "description": "Text-led page with long-form copy followed by teaser card rows",
  "blocks": [
    {
      "name": "hero-title",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-14:has(div.title-v2 h1)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/legal/accessibility-statement.html": [
          "#page-70c4149321 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/legal/deloitte-ethics-contacts.html": [
          "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/legal/global-report-legal.html": [
          "#page-1b7c7885e0 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/legal/predictrisk-privacy-notice.html": [
          "#page-2013193d9a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/us/en/legal/sustainability-fusion-framework-terms-of-use.html": [
          "#page-4840d6144a > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-14.mb-5.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "accordion-expand",
      "instances": [
        "div.accordionv3.cmp-accordion-v3:not(.cmp-layout-container--hide):not(.cmp-layout-container--hide *):has(.cmp-accordion__item)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/legal/deloitte-ethics-contacts.html": [
          "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(4)",
          "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(6)",
          "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(8)",
          "#page-9458a33200 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-900--with-padding.aem-GridColumn.aem-GridColumn--default--12 > div > div:nth-child(10)"
        ]
      }
    },
    {
      "name": "static-text",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-900--with-padding > div.aem-Grid > div.subtitle-v2",
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-900--with-padding > div.aem-Grid > div.text-v2"
      ]
    }
  ],
  "sections": [
    {
      "id": "title-band",
      "name": "Title band",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-14:has(div.title-v2 h1)"
      ],
      "style": null,
      "blocks": [
        "hero-title"
      ],
      "defaultContent": []
    },
    {
      "id": "legal-body",
      "name": "Legal body",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-900--with-padding"
      ],
      "style": null,
      "blocks": [
        "static-text",
        "accordion-expand"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/us/en/legal/accessibility-statement.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/legal/deloitte-ethics-contacts.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/legal/global-report-legal.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/legal/predictrisk-privacy-notice.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog"
    ],
    "https://www.deloitte.com/us/en/legal/sustainability-fusion-framework-terms-of-use.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cmp-button__modal",
      "#cmp-site-selector-dialog"
    ]
  }
};

const parsers = {
  'hero-title': heroTitleParser,
  'accordion-expand': accordionExpandParser,
  'static-text': staticTextParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
// dropHiddenTransformer removes the elements cleanup marked, once blocks are located.
const sectionTransformers = [dropHiddenTransformer, sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
// legalPageTransformer runs first (before cleanup): it keeps the title-band CTA wrapper out of the catalog's modal cleanup. No Dynamic Media or Insights chrome transformer; no Template metadata.
const transformers = [legalPageTransformer, cleanupTransformer, ...lateTransformers, ...correctionTransformers];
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
