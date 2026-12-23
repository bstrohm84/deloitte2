/**
 * cards-news: dated news / press-release list.
 * Each row is one item: [meta: date, location] [body: headline (linked), summary]
 * [tags (optional)].
 * Option `filter-tabs`: adds an "All" + per-tag tab bar with counts (from the tags cell)
 * and pages the list with a "Show more" button.
 */
const PAGE_SIZE = 12;

function buildFilterTabs(block, ul) {
  const items = [...ul.children];
  let filter = '';
  let limit = PAGE_SIZE;

  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'cards-news-more';
  more.textContent = block.dataset.moreLabel || 'Show more';

  const render = () => {
    const matching = items.filter((li) => !filter || (li.dataset.tags || '').split('|').includes(filter));
    items.forEach((li) => { li.hidden = true; });
    matching.slice(0, limit).forEach((li) => { li.hidden = false; });
    more.hidden = matching.length <= limit;
  };
  more.addEventListener('click', () => { limit += PAGE_SIZE; render(); });

  const counts = new Map();
  items.forEach((li) => (li.dataset.tags || '').split('|').filter(Boolean)
    .forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));

  const bar = document.createElement('div');
  bar.className = 'cards-news-filters';
  bar.setAttribute('role', 'tablist');
  const tab = (label, value, count) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.dataset.filter = value;
    btn.innerHTML = '<span class="cards-news-filter-label"></span><span class="cards-news-filter-count"></span>';
    btn.firstElementChild.textContent = label;
    btn.lastElementChild.textContent = count;
    return btn;
  };
  bar.append(tab('All', '', items.length));
  counts.forEach((c, t) => bar.append(tab(t, t, c)));
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', b === btn));
    filter = btn.dataset.filter;
    limit = PAGE_SIZE;
    render();
  });
  bar.firstElementChild.setAttribute('aria-selected', 'true');

  block.prepend(bar);
  block.append(more);
  render();
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-news-list';

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const li = document.createElement('li');
    li.className = 'cards-news-item';
    let meta;
    let body;
    if (cells.length === 1) {
      [body] = cells;
    } else {
      [meta, body] = cells;
    }
    if (meta) {
      meta.className = 'cards-news-meta';
      li.append(meta);
    }
    if (body) {
      body.className = 'cards-news-body';
      li.append(body);
    }
    if (cells[2]) {
      li.dataset.tags = cells[2].textContent.split(',').map((t) => t.trim()).filter(Boolean).join('|');
    }
    ul.append(li);
  });

  block.replaceChildren(ul);
  if (block.classList.contains('filter-tabs')) buildFilterTabs(block, ul);
}
