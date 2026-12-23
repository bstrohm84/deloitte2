/* eslint-disable */
/* global WebImporter */

import parseEvLearn from './ev-learn.js';

/**
 * ev-banner parser (shared block, content-landing usage).
 *
 * The ev-banner decorator classifies rows by content:
 *   - row with an h1            -> title (its link paragraphs -> CTA)
 *   - row with an h2-h6         -> date block (heading + its paragraphs)
 *   - rows of plain paragraphs  -> badge, then type
 * Event detail pages (webcast-detail) use div.event-details-header-banner
 * (see parseEventBanner).
 * Catalog instances on content-landing come in three source shapes:
 *   1. df-filter-bar (events, case-studies): the filter tab labels become one
 *      plain row (one label -> badge, several -> type with sub-lines).
 *   2. title + stats container (offices): h1 + intro -> title row; each stat
 *      (big figure + label) -> a heading row (date block day + text).
 *   3. heading + list-image items (mobility-advantage): every heading starts a
 *      new row; item images and paragraphs follow their heading.
 */

const NOISE_SELECTOR = [
  'script', 'style', 'noscript', 'template', 'button',
  '#list_image_newWindowAlert', '.sr-only', '.visually-hidden',
  '.cmp-advanced-filter-bar__total-count', 'i[class^="icon-"]',
].join(',');

