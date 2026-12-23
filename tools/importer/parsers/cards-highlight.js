/* eslint-disable */
/* global WebImporter */

/**
 * cards-highlight parser (Deloitte promo container, multiple rows of
 * text-only "services" promos).
 *
 * Output (blocks/cards-highlight/cards-highlight.js), one row per card:
 *   [title heading, description text, optional link]
 * Empty promo slots (no title, no text) are skipped; a container without any
 * authored card is left untouched (no empty block).
 */

function text(el) {
  return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
}

export default function parse(element, { document, params }) {
  const promos = [...element.querySelectorAll('.promo, .cmp-promo__content')]
    .filter((p, i, all) => !all.some((o) => o !== p && o.contains(p)));

  const cells = [];
  promos.forEach((promo) => {
    const content = [];
    const title = promo.querySelector('.cmp-promo__content__title, h2, h3, h4');
    const desc = promo.querySelector('.cmp-promo__content__desc');
    const link = promo.querySelector('a[href]');

    if (text(title)) {
      const h = document.createElement('h3');
      h.textContent = text(title);
      content.push(h);
    }
    if (desc && text(desc)) {
      const paras = [...desc.querySelectorAll('p')].filter((p) => text(p));
      if (paras.length) paras.forEach((p) => content.push(p));
      else {
        const p = document.createElement('p');
        p.textContent = text(desc);
        content.push(p);
      }
    }
    if (!content.length) return;

    const href = link && link.getAttribute('href');
    if (href && !href.startsWith('#') && !/^javascript:/i.test(href)) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.setAttribute('href', href);
      a.textContent = text(promo.querySelector('.cmp-promo__content__link, .cmp-promo__link')) || text(title) || href;
      p.append(a);
      content.push(p);
    }
    cells.push([content]);
  });

  // An empty promo container (no authored card) produces no block.
  if (!cells.length) return;

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-highlight', cells });
  element.replaceWith(block);
}
