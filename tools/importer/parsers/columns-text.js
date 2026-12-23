/* eslint-disable */
/* global WebImporter */

/**
 * columns-text: Deloitte text column groups.
 * One row; each cell is a column (optional leading image, headings,
 * paragraphs, lists, links).
 *
 * Source forms (and the variant each maps to):
 *   - card reveal promo (div.card-reveal-promo): intro column + one column
 *     per reveal card                                          -> image
 *   - promo container of profile promos: one column per person -> alt
 *   - promo container of featured promos: one column per promo -> shadow
 *   - container row (cmp-container__row): one column per grid column
 *     (three or more columns)                                  -> alt-2
 *   - white CTA banner / button group: a single column         -> (none)
 * Empty promo slots (not rendered in the source) are skipped. The option
 * classes grey, image-panel and topic-links have no distinguishing markup in
 * the captured instances and are not emitted, except on Deloitte Insights
 * column grids (see diColumns).
 */

const JUNK = [
  'script', 'style', 'noscript', 'svg', 'button', 'template',
  '.sr-only', '.cmp-sticky-bar__breaker', '.ghost', '.swiper-notification',
  '.swiper-pagination', '.swiper-button-prev', '.swiper-button-next',
  '.cmp-video__cookie-fallback',
].join(', ');

const HIDDEN = '.cmp-layout-container--hide, .cmp-cta--hide, .display-none';

const ICON_LABELS = [
  [/linkedin/i, 'LinkedIn'],
  [/twitter|icon-x\b/i, 'X'],
  [/facebook/i, 'Facebook'],
  [/instagram/i, 'Instagram'],
  [/youtube/i, 'YouTube'],
  [/mail|envelope/i, 'Email'],
];

function text(el) {
  return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
}

function realHref(a) {
  if (!a) return null;
  const href = (a.getAttribute('href') || '').trim();
  if (!href || href.startsWith('#') || /^javascript:/i.test(href)) return null;
  return href;
}

