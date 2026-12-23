/* eslint-disable */
/* global WebImporter */

/**
 * cards-tile parser.
 *
 * Block contract (blocks/cards-tile/cards-tile.js): one row per tile,
 * cells = [picture-only image cell, body cell (heading, description, link)].
 * The decorator makes the tile link to the first body link.
 *
 * Source forms:
 *   - mosaic tiles container (.cmp-mosaic-grid__tiles) or its .cmp-mosaic-grid wrapper
 *   - a tab panel container holding several mosaics (all tiles are collected)
 *   - a single claimed tile column: consecutive claimed sibling columns of the
 *     same mosaic are merged into this block
 *   - download/landing-card carousel (promocontainerv2 ... __download, .swiper-slide promos)
 *
 * Variants (options in blocks/cards-tile/metadata.json), detected from source:
 *   green   - mosaic theme__surface--accessible-green
 *   teal    - theme__surface--accessible-teal, or cell--blue / cell--teal tiles
 *   cyan-2  - mosaic cmp-mosaic-grid--no-gap
 *   cyan    - landing-card download carousel
 *   overlay - gradient caption on image, light mosaic theme
 *   image   - gradient caption on image, black surface theme
 */

function text(el) {
  return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
}

function realHref(a) {
  if (!a) return null;
  const href = (a.getAttribute('href') || '').trim();
  if (!href || href === '#' || href.startsWith('#') || /^javascript:/i.test(href)) return null;
  return href;
}

function bestSrc(img) {
  const src = img.getAttribute('src') || '';
  if (src && !src.startsWith('data:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (candidates.length) {
    candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
    return candidates[0][0];
  }
  return img.getAttribute('data-src') || '';
}

function makeImage(scope, document) {
  const img = [...scope.querySelectorAll('img')].find((i) => !i.closest('[class*="icon"], .cmp-promo__image__format-tag') && bestSrc(i));
  if (!img) return null;
  const out = document.createElement('img');
  out.src = bestSrc(img);
  out.alt = img.getAttribute('alt') || '';
  return out;
}

function makeLink(document, href, label) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = label;
  return a;
}

function heading(document, source, href) {
  const title = text(source);
  if (!title) return null;
  const h = /^H[1-6]$/.test(source.tagName) ? source : source.querySelector('h1, h2, h3, h4, h5, h6');
  const out = document.createElement(h ? h.tagName.toLowerCase() : 'h3');
  if (href) out.append(makeLink(document, href, title));
  else out.textContent = title;
  return out;
}

// Paragraphs / lists of a text scope, cleaned of attributes and empty links.
function richText(scope, document) {
  const out = [];
  if (!scope) return out;
  const blocks = [...scope.querySelectorAll('p, ul, ol')].filter((n) => !n.parentElement.closest('p, ul, ol') && text(n));
  if (!blocks.length) {
    const t = text(scope);
    if (t) {
      const p = document.createElement('p');
      p.textContent = t;
      out.push(p);
    }
    return out;
  }
  blocks.forEach((n) => {
    const c = n.cloneNode(true);
    c.querySelectorAll('img, picture, svg, i, script, style, button').forEach((x) => x.remove());
    c.querySelectorAll('a').forEach((a) => { if (!text(a)) a.remove(); });
    [c, ...c.querySelectorAll('*')].forEach((e) => {
      [...e.attributes].forEach((attr) => { if (!['href', 'title'].includes(attr.name)) e.removeAttribute(attr.name); });
    });
    out.push(c);
  });
  return out;
}

function mosaicRow(cell, document) {
  const toggle = cell.querySelector('a.cmp-mosaic-grid__toggle') || cell.querySelector(':scope > a') || cell.closest('a');
  const href = realHref(toggle) || [...cell.querySelectorAll('a')].map(realHref).find(Boolean) || null;
  const body = [];
  const titleScope = cell.querySelector('.cmp-mosaic-grid__title .cmp-title, .cmp-mosaic-grid__title h1, .cmp-mosaic-grid__title h2, .cmp-mosaic-grid__title h3, .cmp-mosaic-grid__title h4, .cmp-mosaic-grid__title h5, .cmp-mosaic-grid__title h6, .cmp-mosaic-grid__title');
  const h = titleScope ? heading(document, titleScope, href) : null;
  if (h) body.push(h);
  richText(cell.querySelector('.cmp-mosaic-grid__text'), document).forEach((n) => body.push(n));
  const cta = text(cell.querySelector('.cmp-mosaic-grid__link'));
  if (cta && href) {
    const p = document.createElement('p');
    p.append(makeLink(document, href, cta));
    body.push(p);
  }
  const img = makeImage(cell.querySelector('.cmp-mosaic-grid__img') || cell, document);
  if (!body.length && !img) return null;
  return [img ? [img] : '', body];
}

