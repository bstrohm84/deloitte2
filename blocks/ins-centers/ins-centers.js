/**
 * ins-centers — Deloitte Insights promo sets: one or more titled sets of linked image cards
 * (three across on desktop, stacked on mobile), framed by grey bands (insights template).
 * Contract: design/components/ins-centers.json
 *
 * Authoring rows, classified by content:
 *   - a row with a heading and no image or link = set title (starts a new set)
 *   - a row with an image and/or a link = card: image cell, then heading (linked) and
 *     description paragraph(s). The card's first link becomes the card link. A paragraph that is
 *     wholly bold, or an h5/h6 after the title, is the card's content-type label ("Article").
 * Rows before the first title form an untitled set.
 * Variants (siblings): plain (no grey set fill / top band), two-up (two columns),
 * bands-below (both grey bands after the sets), listing (listing-grid card metrics).
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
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

function isTypeLabel(el) {
  if (el.matches('h5, h6')) return true;
  const strong = el.matches('p') && el.children.length === 1 && el.querySelector(':scope > strong');
  return !!strong && strong.textContent.trim() === el.textContent.trim() && !!el.textContent.trim();
}

function buildCard(row) {
  const els = [...row.querySelectorAll(':scope > div > *')];
  const media = div('ins-centers-media');
  const title = div('ins-centers-title');
  const desc = div('ins-centers-desc');
  const type = div('ins-centers-type');
  els.forEach((el) => {
    if (el.matches('picture') || (el.matches('p') && el.querySelector('picture, img')
      && !el.textContent.trim())) {
      media.append(el);
    } else if (!title.children.length && el.matches('h1, h2, h3, h4, h5, h6')) {
      title.append(el);
    } else if (isTypeLabel(el)) {
      type.append(el);
    } else {
      desc.append(el);
    }
  });

  const link = row.querySelector('a[href]') || title.querySelector('a[href]')
    || desc.querySelector('a[href]');
  const card = document.createElement('a');
  card.className = 'ins-centers-link';
  if (link) {
    card.href = link.getAttribute('href');
    if (isExternal(card.href)) {
      card.target = '_blank';
      card.rel = 'noopener';
    }
    link.removeAttribute('title');
    link.replaceWith(...link.childNodes);
  }
  if (media.children.length) card.append(media);
  const body = div('ins-centers-body');
  if (title.children.length) body.append(title);
  if (desc.children.length) body.append(desc);
  if (type.children.length) body.append(type);
  card.append(body);
  return div('ins-centers-card', card);
}

function isTitleRow(row) {
  return !!row.querySelector('h1, h2, h3, h4, h5, h6')
    && !row.querySelector('picture, img, a[href]');
}

export default function decorate(block) {
  if (block.querySelector('.ins-centers-set')) return;
  const sets = [];
  let current = null;
  const newSet = () => {
    const head = div('ins-centers-head');
    const grid = div('ins-centers-grid');
    current = { head, grid };
    sets.push(current);
  };

  [...block.children].forEach((row) => {
    if (isTitleRow(row)) {
      newSet();
      current.head.append(...row.querySelectorAll(':scope > div > *'));
      return;
    }
    if (!current) newSet();
    current.grid.append(buildCard(row));
  });

  block.replaceChildren(...sets.map(({ head, grid }) => {
    const inner = div('ins-centers-inner');
    if (head.children.length) inner.append(head);
    inner.append(grid);
    const section = document.createElement('section');
    section.className = 'ins-centers-set';
    const heading = head.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading) section.setAttribute('aria-label', heading.textContent.trim());
    section.append(inner);
    return section;
  }));
}
