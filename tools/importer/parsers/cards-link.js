/* eslint-disable */
/* global WebImporter */

/**
 * cards-link parser (Deloitte download / link cards).
 *
 * Claimed element forms: a layout wrapper (responsivegrid) or the
 * promocontainerv2 carousel itself, holding one swiper slide per card.
 *
 * Output (blocks/cards-link/cards-link.js), one row per card:
 *   [body: title heading, description, links]
 * The source download icon is a font glyph (no image, no project icon), so
 * no icon cell is written.
 *
 * Card sources, in order of preference:
 *   - .cmp-download__container (title + text links, e.g. Download / View PDF)
 *   - fallback: any other swiper slide / promo (heading, text lines, links,
 *     image), e.g. when the generic catalog selector lands on a profile promo.
 */

function text(el) {
  return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
}

function makeLink(document, a) {
  const link = document.createElement('a');
  link.setAttribute('href', a.getAttribute('href'));
  link.textContent = text(a);
  return link;
}

function linksParagraphs(document, root) {
  const out = [];
  [...root.querySelectorAll('a[href]')].filter((a) => text(a)).forEach((a) => {
    const p = document.createElement('p');
    p.append(makeLink(document, a));
    out.push(p);
  });
  return out;
}

function fromDownload(document, item) {
  const body = [];
  const title = item.querySelector('.cmp-download__title');
  if (text(title)) {
    const h = document.createElement('h3');
    h.textContent = text(title);
    body.push(h);
  }
  const desc = item.querySelector('.cmp-download__description, .cmp-download__text');
  if (text(desc)) {
    const p = document.createElement('p');
    p.textContent = text(desc);
    body.push(p);
  }
  const linkRoot = item.querySelector('.cmp-download__text-links, .cmp-download__action') || item;
  body.push(...linksParagraphs(document, linkRoot));
  return body;
}

function fromGeneric(document, item) {
  const body = [];
  const heading = item.querySelector('h1, h2, h3, h4, h5, h6, [class*="__title"], [class*="__name"]');
  if (text(heading)) {
    const h = document.createElement('h3');
    const a = heading.querySelector('a[href]');
    if (a) h.append(makeLink(document, a));
    else h.textContent = text(heading);
    body.push(h);
  }
  // Text lines: paragraphs plus title/description-like wrappers (e.g. a
  // role line), outermost only, skipping the heading and link-only lines.
  const lines = [...item.querySelectorAll('p, [class*="__title"], [class*="__subtitle"], [class*="__desc"], [class*="__bio"]')]
    .filter((el) => text(el) && el !== heading && !(heading && (heading.contains(el) || el.contains(heading))))
    .filter((el) => !el.querySelector('a') || text(el) !== [...el.querySelectorAll('a')].map(text).join(' '));
  lines.filter((el, i, all) => !all.some((o) => o !== el && o.contains(el))).forEach((el) => {
    if (el.tagName === 'P') { body.push(el); return; }
    const p = document.createElement('p');
    p.textContent = text(el);
    body.push(p);
  });
  [...item.querySelectorAll('a[href]')]
    .filter((a) => text(a) && !(heading && heading.contains(a)) && !a.closest('p'))
    .forEach((a) => {
      const p = document.createElement('p');
      p.append(makeLink(document, a));
      body.push(p);
    });
  return body;
}

// Hyperlinked icon CTAs (div.cta.cmp-cta__standard-img--hyperlinked, e.g. the
// contact page's Job Search / US office locations / Submit RFP column): one card
// per CTA = [icon image | h3 title link, description]. The catalog claims each
// CTA separately, so the first one collects its sibling CTAs into one block
// (the import skips the claimed siblings once they leave the page).
const HYPERLINKED_CTA = 'div.cta.cmp-cta__standard-img--hyperlinked';

function ctaImage(document, cta) {
  const img = cta.querySelector('.cmp-cta__img-container img');
  let src = img && img.getAttribute('src');
  if (!src || src.startsWith('data:')) {
    const dm = cta.querySelector('[data-asset-path][data-imageserver]');
    if (dm) {
      const mods = dm.getAttribute('data-urlmodifiers') || '';
      src = `${dm.getAttribute('data-imageserver')}${dm.getAttribute('data-asset-path')}?$Responsive$${mods ? `&${mods}` : ''}&wid=400&dpr=off`;
    }
  }
  if (!src) return '';
  const image = document.createElement('img');
  image.setAttribute('src', src);
  image.setAttribute('alt', (img && img.getAttribute('alt')) || '');
  return image;
}

function fromHyperlinkedCta(document, cta) {
  const title = text(cta.querySelector('.cmp-title__text, h1, h2, h3, h4, h5, h6'));
  if (!title) return null;
  const a = cta.querySelector('a[href]');
  const body = [];
  const h = document.createElement('h3');
  if (a) {
    const link = document.createElement('a');
    link.setAttribute('href', a.getAttribute('href'));
    link.textContent = title;
    h.append(link);
  } else {
    h.textContent = title;
  }
  body.push(h);
  const desc = text(cta.querySelector('.element__secondary, .cmp-cta__description'));
  if (desc) {
    const p = document.createElement('p');
    p.textContent = desc;
    body.push(p);
  }
  return [ctaImage(document, cta), body];
}

function parseHyperlinkedCtas(element, document) {
  let ctas;
  if (element.matches(HYPERLINKED_CTA)) {
    ctas = [element];
    let next = element.nextElementSibling;
    while (next) {
      const after = next.nextElementSibling;
      if (next.matches(HYPERLINKED_CTA)) ctas.push(next);
      next = after;
    }
  } else {
    ctas = [...element.querySelectorAll(HYPERLINKED_CTA)];
  }
  const cells = ctas.map((c) => fromHyperlinkedCta(document, c)).filter(Boolean);
  ctas.forEach((c) => { if (c !== element) c.remove(); });
  if (!cells.length) { element.remove(); return; }
  const width = Math.max(...cells.map((r) => r.length));
  cells.forEach((r) => { while (r.length < width) r.unshift(''); });
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'cards-link', cells }));
}

export default function parse(element, { document, params }) {
  if ((element.matches(HYPERLINKED_CTA) || element.querySelector(HYPERLINKED_CTA))
    && !element.querySelector('.cmp-download__container, .swiper-slide')) {
    parseHyperlinkedCtas(element, document);
    return;
  }
  let items = [...element.querySelectorAll('.cmp-download__container')]
    .filter((c, i, all) => !all.some((o) => o !== c && o.contains(c)));
  let build = fromDownload;
  if (!items.length) {
    items = [...element.querySelectorAll('.swiper-slide')];
    build = fromGeneric;
  }

  const cells = [];
  items.forEach((item) => {
    const body = build(document, item);
    if (!body.length) return;
    const img = build === fromGeneric ? item.querySelector('img') : null;
    if (img && img.getAttribute('src') && !img.getAttribute('src').startsWith('data:')) {
      const image = document.createElement('img');
      image.setAttribute('src', img.getAttribute('src'));
      image.setAttribute('alt', img.getAttribute('alt') || '');
      cells.push([image, body]);
    } else {
      cells.push(build === fromGeneric ? ['', body] : [body]);
    }
  });

  // Keep rows even when some fallback cards carry an image and others not.
  const width = Math.max(1, ...cells.map((r) => r.length));
  cells.forEach((r) => { while (r.length < width) r.unshift(''); });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-link', cells });
  element.replaceWith(block);
}
