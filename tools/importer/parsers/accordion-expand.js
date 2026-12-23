/* eslint-disable */
/* global WebImporter */

/**
 * accordion-expand parser (Deloitte accordionv3 / cmp-accordion-v3).
 *
 * Block table: one row per item, cell 1 = label, cell 2 = panel body.
 * Variants:
 *   - default: all items collapsed in the source.
 *   - cyan (+ open-first): the source renders the first item expanded
 *     (cmp-accordion__button--expanded), which is the "cyan" catalog variant
 *     (outlined body under a coloured header, first panel open).
 * Panel bodies that hold more than rich text (images, video, embeds, tables,
 * nested components) become a fragment: the cell holds a link to the
 * /fragments/ path and the content is pushed onto params.fragments.
 */

function pagePath(params) {
  let p = '/index';
  try {
    const u = new URL((params && params.originalURL) || '', 'https://www.deloitte.com/');
    p = u.pathname.replace(/\/$/, '').replace(/\.html?$/i, '') || '/index';
  } catch (e) { /* keep default */ }
  if (WebImporter.FileUtils && WebImporter.FileUtils.sanitizePath) {
    p = WebImporter.FileUtils.sanitizePath(p);
  }
  return p;
}

function labelOf(item, document) {
  const head = item.querySelector('.cmp-accordion__item-head, .cmp-accordion__button');
  if (!head) return '';
  const heading = head.querySelector('h1, h2, h3, h4, h5, h6');
  if (heading) {
    const h = document.createElement(heading.tagName.toLowerCase());
    h.textContent = heading.textContent.trim();
    return h;
  }
  const title = head.querySelector('.cmp-title, .title-v2') || head;
  const p = document.createElement('p');
  p.textContent = title.textContent.trim();
  return p;
}

// Panel content in document order: rich-text blocks plus any other
// component that carries content (nested responsive grids are flattened).
function panelContent(item) {
  const panel = item.querySelector('.cmp-accordion__panel, .cmp-accordion__item-body');
  if (!panel) return [];
  const out = [];
  const texts = [...panel.querySelectorAll('.cmp-text')];
  const seen = new Set();
  [...panel.querySelectorAll('.cmp-text, img, picture, video, iframe, table')].forEach((el) => {
    if ([...seen].some((s) => s.contains(el))) return;
    if (el.tagName === 'IMG' && el.closest('picture')) return;
    seen.add(el);
    if (el.classList && el.classList.contains('cmp-text')) {
      out.push(...[...el.children]);
    } else {
      out.push(el);
    }
  });
  if (!out.length && !texts.length) {
    const txt = panel.textContent.trim();
    if (txt) out.push(...[...panel.children]);
  }
  return out;
}

function isComplex(nodes) {
  return nodes.some((n) => n.matches && (n.matches('img, picture, video, iframe, table')
    || n.querySelector('img, picture, video, iframe, table')));
}

// Deloitte Insights accordion (div.cmp-di-accordion, e.g. article
// Acknowledgments / Copyright). Same 2-column table: one row per accordion
// item (repeating unit div.cmp-di-accordion__item) =
// [Title cell (the item heading) | Content cell (the panel rich text)].
function parseDiAccordion(element, document) {
  const items = [...element.querySelectorAll('.cmp-di-accordion__item')]
    .filter((it) => !it.parentElement.closest('.cmp-di-accordion__item'));
  const cells = [];
  items.forEach((item) => {
    const head = item.querySelector('.cmp-di-accordion__item-head');
    const heading = head && head.querySelector('h1, h2, h3, h4, h5, h6');
    const title = document.createElement(heading ? heading.tagName.toLowerCase() : 'p');
    title.textContent = (heading || head || item).textContent.replace(/\s+/g, ' ').trim();
    const panel = item.querySelector('.cmp-di-accordion__item-body');
    const content = [];
    if (panel) {
      panel.querySelectorAll('p, ul, ol, h2, h3, h4, h5, h6, table').forEach((n) => {
        if (n.parentElement.closest('p, ul, ol, table')) return;
        if (!n.textContent.trim() && !n.querySelector('img')) return;
        content.push(n);
      });
    }
    if (title.textContent && content.length) cells.push([title, content]);
  });
  if (!cells.length) return false;
  // DI article endnotes (Acknowledgments / Copyright): flat rows, own option.
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'accordion-expand (endnotes)', cells }));
  return true;
}

export default function parse(element, { document, params }) {
  if (!element.querySelector('.cmp-accordion__item')) {
    if (element.querySelector('.cmp-di-accordion__item')) {
      if (parseDiAccordion(element, document)) return;
    } else if (element.querySelector('nav.cmp-di-subnav, div.cmp-di-share-bar')) {
      // The Insights article left rail (span-based "More" sub-nav toggle and the
      // li-based share bar) has no accordion items: nothing to author.
      return;
    }
  }
  const root = element.querySelector('.cmp-accordion') || element;
  const items = [...root.querySelectorAll('.cmp-accordion__item')]
    .filter((it) => !it.parentElement.closest('.cmp-accordion__item'));

  const firstBtn = items[0] && items[0].querySelector('.cmp-accordion__button');
  const firstOpen = !!(firstBtn && firstBtn.classList.contains('cmp-accordion__button--expanded'))
    || !!(items[0] && items[0].querySelector('.cmp-accordion__panel--expanded'));

  const cells = [];
  items.forEach((item) => {
    const label = labelOf(item, document);
    const body = panelContent(item);
    let bodyCell = body;
    if (body.length && isComplex(body) && params && Array.isArray(params.fragments)) {
      const container = document.createElement('div');
      body.forEach((n) => container.append(n));
      const path = `/fragments${pagePath(params)}/accordion-expand-${params.fragments.length + 1}`;
      params.fragments.push({ element: container, path });
      const a = document.createElement('a');
      a.href = path;
      a.textContent = path;
      bodyCell = a;
    }
    cells.push([label, bodyCell]);
  });

  // Optional heading above the accordion (cmp-accordion__header with text).
  const header = root.querySelector(':scope > .cmp-accordion__header');
  const headerText = header ? header.textContent.trim() : '';

  const name = firstOpen ? 'accordion-expand (cyan, open-first)' : 'accordion-expand';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  if (headerText) {
    const h = document.createElement('h2');
    h.textContent = headerText;
    element.before(h);
  }
  element.replaceWith(block);
}
