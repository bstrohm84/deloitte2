/* eslint-disable */
/* global WebImporter */

/**
 * cards-news parser.
 *
 * Block contract (blocks/cards-news/cards-news.js): one row per item,
 *   cell 1 = meta (date + location, or the item image for list-image items),
 *   cell 2 = body (linked heading + summary),
 *   cell 3 (optional) = comma-separated categories (none in the source).
 *
 * Source forms:
 *   - df-filter-page with df-press-releases (news.html): press-release list,
 *     `filter-tabs` option (the source has a filter bar).
 *   - list-image-v2 lists (alumni, internships, our-thinking): the catalog
 *     claims either the whole list or each item separately. When one item is
 *     claimed, the following sibling items that are also claimed
 *     (data-excat-block) are folded into the same block.
 */

const ITEM_SEL = '.cmp-press-releases__news-list, .cmp-list-image-v2__body';

function realHref(a) {
  if (!a) return null;
  const href = (a.getAttribute('href') || '').trim();
  if (!href || href === '#' || /^javascript:/i.test(href)) return null;
  return href;
}

function imageFrom(scope, document) {
  const src = scope.querySelector('img');
  if (!src) return null;
  let url = src.getAttribute('src') || src.getAttribute('data-src') || '';
  if (!url || url.startsWith('data:')) {
    const set = src.getAttribute('srcset') || src.getAttribute('data-srcset') || '';
    const first = set.split(',')[0];
    if (first) url = first.trim().split(/\s+/)[0];
  }
  if (!url) return null;
  const img = document.createElement('img');
  img.src = url;
  img.alt = src.getAttribute('alt') || '';
  return img;
}

function headingFrom(scope, document, fallbackHref) {
  const h = scope.querySelector('h1, h2, h3, h4, h5, h6');
  if (!h) return null;
  const text = h.textContent.replace(/\s+/g, ' ').trim();
  if (!text) return null;
  const out = document.createElement(h.tagName.toLowerCase());
  const link = h.querySelector('a');
  const href = realHref(link) || fallbackHref;
  if (href) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    if (link && link.getAttribute('target')) a.setAttribute('target', link.getAttribute('target'));
    out.append(a);
  } else {
    out.textContent = text;
  }
  return out;
}

function pressRow(item, document) {
  const meta = [];
  const date = item.querySelector('.cmp-press-releases__date');
  const loc = item.querySelector('.cmp-press-releases__location');
  [date, loc].forEach((el) => {
    const t = el && el.textContent.replace(/\s+/g, ' ').trim();
    if (t) {
      const p = document.createElement('p');
      p.textContent = t;
      meta.push(p);
    }
  });
  const body = [];
  const content = item.querySelector('.cmp-press-releases__news-list-release-content') || item;
  const h = headingFrom(content, document, null);
  if (h) body.push(h);
  content.querySelectorAll('p, .cmp-press-releases__press-content').forEach((p) => {
    if (p.closest('h1, h2, h3, h4, h5, h6')) return;
    if (p.tagName !== 'P' && p.querySelector('p')) return;
    const t = p.textContent.trim();
    if (!t) return;
    const np = document.createElement('p');
    np.innerHTML = p.innerHTML;
    body.push(np);
  });
  return [meta, body];
}

function listImageRow(item, document) {
  const imgWrap = item.querySelector('.cmp-list-image-v2__body-vertical-image-div, .cmp-image') || item;
  const img = imageFrom(imgWrap, document);
  const imgHref = realHref(imgWrap.querySelector('a'));
  const textScope = item.querySelector('.cmp-list-image-v2__text') || item;
  const body = [];
  const h = headingFrom(textScope, document, imgHref);
  if (h) body.push(h);
  textScope.querySelectorAll('.cmp-text, .text-v2').forEach((t) => {
    if (t.parentElement && t.parentElement.closest('.cmp-text')) return;
    if (t.classList.contains('text-v2') && t.querySelector('.cmp-text')) return;
    [...t.children].forEach((c) => {
      if (!c.textContent.trim() && !c.querySelector('img')) return;
      body.push(c.cloneNode(true));
    });
  });
  // links rendered as CTA outside the text components
  textScope.querySelectorAll('.cmp-button, a.cmp-button, .button a').forEach((a) => {
    const link = a.tagName === 'A' ? a : a.querySelector('a');
    const href = realHref(link);
    const text = link && link.textContent.replace(/\s+/g, ' ').trim();
    if (!href || !text) return;
    const p = document.createElement('p');
    const na = document.createElement('a');
    na.href = href;
    na.textContent = text;
    p.append(na);
    body.push(p);
  });
  return [img ? [img] : [], body];
}

function rowFor(item, document) {
  if (item.matches('.cmp-press-releases__news-list')) return pressRow(item, document);
  return listImageRow(item, document);
}

function itemsIn(root) {
  const all = [...root.querySelectorAll(ITEM_SEL)];
  if (root.matches(ITEM_SEL)) all.unshift(root);
  return all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
}

export default function parse(element, { document, params }) {
  let roots = [element];

  // A single claimed list item: fold in the following claimed sibling items.
  const isSingleItem = itemsIn(element).length === 1 && !element.querySelector('.cmp-press-releases');
  if (isSingleItem && element.hasAttribute('data-excat-block')) {
    let sib = element.nextElementSibling;
    while (sib && sib.hasAttribute('data-excat-block') && itemsIn(sib).length === 1) {
      roots.push(sib);
      sib = sib.nextElementSibling;
    }
  }

  const cells = [];
  roots.forEach((root) => {
    itemsIn(root).forEach((item) => {
      const [meta, body] = rowFor(item, document);
      if (!body.length && !meta.length) return;
      cells.push([meta, body]);
    });
  });

  if (!cells.length) return;

  const filterTabs = !!(element.matches('df-filter-page') || element.querySelector('df-filter-bar, .cmp-advanced-filter-bar'))
    && !!element.querySelector('.cmp-press-releases');
  const name = filterTabs ? 'cards-news (filter-tabs)' : 'cards-news';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
  roots.slice(1).forEach((r) => r.remove());
}
