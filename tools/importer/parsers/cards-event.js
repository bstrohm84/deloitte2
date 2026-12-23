/* eslint-disable */
/* global WebImporter */

/**
 * cards-event parser (Deloitte events promo cards).
 *
 * Claimed element forms: div.cmp-event-details__card-wrapper (cards only) or
 * df-event-details (whole event listing component).
 *
 * Output (blocks/cards-event/cards-event.js), one row per event:
 *   [image] [title heading, type, date line, description, links] [badge]
 * No category cell: the source cards carry no per-card category.
 *
 * Variant `filterable`: the enclosing df-filter-page has a category tab bar
 * (df-filter-bar advanced-filter nav tabs) with two or more categories.
 */

function text(el) {
  return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
}

function makeLink(document, href, label) {
  const a = document.createElement('a');
  a.setAttribute('href', href);
  a.textContent = label;
  return a;
}

function buildImage(document, card) {
  const img = card.querySelector('.cmp-events-promo__image img, img');
  if (!img) return '';
  let src = img.getAttribute('src') || '';
  if (!src || src.startsWith('data:')) {
    const srcset = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
    const first = srcset.split(',').map((c) => c.trim().split(/\s+/)[0]).filter(Boolean).pop();
    src = first || img.getAttribute('data-src') || src;
  }
  if (!src || src.startsWith('data:')) return '';
  const out = document.createElement('img');
  out.setAttribute('src', src);
  out.setAttribute('alt', img.getAttribute('alt') || '');
  return out;
}

function buildBody(document, card) {
  const body = [];

  const titleEl = card.querySelector('.cmp-events-promo__title');
  if (titleEl && text(titleEl)) {
    const h = document.createElement('h3');
    const a = titleEl.querySelector('a[href]');
    if (a) h.append(makeLink(document, a.getAttribute('href'), text(a)));
    else h.textContent = text(titleEl);
    body.push(h);
  }

  const type = text(card.querySelector('.cmp-events-promo__event-type'));
  const subtype = text(card.querySelector('.cmp-events-promo__event-subtype'));
  if (type || subtype) {
    const p = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = type && subtype ? `${type}: ${subtype}` : (type || subtype);
    p.append(strong);
    body.push(p);
  }

  const dateEl = card.querySelector('.cmp-events-promo__event-date');
  if (dateEl) {
    const parts = [
      text(dateEl.querySelector('.cmp-events-promo__event-day')),
      text(dateEl.querySelector('.cmp-events-promo__event-month')),
      text(dateEl.querySelector('.cmp-events-promo__event-time')),
    ].filter(Boolean);
    const line = parts.length ? parts.join(' | ') : text(dateEl);
    if (line) {
      const p = document.createElement('p');
      p.textContent = line;
      body.push(p);
    }
  }

  const desc = card.querySelector('.cmp-events-promo__description');
  if (desc && text(desc)) {
    const paras = [...desc.querySelectorAll('p')].filter((p) => text(p));
    if (paras.length) paras.forEach((p) => body.push(p));
    else {
      const p = document.createElement('p');
      p.textContent = text(desc);
      body.push(p);
    }
  }

  const links = [...card.querySelectorAll('.cmp-events-promo__links a[href]')].filter((a) => text(a));
  if (links.length) {
    const p = document.createElement('p');
    links.forEach((a, i) => {
      if (i) p.append(' | ');
      p.append(makeLink(document, a.getAttribute('href'), text(a)));
    });
    body.push(p);
  }

  return body;
}

function buildBadge(card) {
  const box = card.querySelector('.cmp-events-promo__image__event-date-month');
  if (!box) return '';
  const day = text(box.querySelector('.cmp-events-promo__image__event-date'));
  const month = text(box.querySelector('.cmp-events-promo__image__event-month'));
  return [day, month].filter(Boolean).join(' ') || text(box);
}

export default function parse(element, { document, params }) {
  const cards = [...element.querySelectorAll('.events-promo, .cmp-events-promo-v2')]
    .filter((c, i, all) => !all.some((o) => o !== c && o.contains(c)));

  const cells = [];
  cards.forEach((card) => {
    const body = buildBody(document, card);
    if (!body.length) return;
    cells.push([buildImage(document, card), body, buildBadge(card)]);
  });

  const filterPage = element.closest('df-filter-page');
  // Category tabs other than "All": a single extra tab (e.g. only "Virtual")
  // is the plain event listing; several category tabs make it filterable.
  const tabs = filterPage
    ? [...filterPage.querySelectorAll('df-filter-bar .cmp-advanced-filter-bar__nav-tab-label')]
      .map((t) => text(t)).filter((t) => t && !/^all$/i.test(t))
    : [];
  const filterable = tabs.length >= 2;

  const name = filterable ? 'cards-event (filterable)' : 'cards-event';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
