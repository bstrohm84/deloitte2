/* eslint-disable */
/* global WebImporter */

/**
 * tabs-category parser (Deloitte tabs-v2 / cmp-tabs).
 *
 * The catalog selector matches the tab list (div.cmp-tabs__tablist); the tab
 * panels are siblings inside the same .cmp-tabs component, so the parser
 * reads labels from the list and panel content from the component's
 * [role=tabpanel] elements, paired by document order.
 *
 * Block table: one row per tab, cell 1 = label, cell 2 = panel content.
 * Variants: vertical (cmp-tabs__tablist--vertical / cmp-tabs-v2__vertical-*)
 * -> 'tabs-category (vertical)'; the vertical list's per-tab description goes
 * at the top of the panel cell (the decorator uses the label text only and
 * numbers the tabs itself, so the source number icons are dropped).
 *
 * Panels holding more than simple rich text (more than one image, video,
 * embeds, tables, nested components or blocks) become fragments: the cell
 * holds a link to /fragments/<page>/tabs-category-<n> and the content is
 * pushed onto params.fragments. The moved content is parked in a <template>
 * inside the page until the page is finalized, so any other block element
 * the importer found inside a panel is still parsed in place (the cleanup
 * transformer removes <template> elements in afterTransform). Each panel is
 * moved whole; when another block claimed a container holding several panels
 * (data-excat-block, e.g. .cmp-tabs__tabpanel-content), that container is
 * moved whole into one fragment that those tabs share. No container is
 * emptied or removed, so a claimed element is still in the page for its own
 * parser and its block is built inside the fragment. If that parser already
 * ran (the panel area is now its block table), the table is moved whole
 * into one shared fragment instead (works in either parse order).
 * The optional component header (title + intro text) is kept above the block.
 *
 * Note: with the tab-list selector the validator's source text is only the
 * tab labels, while the block (correctly) also carries the panel content, so
 * its completeness score is low by construction. Pointed at the whole
 * component (div.cmp-tabs:has(div.cmp-tabs__tablist)) the same parser scores
 * source and output at matching length.
 */

function pagePath(document, params) {
  let p = '/index';
  const canonical = document.querySelector('link[rel="canonical"]');
  const og = document.querySelector('meta[property="og:url"]');
  const src = (params && params.originalURL)
    || (canonical && canonical.getAttribute('href'))
    || (og && og.getAttribute('content'))
    || '';
  try {
    const u = new URL(src, 'https://www.deloitte.com/');
    p = u.pathname.replace(/\/$/, '').replace(/\.html?$/i, '') || '/index';
  } catch (e) { /* keep default */ }
  if (WebImporter.FileUtils && WebImporter.FileUtils.sanitizePath) {
    p = WebImporter.FileUtils.sanitizePath(p);
  }
  return p;
}

const COMPONENT_SELECTOR = [
  'table', 'video', 'iframe', '[data-excat-block]',
  '.mosaic-grid', '.cmp-mosaic-grid', '.promocontainerv2', '.cmp-promo-container',
  '.list-image', '.cmp-list-image-v2', '.cta', '.video', '.cmp-video', '.statistics',
  '.accordionv3', '.tabs-v2', '.swiper',
].join(', ');

function isComplex(panel) {
  if (panel.querySelector(COMPONENT_SELECTOR)) return true;
  return panel.querySelectorAll('img').length > 1;
}

// Simple panel content: rich-text children and images in document order.
function simpleContent(panel) {
  const out = [];
  const seen = [];
  [...panel.querySelectorAll('.cmp-text, .cmp-title, picture, img')].forEach((el) => {
    if (seen.some((s) => s.contains(el))) return;
    if (el.tagName === 'IMG' && el.closest('picture') && panel.contains(el.closest('picture'))) return;
    seen.push(el);
    if (el.classList.contains('cmp-text')) {
      const inner = el.querySelector(':scope > .cmp-text') || el;
      out.push(...[...inner.children]);
    } else if (el.classList.contains('cmp-title')) {
      const h = el.querySelector('h1, h2, h3, h4, h5, h6');
      if (h) out.push(h);
    } else {
      out.push(el);
    }
  });
  return out;
}

