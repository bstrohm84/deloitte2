/* eslint-disable */
/* global WebImporter */

/**
 * columns-gallery: Deloitte photo collage (div.photo-collage).
 * One row, one cell per collage item (picture + optional caption).
 */

function text(el) {
  return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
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
  const img = [...scope.querySelectorAll('img')].find((i) => bestSrc(i));
  if (!img) return null;
  const out = document.createElement('img');
  out.src = bestSrc(img);
  out.alt = img.getAttribute('alt') || '';
  return out;
}

export default function parse(element, { document, params }) {
  let items = [...element.querySelectorAll('.cmp-photo-collage__item')];
  if (!items.length) {
    // Fallback: every image is one gallery item.
    items = [...element.querySelectorAll('img')].map((img) => img.closest('picture') || img);
  }

  const row = [];
  items.forEach((item) => {
    const cell = [];
    const img = item.tagName === 'IMG' ? makeImage(item.parentElement || item, document) : makeImage(item, document);
    if (img) cell.push(img);
    const capEl = item.querySelector && item.querySelector('figcaption, .cmp-photo-collage__caption, .cmp-image__title');
    if (capEl && text(capEl)) {
      const p = document.createElement('p');
      p.textContent = text(capEl);
      cell.push(p);
    }
    if (cell.length) row.push(cell);
  });

  if (!row.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-gallery', cells: [row] });
  element.replaceWith(block);
}