function bestSrc(img) {
  const src = img.getAttribute('src') || '';
  if (src && !src.startsWith('data:') && !src.startsWith('blob:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (candidates.length) {
    candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
    return candidates[0][0];
  }
  return img.getAttribute('data-src') || '';
}

function cleanImg(document, img) {
  const src = bestSrc(img);
  if (!src) return null;
  const out = document.createElement('img');
  out.src = src;
  out.alt = img.getAttribute('alt') || '';
  return out;
}

function iconLabel(a) {
  const sig = `${a.className || ''} ${a.getAttribute('aria-label') || ''} ${a.getAttribute('href') || ''}`;
  const hit = ICON_LABELS.find(([re]) => re.test(sig));
  return hit ? hit[1] : '';
}

function stripAttrs(root) {
  [root, ...root.querySelectorAll('*')].forEach((e) => {
    [...e.attributes].forEach((attr) => {
      if (!['href', 'title', 'src', 'alt', 'colspan', 'rowspan'].includes(attr.name)) e.removeAttribute(attr.name);
    });
  });
}

function hasOwnText(el) {
  return [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
}

function isBlockish(el) {
  return !!el.querySelector('h1, h2, h3, h4, h5, h6, p, div, ul, ol, img');
}

// Ordered cell content of one column.
function cellContent(document, scope) {
  const clone = scope.cloneNode(true);
  clone.querySelectorAll(JUNK).forEach((n) => n.remove());
  clone.querySelectorAll(HIDDEN).forEach((n) => { if (n !== clone) n.remove(); });
  const out = [];

  const walk = (node, href) => {
    [...node.children].forEach((child) => {
      const tag = child.tagName;
      if (tag === 'IMG') {
        const img = cleanImg(document, child);
        if (img) out.push(img);
        return;
      }
      if (/^H[1-6]$/.test(tag)) {
        const label = text(child);
        if (!label) return;
        const h = document.createElement(tag === 'H1' ? 'h2' : tag.toLowerCase());
        const inner = child.querySelector('a');
        const link = realHref(inner) || href;
        if (link) {
          const a = document.createElement('a');
          a.href = link;
          a.textContent = label;
          h.append(a);
        } else {
          h.textContent = label;
        }
        out.push(h);
        return;
      }
      if (['P', 'UL', 'OL', 'TABLE', 'BLOCKQUOTE'].includes(tag)) {
        if (!text(child) && !child.querySelector('img')) return;
        const c = child.cloneNode(true);
        c.querySelectorAll('a').forEach((a) => {
          if (text(a)) return;
          const label = iconLabel(a);
          if (label && realHref(a)) a.textContent = label;
          else if (!a.querySelector('img')) a.remove();
        });
        c.querySelectorAll('img').forEach((i) => {
          const ci = cleanImg(document, i);
          if (ci) i.replaceWith(ci); else i.remove();
        });
        stripAttrs(c);
        out.push(c);
        return;
      }
      if (tag === 'A') {
        const link = realHref(child);
        if (isBlockish(child)) {
          walk(child, link || href);
          return;
        }
        const label = text(child) || iconLabel(child);
        if (!link || !label) return;
        const a = document.createElement('a');
        a.href = link;
        a.textContent = label;
        const p = document.createElement('p');
        p.append(a);
        out.push(p);
        return;
      }
      if (hasOwnText(child) && !child.querySelector('h1, h2, h3, h4, h5, h6, p, div, ul, ol')) {
        const p = document.createElement('p');
        p.textContent = text(child);
        out.push(p);
        return;
      }
      walk(child, href);
    });
  };
  walk(clone, realHref(clone.tagName === 'A' ? clone : null));

  // Image leads the column.
  const firstImg = out.findIndex((n) => n.tagName === 'IMG');
  if (firstImg > 0) out.unshift(out.splice(firstImg, 1)[0]);
  return out;
}

function visible(element, n) {
  const h = n.closest(HIDDEN);
  return !h || !element.contains(h) || h === element;
}

function qsa(element, selector) {
  return [...element.querySelectorAll(selector)].filter((n) => visible(element, n));
}

function directCols(row) {
  return [...row.children].filter((c) => !c.matches('.cmp-sticky-bar__breaker, .ghost, script, style')
    && (text(c) || c.querySelector('img')));
}

const DI_MARKERS = '.cmp-di-promo, .cmp-di-link-list, .cmp-di-text, .cmp-di-title, .cmp-di-subtitle';

function gridSpan(col) {
  const m = (col.className || '').match(/aem-GridColumn--default--(\d+)/);
  return m ? Number(m[1]) : 0;
}

// Deloitte Insights layouts are nested AEM grids: the first grid with two or more
// content columns holds the columns. Columns wrap to a new row once their
// default spans pass 12 (e.g. eight 3-wide research-center columns = 2 rows of 4).
// Variant: black vertical dividers -> topic-links; a light-grey band -> grey;
// otherwise (Top 10 quarter text beside featured articles) -> image-panel.
function diColumns(document, element) {
  if (!qsa(element, DI_MARKERS).length) return null;
  const grids = [element, ...element.querySelectorAll('.aem-Grid')].filter((g) => visible(element, g) && directCols(g).length >= 2);
  const grid = grids[0];
  if (!grid) return null;
  // A line break at the end of a bold lead-in ("<b>Save items<br></b>Save articles")
  // is dropped with the empty bold tail: keep it after the bold text.
  element.querySelectorAll('b > br:last-child, strong > br:last-child').forEach((br) => br.parentElement.after(br));
  // "Article • 9-min read" detail lines as one paragraph.
  element.querySelectorAll('.cmp-di-promo__content__details').forEach((d) => {
    const parts = [...d.children].filter((c) => !c.classList.contains('cmp-di-promo-divider')).map(text).filter(Boolean);
    const p = document.createElement('p');
    p.textContent = parts.join(' • ');
    d.replaceWith(p);
  });
  const colEls = directCols(grid);
  const rows = [];
  let row = [];
  let used = 0;
  colEls.forEach((c) => {
    const content = cellContent(document, c);
    if (!content.length) return;
    const span = gridSpan(c);
    if (row.length && span && used + span > 12) {
      rows.push(row);
      row = [];
      used = 0;
    }
    row.push(content);
    used += span;
  });
  if (row.length) rows.push(row);
  const count = rows.reduce((n, r) => n + r.length, 0);
  if (count < 2) return null;
  let variant = 'image-panel';
  if (colEls.some((c) => c.matches('.cmp-di-sectional-divider__vertical-band-right-black'))) variant = 'topic-links';
  else if (element.closest('.cmp-di-layout-container-background--light-gray')) variant = 'grey';
  return { variant, cols: rows[0], rows };
}

function collect(document, element) {
  // Card reveal promo: intro + reveal cards.
  const reveal = qsa(element, '.cmp-card-reveal')[0] || (element.matches('.cmp-card-reveal') ? element : null);
  if (reveal) {
    const cols = [];
    const intro = reveal.querySelector('.cmp-card-reveal__content');
    if (intro) cols.push(cellContent(document, intro));
    reveal.querySelectorAll('.cmp-card-reveal__item').forEach((item) => cols.push(cellContent(document, item)));
    return { variant: 'image', cols: cols.filter((c) => c.length) };
  }

  // Promo container: one column per item with content.
  const items = qsa(element, '.cmp-promo-container__content-item')
    .filter((i) => {
      const outer = i.parentElement.closest('.cmp-promo-container__content-item');
      return !outer || !element.contains(outer);
    });
  if (items.length) {
    const cols = items.map((i) => cellContent(document, i)).filter((c) => c.length);
    let variant = null;
    if (qsa(element, '.cmp-profile-promo').length) variant = 'alt';
    else if (qsa(element, '.box-shadow, .cmp-promo--featured-primary').length) variant = 'shadow';
    return { variant, cols };
  }

  // Container row: one column per grid column.
  const row = element.matches('.cmp-container__row') ? element : qsa(element, '.cmp-container__row')[0];
  if (row) {
    const cols = directCols(row).map((c) => cellContent(document, c)).filter((c) => c.length);
    if (cols.length >= 2) return { variant: cols.length >= 3 ? 'alt-2' : null, cols };
  }

  // Deloitte Insights column grids (Insights home): one cell per grid column.
  const di = diColumns(document, element);
  if (di) return di;

  // CTA banner / button group / anything else: a single column.
  const only = cellContent(document, element);
  return { variant: null, cols: only.length ? [only] : [] };
}

export default function parse(element, { document, params }) {
  const { variant, cols, rows } = collect(document, element);
  if (!cols.length) return;
  const name = variant ? `columns-text (${variant})` : 'columns-text';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: rows || [cols] });
  element.replaceWith(block);
}