function promoRow(item, document) {
  const wrapper = item.querySelector('a.cmp-promo-tracking') || item.closest('a');
  const href = realHref(wrapper);
  const body = [];
  const titleEl = item.querySelector('.cmp-promo__content__title, h1, h2, h3, h4, h5, h6, .cmp-download__title');
  const h = titleEl ? heading(document, titleEl, href) : null;
  if (h) body.push(h);
  item.querySelectorAll('.cmp-promo__content__desc, .cmp-promo__content__subtitle').forEach((d) => {
    richText(d, document).forEach((n) => body.push(n));
  });
  const label = text(item.querySelector('.cmp-promo__content__link-label'));
  if (label && href) {
    const p = document.createElement('p');
    p.append(makeLink(document, href, label));
    body.push(p);
  }
  // Fallback for non-promo slides (download cards, profiles): text lines and links.
  if (!item.querySelector('.cmp-promo__content')) {
    item.querySelectorAll('.cmp-download__description, .cmp-profile-promo__role, .cmp-text p').forEach((d) => {
      richText(d, document).forEach((n) => body.push(n));
    });
    item.querySelectorAll('a[href]').forEach((a) => {
      const h2 = realHref(a);
      if (!h2 || a === wrapper && body[0] && body[0].querySelector('a') || !text(a)) return;
      const p = document.createElement('p');
      p.append(makeLink(document, h2, text(a)));
      body.push(p);
    });
  }
  const img = makeImage(item.querySelector('.cmp-promo__image') || item, document);
  if (!body.length && !img) return null;
  return [img ? [img] : '', body];
}

function detectVariant(element, cells) {
  const scope = element.closest('.cmp-mosaic-grid') || element.querySelector('.cmp-mosaic-grid') || element;
  const ancestry = [];
  for (let a = scope, i = 0; a && i < 6; a = a.parentElement, i += 1) ancestry.push(a);
  const has = (cls) => ancestry.some((a) => a.classList && a.classList.contains(cls))
    || !!element.querySelector(`.${cls}`);
  if (element.matches('.cmp-carousel-scrollbar__download, .promocontainerv2') || element.closest('.cmp-carousel-scrollbar__download')) return 'cyan';
  if (has('theme__surface--accessible-green')) return 'green';
  if (has('theme__surface--accessible-teal')
    || cells.some((c) => c.matches('.cmp-mosaic-grid__cell--blue, .cmp-mosaic-grid__cell--teal'))) return 'teal';
  if (has('cmp-mosaic-grid--no-gap')) return 'cyan-2';
  if (cells.some((c) => c.querySelector('.cmp-mosaic-grid__panel--with-gradient, .cmp-mosaic-grid__tile-gradient') || c.matches('.cmp-mosaic-grid__tile-gradient'))) {
    return has('theme__surface--black') ? 'image' : 'overlay';
  }
  return null;
}

export default function parse(element, { document, params }) {
  let mosaicCells = [...element.querySelectorAll('.cmp-mosaic-grid__cell')];
  if (element.matches('.cmp-mosaic-grid__cell')) mosaicCells = [element];
  const extraColumns = [];

  // A single claimed tile column: merge the consecutive claimed sibling columns.
  if (mosaicCells.length === 1 && element.parentElement
    && element.parentElement.classList.contains('cmp-mosaic-grid__tiles')) {
    let next = element.nextElementSibling;
    while (next && next.hasAttribute('data-excat-block')
      && next.querySelectorAll('.cmp-mosaic-grid__cell').length === 1
      && !next.querySelector('[data-excat-block]')) {
      extraColumns.push(next);
      mosaicCells.push(next.querySelector('.cmp-mosaic-grid__cell'));
      next = next.nextElementSibling;
    }
  }

  const rows = [];
  if (mosaicCells.length) {
    mosaicCells.forEach((c) => {
      const r = mosaicRow(c, document);
      if (r) rows.push(r);
    });
  } else {
    let items = [...element.querySelectorAll('.swiper-slide')];
    if (!items.length) items = [...element.querySelectorAll('.promo, .cmp-promo-container__content-item')];
    items.forEach((it) => {
      const r = promoRow(it, document);
      if (r) rows.push(r);
    });
  }

  if (!rows.length) return;

  const variant = detectVariant(element, mosaicCells);
  const name = variant ? `cards-tile (${variant})` : 'cards-tile';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: rows });
  element.replaceWith(block);
  extraColumns.forEach((c) => c.remove());
}