function text(el) {
  return (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function bestSrc(img) {
  const src = img.getAttribute('src') || '';
  if (src && !src.startsWith('data:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (!candidates.length) return img.getAttribute('data-src') || src;
  candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
  return candidates[0][0];
}

function makeImg(document, img) {
  const out = document.createElement('img');
  out.src = bestSrc(img);
  out.alt = img.getAttribute('alt') || '';
  const p = document.createElement('p');
  p.append(out);
  return p;
}

function isRealHref(href) {
  return href && !/^(#|javascript:)/i.test(href.trim());
}

// Copy inline content, keeping real links and dropping fake (#, javascript:) ones.
function inlineCopy(document, src) {
  const frag = document.createDocumentFragment();
  [...src.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      frag.append(document.createTextNode(n.textContent.replace(/\s+/g, ' ')));
    } else if (n.nodeType === 1) {
      if (n.matches(NOISE_SELECTOR) || n.tagName === 'IMG') return;
      if (n.tagName === 'A') {
        const label = text(n);
        if (!label) return;
        const href = n.getAttribute('href');
        if (isRealHref(href)) {
          const a = document.createElement('a');
          a.href = href;
          a.textContent = label;
          frag.append(a);
        } else frag.append(document.createTextNode(label));
      } else if (['STRONG', 'B', 'EM', 'I', 'U', 'SUP', 'SUB', 'BR'].includes(n.tagName)) {
        const c = document.createElement(n.tagName.toLowerCase());
        c.append(inlineCopy(document, n));
        frag.append(c);
      } else frag.append(inlineCopy(document, n));
    }
  });
  return frag;
}

function block(document, element, cells) {
  const b = WebImporter.Blocks.createBlock(document, { name: 'ev-banner', cells });
  element.replaceWith(b);
}

function parseFilterBar(document, element, bar) {
  const labels = [...bar.querySelectorAll('.cmp-advanced-filter-bar__nav-tab-label')]
    .map(text).filter(Boolean);
  if (!labels.length) {
    const btn = bar.querySelector('.cmp-advanced-filter-bar__nav-btn-label');
    if (text(btn)) labels.push(text(btn));
  }
  const unique = [...new Set(labels)];
  const cell = unique.map((l) => {
    const p = document.createElement('p');
    p.textContent = l;
    return p;
  });
  block(document, element, [[cell.length ? cell : '']]);
}

function parseContent(document, element) {
  const rows = [];
  let current = null;
  let seenH1 = false;
  // item images precede their heading in the source (icon, then title), so
  // they are held until the next heading or paragraph claims them
  let pending = [];
  const start = (first) => {
    current = [...pending, first];
    pending = [];
    rows.push(current);
  };
  const push = (el) => {
    if (!current) start(el);
    else current.push(...pending.splice(0), el);
  };

  const nodes = element.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, img');
  nodes.forEach((n) => {
    if (n.closest(NOISE_SELECTOR)) return;
    if (n.tagName === 'IMG') {
      if (bestSrc(n)) pending.push(makeImg(document, n));
      return;
    }
    // skip containers whose content is captured through a nested match
    if (n.tagName === 'LI' && n.querySelector('p, h1, h2, h3, h4, h5, h6')) return;
    if (n.tagName === 'P' && n.closest('h1, h2, h3, h4, h5, h6, li')) return;
    const label = text(n);
    if (!label) return;

    if (/^H[1-6]$/.test(n.tagName)) {
      let level = n.tagName.toLowerCase();
      if (level === 'h1') {
        if (seenH1) level = 'h2';
        seenH1 = true;
      }
      const h = document.createElement(level);
      h.append(inlineCopy(document, n));
      start(h);
      return;
    }
    // stat figures are styled paragraphs (p.font-size-h1) -> date-block heading
    const statText = n.tagName === 'P' && n.parentElement
      && n.parentElement.closest('.cmp-region-numbers')
      && n.parentElement.querySelector(':scope > p') === n;
    if (n.tagName === 'P' && (n.classList.contains('font-size-h1') || statText)) {
      const h = document.createElement('h2');
      h.textContent = label;
      start(h);
      return;
    }
    const p = document.createElement('p');
    p.append(inlineCopy(document, n));
    if (text(p)) push(p);
  });

  if (pending.length) {
    if (current) current.push(...pending);
    else rows.push(pending);
  }
  if (!rows.length) {
    block(document, element, [['']]);
    return;
  }
  block(document, element, rows.map((r) => [r]));
}

// Event detail pages (webcast-detail): div.event-details-header-banner.
// Rows in the shape the ev-banner decorator reads (same as the site's authored
// Dbriefs pages): [badge "Past Event"] / [event kind, sub-type lines] /
// [h4 date (day in <strong>), time line] / [h1 title, CTA link paragraphs].
// Option class teal for the dcom-theme3-8 banner.
const EVENT_BANNER = 'div.event-details-header-banner';

function para(document, content) {
  const p = document.createElement('p');
  if (typeof content === 'string') p.textContent = content;
  else p.append(content);
  return p;
}

function parseEventBanner(document, element, banner) {
  const rows = [];
  const past = text(banner.querySelector('.cmp-event-details__past-event'));
  if (past) rows.push([para(document, past)]);

  const type = banner.querySelector('.cmp-event-details__event-type');
  if (type) {
    const typeCell = [];
    const kind = type.querySelector(':scope > .cmp-text:not(.cmp-event-details__event-type__sub-type)')
      || type.querySelector('.cmp-text');
    if (text(kind)) typeCell.push(para(document, text(kind)));
    const sub = type.querySelector('.cmp-event-details__event-type__sub-type');
    if (sub) {
      const parts = [...sub.querySelectorAll('.cmp-event-details__event-type__left, .cmp-event-details__event-type__right')]
        .map(text).filter(Boolean);
      if (parts.length) parts.forEach((t) => typeCell.push(para(document, t)));
      else if (text(sub)) typeCell.push(para(document, text(sub)));
    }
    if (typeCell.length) rows.push([typeCell]);
  }

  const date = banner.querySelector('.cmp-event-details__date-wrapper');
  if (date) {
    const dateCell = [];
    const dh = date.querySelector('h1, h2, h3, h4, h5, h6');
    if (dh && text(dh)) {
      const h = document.createElement('h4');
      h.append(inlineCopy(document, dh));
      h.querySelectorAll('b').forEach((b) => {
        const st = document.createElement('strong');
        st.append(...b.childNodes);
        b.replaceWith(st);
      });
      // the day is a semi-bold span in the source
      const day = dh.querySelector('.font-weight__semi-bold, .font-weight__bold, b, strong');
      if (day && text(day) && !h.querySelector('strong')) {
        const dayText = text(day);
        const rest = text(dh).replace(dayText, '').trim();
        h.textContent = '';
        const st = document.createElement('strong');
        st.textContent = dayText;
        h.append(st, ` ${rest}`);
      }
      dateCell.push(h);
    }
    date.querySelectorAll('p').forEach((p) => {
      if (p.closest('h1, h2, h3, h4, h5, h6')) return;
      const t = text(p);
      if (t) dateCell.push(para(document, t));
    });
    if (dateCell.length) rows.push([dateCell]);
  }

  const titleCell = [];
  const h1 = banner.querySelector('h1');
  if (h1 && text(h1)) {
    const h = document.createElement('h1');
    h.textContent = text(h1);
    titleCell.push(h);
  }
  banner.querySelectorAll('.cmp-btn a[href], .button a[href]').forEach((a) => {
    const label = text(a);
    const href = a.getAttribute('href');
    if (!label || !isRealHref(href)) return;
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    const st = document.createElement('strong');
    st.append(link);
    titleCell.push(para(document, st));
  });
  if (titleCell.length) rows.push([titleCell]);

  const teal = banner.matches('.dcom-theme3-8') || !!banner.closest('.dcom-theme3-8');
  const name = teal ? 'ev-banner (teal)' : 'ev-banner';
  const b = WebImporter.Blocks.createBlock(document, { name, cells: rows.length ? rows : [['']] });
  element.replaceWith(b);
}

export default function parse(element, { document, params }) {
  const eventBanner = element.matches(EVENT_BANNER) ? element : element.querySelector(EVENT_BANNER);
  if (eventBanner) {
    parseEventBanner(document, element, eventBanner);
    return;
  }
  // On an event detail page the catalog's page selector can resolve to a
  // neighbouring element: the "Learn more about" link list (claimed first, so
  // the ev-learn instance can't take it) is handed to the ev-learn parser;
  // anything else stays as it is. The class-based instance parses the banner.
  if (element.ownerDocument.querySelector(EVENT_BANNER)) {
    const learn = '.cmp-link-list-v3__horizontal-list-dropdown';
    if (element.matches(learn) || element.querySelector(learn)) parseEvLearn(element, { document, params });
    return;
  }
  const bar = element.matches('df-filter-bar, .cmp-advanced-filter-bar')
    ? element
    : element.querySelector('df-filter-bar, .cmp-advanced-filter-bar');
  if (bar) {
    parseFilterBar(document, element, bar);
    return;
  }
  parseContent(document, element);
}