export default function parse(element, { document, params }) {
  // The element is either the tab list itself (catalog selector) or the
  // whole tabs component that contains it.
  const tablist = element.matches('.cmp-tabs__tablist')
    ? element
    : (element.querySelector('.cmp-tabs__tablist') || element);
  const tabsRoot = tablist === element
    ? (element.closest('.cmp-tabs') || element.closest('.tabs-v2') || element.parentElement || element)
    : element;
  const vertical = tablist.classList.contains('cmp-tabs__tablist--vertical')
    || !!tablist.querySelector('.cmp-tabs__tablist--vertical')
    || /cmp-tabs-v2__vertical/.test(tabsRoot.className || '');

  const tabs = [...tablist.querySelectorAll('[role="tab"], li.cmp-tabs__tab')]
    .filter((t, i, arr) => arr.indexOf(t) === i && !arr.some((o) => o !== t && o.contains(t)));
  const panels = [...tabsRoot.querySelectorAll('[role="tabpanel"], .cmp-tabs__tabpanel')]
    .filter((p, i, arr) => arr.indexOf(p) === i && !arr.some((o) => o !== p && o.contains(p)))
    .filter((p) => !tablist.contains(p));

  const canFragment = params && Array.isArray(params.fragments);
  let parking = null;
  const cells = [];

  // The importer marks every element it found for a block with
  // data-excat-block. A claimed element that holds this panel (and not the
  // tab list) - e.g. a .cmp-tabs__tabpanel-content another block claimed for
  // all panels - is moved whole, so its parser still finds it in the page.
  const claimOf = (panel) => {
    let unit = null;
    for (let n = panel.parentElement; n && n !== tabsRoot; n = n.parentElement) {
      if (n.hasAttribute('data-excat-block') && !n.contains(tablist)) unit = n;
    }
    return unit;
  };
  const unitPaths = new Map();
  const toFragment = (unit, desc) => {
    if (unitPaths.has(unit)) return unitPaths.get(unit);
    const container = document.createElement('div');
    if (desc) container.append(desc);
    container.append(unit);
    if (!parking) parking = document.createElement('template');
    parking.appendChild(container);
    const path = `/fragments${pagePath(document, params)}/tabs-category-${params.fragments.length + 1}`;
    params.fragments.push({ element: container, path });
    unitPaths.set(unit, path);
    return path;
  };

  // A block parsed earlier may already have replaced the panel area (its
  // claimed container, e.g. .cmp-tabs__tabpanel-content, is now a block
  // <table> with no data-excat-block). Such tables outside any remaining
  // panel are moved whole into one fragment that every tab links to.
  const isBlockTable = (t) => !t.classList.contains('cmp-table')
    && t.rows.length > 0 && t.rows[0].cells.length === 1 && !!t.rows[0].textContent.trim();
  const parsedBlocks = [...tabsRoot.querySelectorAll('table')]
    .filter((t) => !tablist.contains(t) && !t.contains(tablist) && isBlockTable(t))
    .filter((t) => !panels.some((p) => p.contains(t)))
    .filter((t, i, arr) => !arr.some((o) => o !== t && o.contains(t)));
  let parsedPath = null;
  if (parsedBlocks.length && canFragment) {
    const container = document.createElement('div');
    parsedBlocks.forEach((t) => container.append(t));
    if (!parking) parking = document.createElement('template');
    parking.appendChild(container);
    parsedPath = `/fragments${pagePath(document, params)}/tabs-category-${params.fragments.length + 1}`;
    params.fragments.push({ element: container, path: parsedPath });
  }

  tabs.forEach((tab, i) => {
    const titleEl = tab.querySelector('.cmp-tabs__tablist-title') || tab;
    const label = document.createElement('p');
    label.textContent = titleEl.textContent.replace(/\s+/g, ' ').trim();

    const descEl = vertical ? tab.querySelector('.cmp-tabs__tablist-description') : null;
    const desc = descEl && descEl.textContent.trim() ? (() => {
      const p = document.createElement('p');
      p.textContent = descEl.textContent.replace(/\s+/g, ' ').trim();
      return p;
    })() : null;

    const panel = panels[i];
    const shared = panel ? claimOf(panel) : null;
    let content = [];
    if (!panel && parsedPath) {
      const a = document.createElement('a');
      a.href = parsedPath;
      a.textContent = parsedPath;
      // The cell must hold only the link for the decorator to load it.
      content = [a];
    } else if (panel && canFragment && (shared || isComplex(panel))) {
      // Move the content-bearing element whole (the claimed container, or
      // the tab panel itself); containers are never emptied or removed.
      const path = toFragment(shared || panel, desc);
      const a = document.createElement('a');
      a.href = path;
      a.textContent = path;
      content = [a];
    } else {
      if (desc) content.push(desc);
      if (panel) content.push(...simpleContent(panel));
    }
    cells.push([label, content]);
  });

  // Component header (title / intro) above the tab list.
  const header = tabsRoot.querySelector('.cmp-tabs__header');
  const headerNodes = [];
  if (header && !tablist.contains(header)) {
    header.querySelectorAll('h1, h2, h3, h4, h5, h6, p').forEach((n) => {
      if (n.textContent.trim()) headerNodes.push(n);
    });
  }

  const name = vertical ? 'tabs-category (vertical)' : 'tabs-category';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });

  headerNodes.forEach((n) => element.before(n));
  if (parking) element.after(parking);
  element.replaceWith(block);
}
