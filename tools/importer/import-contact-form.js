/* eslint-disable */
/* global WebImporter */

import heroTitleParser from './parsers/hero-title.js';
import contactFormParser from './parsers/contact-form.js';
import cardsLinkParser from './parsers/cards-link.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';

const PAGE_TEMPLATE = {
  "name": "contact-form",
  "urls": [
    "https://www.deloitte.com/us/en/contact/contact-us.html"
  ],
  "description": "Form page with an inquiry form and link cards",
  "blocks": [
    {
      "name": "hero-title",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-11:has(> div.aem-Grid > div.content-width-1400--with-padding > div.aem-Grid > div.title-v2 h1):not(:has(div.aemformV2))"
      ]
    },
    {
      "name": "contact-form",
      "instances": [
        "div.bodyresponsivegridcontainer div.aemformV2:has(form)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/contact/contact-us.html": [
          "#page-89f6681350 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.layout--rtl.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div.responsivegrid.layout--rtl.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0 > div > div.aemformV2.no-padding-left-right.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn.aem-GridColumn--default--7.aem-GridColumn--tablet--7.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ]
      }
    },
    {
      "name": "cards-link",
      "instances": [
        "div.bodyresponsivegridcontainer div.cta.cmp-cta__standard-img--hyperlinked:has(.cmp-title__text)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en/contact/contact-us.html": [
          "#page-89f6681350 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.layout--rtl.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div:nth-child(2) > div > div:nth-child(2)",
          "#page-89f6681350 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.layout--rtl.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div:nth-child(2) > div > div:nth-child(3)",
          "#page-89f6681350 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.content-width-1400--with-padding.layout--rtl.aem-GridColumn--default--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--default--0 > div > div:nth-child(2) > div > div:nth-child(4)"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "title-band",
      "name": "Title band",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.dcom-theme2-11:has(> div.aem-Grid > div.content-width-1400--with-padding > div.aem-Grid > div.title-v2 h1):not(:has(div.aemformV2))"
      ],
      "style": null,
      "blocks": [
        "hero-title"
      ],
      "defaultContent": []
    },
    {
      "id": "contact-body",
      "name": "Form and quick links",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.content-width-1400--with-padding.layout--rtl:has(div.aemformV2)"
      ],
      "style": null,
      "blocks": [
        "contact-form",
        "cards-link"
      ],
      "defaultContent": [
        "div.text-v2"
      ]
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/us/en/contact/contact-us.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#cmp-site-selector-dialog",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ]
  }
};

const parsers = {
  'hero-title': heroTitleParser,
  'contact-form': contactFormParser,
  'cards-link': cardsLinkParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
// dropHiddenTransformer removes the elements cleanup marked, once blocks are located.
const sectionTransformers = [dropHiddenTransformer, sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
// No Dynamic Media, Insights chrome or legal transformer; no Template metadata (main site header/footer).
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
