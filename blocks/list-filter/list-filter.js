import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * list-filter — a filterable, sortable, paginated listing of article cards.
 * Row types (detected by content):
 *  - title: a row holding only a heading
 *  - filter: label | list of options (e.g. "Topic" | ul of topics) -> a select
 *  - item: picture | heading link, dek and type line | optional tags (comma separated)
 * Controls: filter selects, a sort toggle (newest/oldest = authored order / reversed),
 * a grid/list view toggle, client-side pagination (6 per page, as on the source) and a
 * "Showing 1-6 of 450 results" count: always announced (role=status), shown while a filter
 * is active (as on the source), visually hidden otherwise.
 */

const PAGE_SIZE = 6;

function el(tag, className, text) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (text) n.textContent = text;
  return n;
}

function optimizePictures(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

function rowType(row) {
  if (row.querySelector('picture')) return 'item';
  const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
  if (row.querySelector('ul, ol') && !heading) return 'filter';
  if (heading && !row.querySelector('a[href]')) return 'title';
  return 'item';
}

function buildItem(row) {
  const cells = [...row.children];
  const card = el('li', 'list-filter-item');
  const pictureCell = cells.find((c) => c.querySelector('picture'));
  const bodyCell = cells.find((c) => c !== pictureCell);
  const tagCell = cells.find((c) => c !== pictureCell && c !== bodyCell);
  if (pictureCell) {
    const image = el('div', 'list-filter-item-image');
    image.append(pictureCell.querySelector('picture'));
    card.append(image);
  }
  const body = el('div', 'list-filter-item-body');
  if (bodyCell) body.append(...bodyCell.childNodes);
  const paras = [...body.querySelectorAll(':scope > p')];
  const last = paras[paras.length - 1];
  if (last && paras.length > 1 && !last.querySelector('a')) last.classList.add('list-filter-item-type');
  card.append(body);
  const tags = (tagCell ? tagCell.textContent : '').split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
  card.dataset.tags = tags.join('|');
  card.dataset.text = card.textContent.toLowerCase();
  return card;
}

function buildFilter(row, index) {
  const cells = [...row.children];
  const listCell = cells.find((c) => c.querySelector('ul, ol'));
  const labelCell = cells.find((c) => c !== listCell);
  const label = (labelCell ? labelCell.textContent.trim() : '') || `Filter ${index + 1}`;
  const wrap = el('div', 'list-filter-field');
  const id = `list-filter-${Math.random().toString(36).slice(2, 8)}`;
  const lab = el('label', 'list-filter-field-label', label);
  lab.htmlFor = id;
  const select = el('select', 'list-filter-select');
  select.id = id;
  select.append(new Option('— Select —', ''));
  listCell.querySelectorAll('li').forEach((li) => {
    const text = li.textContent.trim();
    if (text) select.append(new Option(text, text.toLowerCase()));
  });
  wrap.append(lab, select);
  return { wrap, select };
}

export default function decorate(block) {
  if (block.querySelector('.list-filter-controls')) return;
  optimizePictures(block);

  const rows = [...block.children];
  const titles = [];
  const filters = [];
  const items = [];
  rows.forEach((row) => {
    const type = rowType(row);
    if (type === 'title') titles.push(...[...row.children].flatMap((c) => [...c.childNodes]));
    else if (type === 'filter') filters.push(buildFilter(row, filters.length));
    else items.push(buildItem(row));
  });

  const header = el('div', 'list-filter-header');
  header.append(...titles);

  const controls = el('div', 'list-filter-controls');
  const fields = el('div', 'list-filter-fields');
  if (filters.length) {
    fields.append(el('span', 'list-filter-fields-title', 'Filters'));
    filters.forEach((f) => fields.append(f.wrap));
  }
  const tools = el('div', 'list-filter-tools');
  const sort = el('button', 'list-filter-sort');
  sort.type = 'button';
  sort.dataset.order = 'newest';
  sort.textContent = 'Newest to oldest';
  const views = el('div', 'list-filter-views');
  views.setAttribute('role', 'group');
  views.setAttribute('aria-label', 'View');
  const gridBtn = el('button', 'list-filter-view list-filter-view-grid');
  const listBtn = el('button', 'list-filter-view list-filter-view-list');
  [gridBtn, listBtn].forEach((b, i) => {
    b.type = 'button';
    b.setAttribute('aria-label', i ? 'List view' : 'Grid view');
    b.setAttribute('aria-pressed', i ? 'false' : 'true');
    views.append(b);
  });
  const sortWrap = el('div', 'list-filter-sort-wrap');
  sortWrap.append(el('span', 'list-filter-tools-label', 'Sort'), sort);
  const viewWrap = el('div', 'list-filter-view-wrap');
  viewWrap.append(el('span', 'list-filter-tools-label', 'View'), views);
  tools.append(sortWrap, viewWrap);
  controls.append(fields, tools);

  const list = el('ul', 'list-filter-items');
  const count = el('p', 'list-filter-count');
  count.setAttribute('role', 'status');
  count.setAttribute('aria-live', 'polite');
  const empty = el('p', 'list-filter-empty', 'No results found.');
  const pager = el('nav', 'list-filter-pagination');
  pager.setAttribute('aria-label', 'Pagination');

  let page = 1;
  const render = () => {
    const active = filters.map((f) => f.select.value).filter(Boolean);
    let shown = items.filter((card) => active.every((v) => (card.dataset.tags
      ? card.dataset.tags.split('|').includes(v)
      : card.dataset.text.includes(v))));
    if (sort.dataset.order === 'oldest') shown = shown.reverse();
    const pages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
    page = Math.min(page, pages);
    list.replaceChildren(...shown.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE));
    const first = shown.length ? (page - 1) * PAGE_SIZE + 1 : 0;
    const last = Math.min(page * PAGE_SIZE, shown.length);
    count.textContent = shown.length
      ? `Showing ${first}-${last} of ${shown.length} results`
      : 'Showing 0 results';
    count.classList.toggle('is-visible', active.length > 0);
    empty.hidden = shown.length > 0 || !items.length;
    pager.replaceChildren();
    if (pages > 1) {
      const addBtn = (label, target, cls, current) => {
        const b = el('button', `list-filter-page ${cls || ''}`.trim(), label);
        b.type = 'button';
        if (current) b.setAttribute('aria-current', 'page');
        b.disabled = target < 1 || target > pages;
        b.addEventListener('click', () => {
          page = target;
          render();
          // the pager is rebuilt: keep keyboard focus on the new current page
          pager.querySelector('[aria-current="page"]')?.focus({ preventScroll: true });
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          block.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        });
        pager.append(b);
      };
      addBtn('‹', page - 1, 'list-filter-page-prev');
      for (let p = 1; p <= pages; p += 1) {
        if (p === 1 || p === pages || Math.abs(p - page) <= 2) addBtn(String(p), p, '', p === page);
        else if (Math.abs(p - page) === 3) pager.append(el('span', 'list-filter-page-gap', '…'));
      }
      addBtn('›', page + 1, 'list-filter-page-next');
    }
  };

  filters.forEach((f) => f.select.addEventListener('change', () => {
    page = 1;
    render();
  }));
  sort.addEventListener('click', () => {
    const oldest = sort.dataset.order === 'newest';
    sort.dataset.order = oldest ? 'oldest' : 'newest';
    sort.textContent = oldest ? 'Oldest to newest' : 'Newest to oldest';
    page = 1;
    render();
  });
  [gridBtn, listBtn].forEach((b) => b.addEventListener('click', () => {
    const isList = b === listBtn;
    block.classList.toggle('is-list', isList);
    gridBtn.setAttribute('aria-pressed', String(!isList));
    listBtn.setAttribute('aria-pressed', String(isList));
  }));

  block.replaceChildren();
  if (header.childNodes.length) block.append(header);
  block.append(controls);
  if (items.length) block.append(count, list, empty, pager);
  render();
}
