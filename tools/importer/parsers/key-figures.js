/* eslint-disable */
/* global WebImporter */

/**
 * key-figures parser (Deloitte statistics cards).
 *
 * Block contract (blocks/key-figures/key-figures.js): one row per figure,
 * two cells: figure | caption.
 *
 * Source forms:
 *  - div.statistics.cmp-statistics (whole component: optional header title +
 *    cmp-statistics__wrapper with number containers). The header title stays
 *    as default content before the block.
 *  - div.cmp-statistics__wrapper (page-specific claim, cards only).
 *  - promo container grid (cyber.html): each promo item = linked title | description.
 */

function text(el) {
  return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
}

function captionFrom(container, document) {
  const nodes = [];
  container.querySelectorAll('.text-v2 .cmp-text, .cmp-statistics__description').forEach((t) => {
    if (!text(t)) return;
    const kids = [...t.children].filter((c) => text(c));
    if (kids.length) {
      kids.forEach((c) => {
        c.removeAttribute('style');
        nodes.push(c);
      });
    }
    else {
      const p = document.createElement('p');
      p.textContent = text(t);
      nodes.push(p);
    }
  });
  return nodes;
}

function statRows(element, document) {
  const rows = [];
  element.querySelectorAll('.cmp-statistics__content--number-container, .cmp-statistics__text').forEach((item) => {
    // avoid double-selecting cmp-statistics__text inside a number container
    if (item.classList.contains('cmp-statistics__text')
      && item.closest('.cmp-statistics__content--number-container')) return;
    const titleEl = item.querySelector('.cmp-title, .title-v2');
    const figure = text(titleEl);
    if (!figure) return;
    const value = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = figure;
    value.append(strong);
    rows.push([value, captionFrom(item, document)]);
  });
  return rows;
}

function promoRows(element, document) {
  const rows = [];
  element.querySelectorAll('.promo').forEach((promo) => {
    const titleEl = promo.querySelector('.cmp-promo__content__title, h2, h3, h4');
    const title = text(titleEl);
    if (!title) return;
    const link = promo.querySelector('a[href]');
    const value = document.createElement('p');
    const strong = document.createElement('strong');
    if (link && link.getAttribute('href') && !/^(#|javascript:)/i.test(link.getAttribute('href'))) {
      const a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = title;
      strong.append(a);
    } else {
      strong.textContent = title;
    }
    value.append(strong);
    const desc = text(promo.querySelector('.cmp-promo__content__desc'));
    const p = document.createElement('p');
    p.textContent = desc;
    rows.push([value, desc ? [p] : '']);
  });
  return rows;
}

export default function parse(element, { document, params }) {
  let cells = statRows(element, document);
  if (!cells.length) cells = promoRows(element, document);
  if (!cells.length) return;

  // Component header title / subtitle -> default content above the block.
  const header = element.querySelector('.cmp-statistics__content-header');
  const before = [];
  if (header) {
    header.querySelectorAll('h1, h2, h3, h4, h5, h6, p').forEach((n) => {
      if (text(n)) before.push(n);
    });
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'key-figures', cells });
  if (before.length) {
    const frag = document.createDocumentFragment();
    before.forEach((n) => frag.append(n));
    frag.append(block);
    element.replaceWith(frag);
  } else {
    element.replaceWith(block);
  }
}
