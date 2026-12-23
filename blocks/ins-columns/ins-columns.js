/**
 * ins-columns — Deloitte Insights column sets: an optional heading row, then rows of columns
 * whose content stacks as items (insights template, global homepage).
 * Contract: design/components/ins-columns.json
 *
 * Authoring: a first row holding only headings = the block head (title, subtitle). Every other
 * row is a set of columns; each cell is read in order, by content:
 *   - an image starts an item (it takes the heading and text that follow);
 *   - a heading starts an item (unless the current item holds only an image);
 *   - a list (ul / ol) is an item of its own (a list item's text after a line break is its
 *     description);
 *   - paragraphs join the current item (or start a text item); a wholly bold paragraph is the
 *     item's content-type label ("Article • 4-min read").
 * An item whose heading is linked and that holds more than the heading becomes one card link.
 * Variants: rail (side column of grouped lists; one row per group, the cell's leading heading
 * is the group title), spotlight, videos, top10, collections, promos.
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function isTypeLabel(el) {
  const strong = el.matches('p') && el.children.length === 1 && el.querySelector(':scope > strong');
  return !!strong && strong.textContent.trim() === el.textContent.trim() && !!el.textContent.trim();
}

function isPicture(el) {
  return el.matches('picture')
    || (el.matches('p') && !!el.querySelector('picture, img') && !el.textContent.trim());
}

function decorateList(list) {
  list.querySelectorAll(':scope > li').forEach((li) => {
    const br = li.querySelector(':scope > br');
    if (!br) return;
    const rest = [];
    let n = br.nextSibling;
    while (n) {
      rest.push(n);
      n = n.nextSibling;
    }
    const span = document.createElement('span');
    span.className = 'ins-columns-desc';
    span.append(...rest);
    br.after(span);
  });
}

function isExternal(href) {
  try {
    const url = new URL(href, window.location.href);
    if (url.hostname === window.location.hostname) return false;
    return !/(^|\.)deloitte\.com$/.test(url.hostname);
  } catch {
    return false;
  }
}

/* card-as-link: an item whose heading carries the link and that holds more than the heading */
function linkItem(item) {
  const link = item.querySelector(':is(h1, h2, h3, h4, h5, h6) a[href]');
  if (!link) return;
  const card = document.createElement('a');
  card.className = 'ins-columns-link';
  card.href = link.getAttribute('href');
  if (link.target === '_blank' || isExternal(card.href)) {
    card.target = '_blank';
    card.rel = 'noopener';
  }
  link.replaceWith(...link.childNodes);
  card.append(...item.childNodes);
  item.append(card);
}

function buildCol(cell, titled) {
  const items = [];
  let cur = null;
  const start = () => {
    cur = {
      el: div('ins-columns-item'), media: false, head: false, text: false, list: false,
    };
    items.push(cur);
    return cur;
  };
  [...cell.children].forEach((el, i) => {
    if (titled && i === 0 && el.matches('h1, h2, h3, h4, h5, h6')) {
      start().head = true;
      cur.el.append(el);
      cur = null;
    } else if (isPicture(el)) {
      if (!cur || cur.media || cur.head || cur.text || cur.list) start();
      cur.media = true;
      cur.el.append(div('ins-columns-media', el));
    } else if (el.matches('h1, h2, h3, h4, h5, h6')) {
      if (!cur || cur.head || cur.text || cur.list) start();
      cur.head = true;
      cur.el.append(el);
    } else if (el.matches('ul, ol')) {
      start().list = true;
      decorateList(el);
      cur.el.append(el);
    } else if (isTypeLabel(el)) {
      if (!cur || cur.list) start();
      cur.el.append(div('ins-columns-type', el));
    } else {
      if (!cur || cur.list) start();
      cur.text = true;
      cur.el.append(el);
    }
  });
  items.forEach((it) => {
    if (it.media) it.el.classList.add('has-media');
    if (it.list) it.el.classList.add('is-list');
    else if (it.head && !it.media && !it.text && it.el.children.length === 1) {
      it.el.classList.add('is-title');
    } else if (!it.head && !it.media) it.el.classList.add('is-text');
    if (it.head && !it.list && !it.el.classList.contains('is-title')) linkItem(it.el);
  });
  return div('ins-columns-col', ...items.map((it) => it.el));
}

function isHeadRow(row) {
  const els = [...row.querySelectorAll(':scope > div > *')];
  return els.length > 0 && els.every((el) => el.matches('h1, h2, h3, h4, h5, h6'));
}

export default function decorate(block) {
  if (block.querySelector('.ins-columns-inner')) return;
  const rows = [...block.children];
  const inner = div('ins-columns-inner');
  if (rows.length > 1 && isHeadRow(rows[0])) {
    const head = div('ins-columns-head');
    head.append(...rows.shift().querySelectorAll(':scope > div > *'));
    inner.append(head);
  }
  rows.forEach((row) => {
    const cols = [...row.children].map((cell) => buildCol(cell, block.classList.contains('rail')));
    inner.append(div(`ins-columns-row ins-columns-row-${cols.length}`, ...cols));
  });
  block.replaceChildren(inner);
}
