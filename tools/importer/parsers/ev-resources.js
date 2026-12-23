/* eslint-disable */
/* global WebImporter */

/**
 * ev-resources parser (shared block, content-landing usage).
 *
 * The ev-resources decorator classifies rows by content:
 *   - picture + label paragraphs (no heading) -> icon link item (first link
 *     becomes the item link, so the row carries no second link)
 *   - picture + heading                        -> "Get in touch" profile card
 *     (name heading, first paragraph = title, rest = bio)
 *   - heading-only row                         -> band / slider heading
 * Source shapes:
 *   0. event detail pages: the whole resources band (see parseEventBand).
 *   1. list-image "column with logo link" (icon, linked title, text, CTA) ->
 *      one icon item row each: [icon, <p><a>title</a></p>, description].
 *   2. profile-promo carousel (swiper wrapper / slides) -> one profile row
 *      each: [photo, <h3>name</h3>, role, email, phone].
 */

function text(el) {
  return (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function bestSrc(img) {
  const src = img.getAttribute('src') || '';
  if (src && !src.startsWith('data:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  // DM URLs contain commas (fit=stretch,1): split only before the next URL
  const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (!candidates.length) return img.getAttribute('data-src') || src;
  candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
  return candidates[0][0];
}

function imageCell(document, img) {
  if (!img) return null;
  const src = bestSrc(img);
  if (!src || src.startsWith('data:')) return null;
  const out = document.createElement('img');
  out.src = src;
  out.alt = img.getAttribute('alt') || '';
  return out;
}

function isRealHref(href) {
  return href && !/^(#|javascript:)/i.test(href.trim());
}

function para(document, content) {
  const p = document.createElement('p');
  if (typeof content === 'string') p.textContent = content;
  else p.append(content);
  return p;
}

function link(document, href, label) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = label;
  return a;
}

function parseListItems(document, items) {
  return items.map((item) => {
    const cell = [];
    const img = imageCell(document, item.querySelector('img'));
    if (img) cell.push(img);
    const titleEl = item.querySelector('h1, h2, h3, h4, h5, h6, .cmp-title__text');
    const titleLink = titleEl && titleEl.querySelector('a[href]');
    const anyLink = [...item.querySelectorAll('a[href]')].find((a) => isRealHref(a.getAttribute('href')));
    const href = (titleLink && isRealHref(titleLink.getAttribute('href')) && titleLink.getAttribute('href'))
      || (anyLink && anyLink.getAttribute('href'));
    const title = text(titleEl);
    if (title) cell.push(para(document, href ? link(document, href, title) : title));
    item.querySelectorAll('.cmp-text p, .cmp-list-image-v2__text > p').forEach((p) => {
      const t = text(p);
      if (t) cell.push(para(document, t));
    });
    // a CTA with its own target (other than the item link) stays as plain label
    item.querySelectorAll('.cmp-btn a[href], .button a[href]').forEach((a) => {
      const t = text(a);
      if (!t || a.getAttribute('href') === href) return;
      cell.push(para(document, t));
    });
    return [cell];
  });
}

function parseProfiles(document, slides) {
  return slides.map((slide) => {
    const cell = [];
    const img = imageCell(document, slide.querySelector('.cmp-profile-promo__image img, img'));
    if (img) cell.push(img);
    const nameEl = slide.querySelector('.cmp-profile-promo__name, h1, h2, h3, h4, h5, h6');
    const nameLink = slide.querySelector('.cmp-profile-promo__name a[href], a[href*="/profiles."]');
    const name = text(nameEl) || text(nameLink) || (slide.querySelector('img') && slide.querySelector('img').getAttribute('alt')) || '';
    if (name) {
      const h = document.createElement('h3');
      const href = nameLink && nameLink.getAttribute('href');
      if (isRealHref(href)) h.append(link(document, href, name));
      else h.textContent = name;
      cell.push(h);
    }
    const role = slide.querySelector('.cmp-profile-promo__title');
    if (text(role)) cell.push(para(document, text(role)));
    slide.querySelectorAll('.cmp-profile-promo__description p, .cmp-profile-promo__text p').forEach((p) => {
      if (text(p)) cell.push(para(document, text(p)));
    });
    slide.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((a) => {
      const t = text(a) || a.getAttribute('href').replace(/^(mailto|tel):/, '');
      cell.push(para(document, link(document, a.getAttribute('href'), t)));
    });
    return [cell];
  });
}

// Event detail pages (webcast-detail): the whole resources band
// (div.cmp-event-details__link-list--padding-top-bottom) is one ev-resources
// block, whichever part of it the catalog selected (link list, profile slider):
//   - "Get in touch" heading row (heading-only row = slider title)
//   - one profile row per slide: [photo] [h4 name link, location, bio]
//   - speaker text (host / panelists text-v2) as one heading + text row
//   - one icon item row per link-list entry: [icon] [p > a label]
// Options: flush (no empty accordion above the list), banded (the page shows
// the empty grey dcom-theme2-13 band), three-up (data-desktop-slides="3").
const EVENT_BAND = 'div.cmp-event-details__link-list--padding-top-bottom';

function headingOf(document, el, level) {
  const h = document.createElement(level);
  h.textContent = text(el);
  return h;
}

function parseEventBand(document, band) {
  const rows = [];
  const accordion = band.querySelector('.accordionv3, .cmp-accordion-v3');
  const pieces = band.querySelectorAll('.cmp-meet-author, .swiper-slide, .text-v2, .cmp-link-list-v3__content__list-item');
  let slides = 0;
  pieces.forEach((piece) => {
    if (piece.matches('.cmp-meet-author')) {
      const h = piece.querySelector('h1, h2, h3, h4, h5, h6');
      if (text(h)) rows.push([[headingOf(document, h, 'h3')]]);
      return;
    }
    if (piece.matches('.swiper-slide')) {
      const promo = piece.querySelector('.cmp-profile-promo');
      if (!promo) return;
      slides += 1;
      const img = imageCell(document, promo.querySelector('.cmp-profile-promo__image img, img'));
      const body = [];
      const nameEl = promo.querySelector('.cmp-profile-promo__name');
      const nameLink = nameEl && nameEl.querySelector('a[href]');
      const name = text(nameEl) || (img && img.alt) || '';
      if (name) {
        const h = document.createElement('h4');
        const href = nameLink && nameLink.getAttribute('href');
        if (isRealHref(href)) h.append(link(document, href, name));
        else h.textContent = name;
        body.push(h);
      }
      const role = promo.querySelector('.cmp-profile-promo__title');
      if (text(role)) body.push(para(document, text(role)));
      const bio = promo.querySelector('.cmp-profile-promo__bio');
      if (bio) {
        const ps = [...bio.querySelectorAll('p')].filter((p) => text(p));
        if (ps.length) ps.forEach((p) => body.push(para(document, text(p))));
        else if (text(bio)) body.push(para(document, text(bio)));
      }
      promo.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((a) => {
        const t = text(a) || a.getAttribute('href').replace(/^(mailto|tel):/, '');
        body.push(para(document, link(document, a.getAttribute('href'), t)));
      });
      rows.push(img ? [[img], body] : [body]);
      return;
    }
    if (piece.matches('.text-v2')) {
      if (piece.closest('.swiper-slide, .cmp-meet-author')) return;
      const cell = [];
      piece.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li').forEach((n) => {
        if (n.tagName === 'P' && n.closest('li')) return;
        const t = text(n);
        if (!t) return;
        if (/^H/.test(n.tagName)) {
          cell.push(headingOf(document, n, 'h4'));
          return;
        }
        // keep line breaks, bold and links (several names per paragraph)
        const p = document.createElement('p');
        [...n.cloneNode(true).childNodes].forEach((c) => p.append(c));
        p.querySelectorAll('*').forEach((e) => {
          [...e.attributes].forEach((a) => { if (!(e.tagName === 'A' && a.name === 'href')) e.removeAttribute(a.name); });
          if (e.tagName === 'SPAN') e.replaceWith(...e.childNodes);
        });
        cell.push(p);
      });
      if (cell.length) rows.push([cell]);
      return;
    }
    // link-list item: icon + label link (the hidden dropdown entry has no link)
    if (piece.matches('.cmp-link-list-v3__dropdown') || piece.hidden) return;
    const a = [...piece.querySelectorAll('a[href]')].find((x) => isRealHref(x.getAttribute('href')));
    const label = text(piece.querySelector('.cmp-link-list-v3__content__list-item-label')) || text(a);
    if (!label) return;
    const img = imageCell(document, piece.querySelector('img'));
    const labelP = para(document, a ? link(document, a.getAttribute('href'), label) : label);
    rows.push(img ? [[img], [labelP]] : [[labelP]]);
  });

  const options = [];
  const hasText = !!band.querySelector('.text-v2:not(.swiper-slide *):not(.cmp-meet-author *)');
  if (!accordion && !hasText) options.push('flush');
  const band2 = [...band.ownerDocument.querySelectorAll('div.dcom-theme2-13')]
    .find((b) => !b.closest('.cmp-layout-container--hide, [data-excat-drop]'));
  if (band2) options.push('banded');
  if (band.querySelector('[data-desktop-slides="3"]') && slides > 0) options.push('three-up');
  const name = options.length ? `ev-resources (${options.join(', ')})` : 'ev-resources';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: rows.length ? rows : [['']] });
  band.replaceWith(block);
}

export default function parse(element, { document, params }) {
  const band = element.matches(EVENT_BAND) ? element : element.closest(EVENT_BAND);
  if (band) {
    parseEventBand(document, band);
    return;
  }
  let cells = [];
  const slides = [...element.querySelectorAll('.swiper-slide, .cmp-profile-promo')]
    .filter((s) => s.matches('.swiper-slide') || !s.closest('.swiper-slide'))
    .filter((s) => s.querySelector('.cmp-profile-promo__image, .cmp-profile-promo__name, .cmp-profile-promo__title'));
  if (element.matches('.cmp-profile-promo') && !slides.length) slides.push(element);

  if (slides.length) {
    cells = parseProfiles(document, slides);
  } else {
    let items = [...element.querySelectorAll('.cmp-list-image-v2__body')];
    if (!items.length) items = [...element.querySelectorAll(':scope > div')].filter((d) => text(d) || d.querySelector('img'));
    if (!items.length) items = [element];
    cells = parseListItems(document, items);
  }

  cells = cells.filter((r) => r[0].length);
  if (!cells.length) cells = [['']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'ev-resources', cells });
  element.replaceWith(block);
}
