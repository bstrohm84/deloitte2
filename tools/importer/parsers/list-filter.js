/* eslint-disable */
/* global WebImporter */

/**
 * list-filter parser (Deloitte Insights filterable listing, section.filter-section).
 *
 * Block contract (blocks/list-filter/list-filter.js), rows detected by content:
 *  - title row: a heading only ("Articles and multimedia")
 *  - filter row: label | list of options -> a select
 *  - item row: picture | linked heading, dek, type line | tags (comma separated)
 *
 * Source: the listing is filled by the page script; every result page
 * (div.card-rows > div.page, most of them display:none) is already in the DOM,
 * so all cards are imported in their source order (newest first).
 * Cards carry only their content type (data-promocontenttype / h5.element-read)
 * and one industry label; topics are not on the cards. A source dropdown is
 * kept only when its options can be matched against the card tags (Type),
 * otherwise selecting an option would always show "No results".
 */

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function realHref(a) {
  if (!a) return null;
  const href = (a.getAttribute('href') || '').trim();
  if (!href || href === '#' || /^javascript:/i.test(href)) return null;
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

function cardType(card, link) {
  const read = card.querySelector('.element-read, h5');
  return text(read) || (link && link.getAttribute('data-promocontenttype')) || '';
}

function itemRow(card, document) {
  const link = card.matches('a') ? card : card.querySelector('a[href]');
  const href = realHref(link);
  const heading = card.querySelector('.element-heading, h1, h2, h3, h4');
  const title = text(heading) || (link && link.getAttribute('data-promoname')) || '';
  if (!title) return null;

  const imgEl = [...card.querySelectorAll('img')].find((i) => bestSrc(i));
  const media = [];
  if (imgEl) {
    const img = document.createElement('img');
    img.src = bestSrc(imgEl);
    img.alt = imgEl.getAttribute('alt') || '';
    media.push(img);
  }

  const body = [];
  const h = document.createElement('h3');
  if (href) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = title;
    h.append(a);
  } else {
    h.textContent = title;
  }
  body.push(h);
  const dek = text(card.querySelector('.element-content, p'));
  if (dek) {
    const p = document.createElement('p');
    p.textContent = dek;
    body.push(p);
  }
  const type = cardType(card, link);
  if (type) {
    const p = document.createElement('p');
    p.textContent = type;
    body.push(p);
  }
  return { cells: [media, body, type ? [type] : ['']], type: type.toLowerCase() };
}

function dropdownRows(element, document, tags) {
  const rows = [];
  element.querySelectorAll('.custom-dropdown, .dropdown').forEach((dd) => {
    if (dd.parentElement && dd.parentElement.closest('.custom-dropdown, .dropdown')) return;
    const label = text(dd.querySelector('.dropdown-name'));
    const values = [...dd.querySelectorAll('input[value]')]
      .map((i) => (i.getAttribute('value') || '').trim())
      .filter(Boolean);
    if (!label || !values.length) return;
    if (!values.some((v) => tags.has(v.toLowerCase()))) return;
    const ul = document.createElement('ul');
    values.forEach((v) => {
      const li = document.createElement('li');
      li.textContent = v;
      ul.append(li);
    });
    rows.push([label, ul]);
  });
  return rows;
}

export default function parse(element, { document }) {
  // Cards: the result anchors (one per card); fall back to the grid columns.
  let cards = [...element.querySelectorAll('.card-rows a.cmp-promo-tracking')];
  if (!cards.length) cards = [...element.querySelectorAll('.card-rows [class*="col-md-"]')];
  const items = cards.map((c) => itemRow(c, document)).filter(Boolean);

  const cells = [];
  const titleText = text(element.querySelector('.topHeading, h2, h3'));
  if (titleText) {
    const h = document.createElement('h2');
    h.textContent = titleText;
    cells.push([h]);
  }
  const tags = new Set(items.map((i) => i.type).filter(Boolean));
  cells.push(...dropdownRows(element, document, tags));
  items.forEach((i) => cells.push(i.cells));

  if (!cells.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'list-filter', cells });
  element.replaceWith(block);
}
