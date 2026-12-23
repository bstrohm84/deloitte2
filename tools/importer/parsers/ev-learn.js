/* eslint-disable */
/* global WebImporter */

/**
 * ev-learn parser (shared site block, webcast-detail usage).
 *
 * Source: the event pages' "Learn more about" horizontal link list
 * (div.cmp-link-list-v3__horizontal-list-dropdown). The ev-learn decorator reads
 * one cell: a title (heading or paragraph) then a list of links; without a title
 * the links stay inline (ev-learn-untitled).
 * The hidden overflow dropdown entry (button + empty list) is not content.
 */

function text(el) {
  return (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function isRealHref(href) {
  return href && !/^(#|javascript:)/i.test(href.trim());
}

export default function parse(element, { document }) {
  const list = element.matches('.cmp-link-list-v3') ? element : (element.querySelector('.cmp-link-list-v3') || element);
  const cell = [];
  const title = list.querySelector('.cmp-link-list-v3__content__title, h1, h2, h3, h4, h5, h6');
  if (text(title)) {
    const h = document.createElement('h4');
    h.textContent = text(title);
    cell.push(h);
  }
  const ul = document.createElement('ul');
  list.querySelectorAll('li.cmp-link-list-v3__content__list-item').forEach((li) => {
    if (li.matches('.cmp-link-list-v3__dropdown') || li.hidden) return;
    const a = [...li.querySelectorAll('a[href]')].find((x) => isRealHref(x.getAttribute('href')));
    const label = text(a) || text(li);
    if (!label) return;
    const item = document.createElement('li');
    if (a) {
      const link = document.createElement('a');
      link.href = a.getAttribute('href');
      link.textContent = label;
      item.append(link);
    } else item.textContent = label;
    ul.append(item);
  });
  if (ul.children.length) cell.push(ul);
  if (!cell.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'ev-learn', cells: [[cell]] });
  element.replaceWith(block);
}
