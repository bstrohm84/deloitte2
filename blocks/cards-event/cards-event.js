/**
 * cards-event: event cards.
 * Each row is one card. Cells, in order of appearance:
 *   [image] – picture-only cell (optional)
 *   [body]  – title heading, event type, date/time line, description, Register / View details links
 *   [badge] – optional short text shown over the image (e.g. "18 Jun.", "Past Event")
 *   [tags]  – optional comma-separated categories, used by the `filterable` option
 * Option `filterable`: builds a tab bar ("All" + one tab per tag, with counts)
 * that filters the cards.
 */
import { createOptimizedPicture } from '../../scripts/aem.js';

function buildFilters(block, ul) {
  const cards = [...ul.children];
  const counts = new Map();
  cards.forEach((card) => {
    (card.dataset.tags || '').split('|').filter(Boolean).forEach((tag) => {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    });
  });
  if (!counts.size) return;

  const bar = document.createElement('div');
  bar.className = 'cards-event-filters';
  bar.setAttribute('role', 'tablist');
  const makeTab = (label, value, count) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.dataset.filter = value;
    const labelEl = document.createElement('span');
    labelEl.className = 'cards-event-filter-label';
    labelEl.textContent = label;
    const countEl = document.createElement('span');
    countEl.className = 'cards-event-filter-count';
    countEl.textContent = count;
    btn.append(labelEl, countEl);
    return btn;
  };
  bar.append(makeTab('All', '', cards.length));
  counts.forEach((count, tag) => bar.append(makeTab(tag, tag, count)));

  const select = (btn) => {
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', b === btn));
    const value = btn.dataset.filter;
    cards.forEach((card) => {
      card.hidden = !!value && !(card.dataset.tags || '').split('|').includes(value);
    });
  };
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (btn) select(btn);
  });
  select(bar.firstElementChild);
  block.prepend(bar);
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-event-list';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-event-card';
    let image;
    let body;
    let badge;
    let imageSlotUsed = false;
    [...row.children].forEach((cell) => {
      const hasMedia = !!cell.querySelector('picture, img');
      const empty = !hasMedia && !cell.textContent.trim();
      // An empty first cell is an image slot whose picture didn't import: skip it,
      // so the body, badge and tags cells keep their roles.
      if (empty && !imageSlotUsed && !body) {
        imageSlotUsed = true;
        cell.remove();
        return;
      }
      const pictureOnly = hasMedia && !cell.textContent.trim();
      if (pictureOnly && !image) {
        imageSlotUsed = true;
        image = cell;
        image.className = 'cards-event-image';
      } else if (!body) {
        body = cell;
        body.className = 'cards-event-body';
      } else if (!badge) {
        badge = cell;
        badge.className = 'cards-event-badge';
      } else {
        const tags = cell.textContent.split(',').map((t) => t.trim()).filter(Boolean);
        li.dataset.tags = tags.join('|');
      }
    });
    if (body) {
      li.append(body);
      const links = body.querySelectorAll('a');
      const last = links[links.length - 1];
      const linkRow = last && last.closest('p');
      if (linkRow) linkRow.classList.add('cards-event-links');
      body.querySelectorAll('a[href^="http"]').forEach((a) => {
        try {
          if (new URL(a.href).origin !== window.location.origin) a.classList.add('cards-event-external');
        } catch (e) { /* ignore */ }
      });
    }
    if (image || badge) {
      const media = image || document.createElement('div');
      media.className = 'cards-event-image';
      if (badge && badge.textContent.trim()) media.append(badge);
      li.append(media);
    }
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  block.replaceChildren(ul);
  if (block.classList.contains('filterable')) buildFilters(block, ul);
}
