/* eslint-disable */
/* global WebImporter */

/**
 * cta-banner parser (new block of this run, blocks/cta-banner).
 *
 * Block contract (blocks/cta-banner/cta-banner.js): one row, one cell. A
 * heading becomes the title, a paragraph holding only a link becomes the
 * button beside it, any other paragraph is the supporting text under the
 * divider.
 *
 * Source: Deloitte Insights CTA (div.cmp-di-cta__container): an h4 title
 * (div.cmp-di-title), a button (div.cmp-di-cta__button-container a) and the
 * secondary rich text (div.element__secondary .cmp-text). Also accepts the
 * plain CTA markup (.cmp-cta__container-text / .cmp-cta__button-wrapper).
 */

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function absolute(href) {
  if (!href) return href;
  if (href.startsWith('/content/dam/')) return `https://www.deloitte.com${href}`;
  return href;
}

export default function parse(element, { document }) {
  const root = element.querySelector('.cmp-di-cta__container, .cmp-cta__container') || element;
  const cell = [];

  const heading = root.querySelector('.cmp-di-title__text, .cmp-title__text, h1, h2, h3, h4, h5, h6');
  if (heading && text(heading)) {
    const h = document.createElement('h2');
    h.textContent = text(heading);
    cell.push(h);
  }

  root.querySelectorAll('.cmp-di-cta__button-container a[href], .cmp-cta__button-wrapper a[href], .button-container a[href]').forEach((a) => {
    const label = text(a);
    if (!label || cell.some((n) => n.tagName === 'P' && n.querySelector(`a[href="${a.getAttribute('href')}"]`))) return;
    const p = document.createElement('p');
    const link = document.createElement('a');
    link.setAttribute('href', absolute(a.getAttribute('href')));
    link.textContent = label;
    p.append(link);
    cell.push(p);
  });

  root.querySelectorAll('.element__secondary .cmp-text > *, .cmp-di-cta__container-text .cmp-text > *').forEach((n) => {
    if (!text(n) || n.closest('.cmp-di-cta__button-container, .button-container')) return;
    if (cell.includes(n)) return;
    n.querySelectorAll('a[href^="/content/dam/"]').forEach((a) => a.setAttribute('href', absolute(a.getAttribute('href'))));
    cell.push(n);
  });

  if (!cell.length) return;
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'cta-banner', cells: [[cell]] }));
}
