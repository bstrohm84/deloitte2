/* eslint-disable */
/* global WebImporter */

import heroPromoParser from './parsers/hero-promo.js';
import videoHeroParser from './parsers/video-hero.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import carouselStoriesParser from './parsers/carousel-stories.js';
import columnsMediaParser from './parsers/columns-media.js';
import homePageTransformer, { homeLateTransformer } from './transformers/deloitte-home-page.js';
import cleanupTransformer from './transformers/deloitte-cleanup.js';
import sectionsTransformer from './transformers/deloitte-sections.js';
import dropHiddenTransformer from './transformers/deloitte-drop-hidden.js';

const PAGE_TEMPLATE = {
  "name": "home",
  "urls": [
    "https://www.deloitte.com/us/en.html",
    "https://www.deloitte.com/au/en.html"
  ],
  "description": "Country home page: full-screen campaign and video heroes, latest-thinking cards, story carousel and careers promo",
  "blocks": [
    {
      "name": "hero-promo",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cta.cmp-cta__homepage-fixed"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en.html": [
          "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.cmp-cta__homepage-fixed.cmp-cta__bg-gradient--dark.dcom-theme0-3.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/au/en.html": [
          "#modern-homepage-8a8d13f330 > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.cta.cta-v4.cmp-cta.cmp-cta__homepage-fixed.cmp-cta__bg-gradient--dark.dcom-theme0-3.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "video-hero",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.video.cmp-video__homepage"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en.html": [
          "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.video.cmp-video.cmp-video__homepage.dcom-theme0-2.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/au/en.html": [
          "#modern-homepage-8a8d13f330 > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.video.cmp-video.cmp-video__homepage.dcom-theme0-2.no-padding-left-right.aem-GridColumn.aem-GridColumn--default--12"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.dcom-theme2-13.hide-promo-lc div.responsivegrid:has(> div.aem-Grid > div.promocontainerv2)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en.html": [
          "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ],
        "https://www.deloitte.com/au/en.html": [
          "#modern-homepage-8a8d13f330 > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.dcom-theme2-13.cmp-layout-container--contain--printer.hide-promo-lc.aem-GridColumn.aem-GridColumn--default--12 > div > div > div > div.responsivegrid.aem-GridColumn--tablet--12.aem-GridColumn--offset--tablet--0.aem-GridColumn--default--none.aem-GridColumn--phone--none.aem-GridColumn--phone--12.aem-GridColumn--tablet--none.aem-GridColumn.aem-GridColumn--default--12.aem-GridColumn--offset--phone--0.aem-GridColumn--offset--default--0"
        ]
      }
    },
    {
      "name": "carousel-stories",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.allow-peek-effect:has(div.dual-animation-slider)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en.html": [
          "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div.responsivegrid.overflow-hidden.allow-peek-effect.aem-GridColumn.aem-GridColumn--default--12"
        ],
        "https://www.deloitte.com/au/en.html": [
          "#dual-animation-slider-v1-80677238"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid:has(div.cta.cmp-cta__standard-img--large)"
      ],
      "pageInstances": {
        "https://www.deloitte.com/us/en.html": [
          "#modern-homepage-da3e8d7f23 > div.servicecomponents.cloudservices > div > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ],
        "https://www.deloitte.com/au/en.html": [
          "#modern-homepage-8a8d13f330 > div.root.responsivegrid > div > div.responsivegrid.bodyresponsivegridcontainer.aem-GridColumn.aem-GridColumn--default--12 > div.aem-Grid.aem-Grid--12.aem-Grid--default--12 > div:nth-child(9)"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "hero",
      "name": "Campaign hero",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cta.cmp-cta__homepage-fixed"
      ],
      "style": null,
      "blocks": [
        "hero-promo"
      ],
      "defaultContent": []
    },
    {
      "id": "video",
      "name": "Video hero",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.video.cmp-video__homepage"
      ],
      "style": null,
      "blocks": [
        "video-hero"
      ],
      "defaultContent": []
    },
    {
      "id": "bar-thinking",
      "name": "Our thinking bar",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage:has(+ div.dcom-theme2-13)"
      ],
      "style": "bar-green",
      "blocks": [],
      "defaultContent": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage h3"
      ]
    },
    {
      "id": "thinking",
      "name": "Latest thinking",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.dcom-theme2-13.hide-promo-lc"
      ],
      "style": "band-grey",
      "blocks": [
        "cards-teaser"
      ],
      "defaultContent": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.dcom-theme2-13.hide-promo-lc div.title-v2 h3"
      ]
    },
    {
      "id": "bar-work",
      "name": "Our work bar",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage:has(+ div.allow-peek-effect)"
      ],
      "style": "bar-blue",
      "blocks": [],
      "defaultContent": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage h3"
      ]
    },
    {
      "id": "work",
      "name": "Client stories",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid.allow-peek-effect"
      ],
      "style": "band",
      "blocks": [
        "carousel-stories"
      ],
      "defaultContent": []
    },
    {
      "id": "bar-careers",
      "name": "Careers bar",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage:has(+ div.responsivegrid div.cmp-cta__standard-img--large)"
      ],
      "style": "bar-teal",
      "blocks": [],
      "defaultContent": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.cmp-sticky-bar--homepage h3"
      ]
    },
    {
      "id": "careers",
      "name": "Careers",
      "selector": [
        "div.bodyresponsivegridcontainer > div.aem-Grid > div.responsivegrid:has(div.cta.cmp-cta__standard-img--large)"
      ],
      "style": "band",
      "blocks": [
        "columns-media"
      ],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.deloitte.com/us/en.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.vjs-error-display.vjs-modal-dialog",
      "div.vjs-modal-dialog.vjs-hidden",
      "div.responsivegrid.bodyresponsivegridcontainer > div:nth-child(2) > div:nth-child(7) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1)",
      "div.cmp-button__modal",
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
      "div.modal.fade"
    ],
    "https://www.deloitte.com/au/en.html": [
      "div.onetrust-pc-dark-filter.ot-fade-in",
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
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
      "html.dynamic-loading-enabled.images-ready > div:nth-child(3)",
      "div.modal.fade"
    ]
  }
};

const parsers = {
  'hero-promo': heroPromoParser,
  'video-hero': videoHeroParser,
  'cards-teaser': cardsTeaserParser,
  'carousel-stories': carouselStoriesParser,
  'columns-media': columnsMediaParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
// dropHiddenTransformer removes the elements cleanup marked, once blocks are located.
const sectionTransformers = [homeLateTransformer, dropHiddenTransformer, sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
// Country home page (us/en, au/en). Sticky bars become bar-green/bar-blue/bar-teal sections; bands band-grey/band.
const transformers = [homePageTransformer, cleanupTransformer, ...lateTransformers, ...correctionTransformers];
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
