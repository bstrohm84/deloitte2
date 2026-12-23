import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Optimizes same-origin, non-SVG images only; other images keep the authored picture.
 * @param {Element} root
 */
function optimizeImages(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}

function isPictureCell(cell) {
  return !!cell.querySelector('picture') && !cell.textContent.trim();
}

/**
 * Builds a card list item from an authored row.
 * @param {Element} row
 * @returns {HTMLLIElement|null}
 */
function buildCard(row) {
  const li = document.createElement('li');
  li.className = 'cards-teaser-card';
  while (row.firstElementChild) li.append(row.firstElementChild);
  [...li.children].forEach((cell) => {
    cell.className = isPictureCell(cell) ? 'cards-teaser-card-image' : 'cards-teaser-card-body';
  });
  if (!li.textContent.trim() && !li.querySelector('picture')) return null;

  // the meta line ("Perspective | 7 minute read", "ARTICLE • 9-MIN READ") is a body paragraph
  // that holds a <strong> label or sits directly before the media
  const body = li.querySelector('.cards-teaser-card-body');
  if (body) {
    const strong = body.querySelector(':scope > p > strong:first-child');
    if (strong && !strong.closest('a') && !strong.querySelector('a')) {
      strong.parentElement.classList.add('cards-teaser-card-meta');
      li.dataset.category = strong.textContent.trim();
    }
  }

  const links = [...li.querySelectorAll('a[href]')];
  const uniqueHrefs = new Set(links.map((a) => a.href));
  if (uniqueHrefs.size === 1) li.classList.add('cards-teaser-card-linked');
  return li;
}

/**
 * Horizontal slider with prev/next buttons, counter and progress bar.
 * @param {Element} block
 * @param {HTMLUListElement} ul
 */
function buildSlider(block, ul) {
  const cards = [...ul.children];
  if (cards.length < 2) return;
  const nav = document.createElement('div');
  nav.className = 'cards-teaser-nav';
  const el = (tag, className, attrs = {}) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  };
  const progress = el('div', 'cards-teaser-progress', { 'aria-hidden': 'true' });
  const bar = el('span');
  progress.append(bar);
  const prev = el('button', 'cards-teaser-prev', { type: 'button', 'aria-label': 'Previous slide' });
  const next = el('button', 'cards-teaser-next', { type: 'button', 'aria-label': 'Next slide' });
  const counter = el('span', 'cards-teaser-counter', { 'aria-live': 'polite' });
  const current = el('span', 'cards-teaser-counter-current');
  const sep = el('span');
  sep.textContent = '/';
  const total = el('span', 'cards-teaser-counter-total');
  counter.append(current, sep, total);
  nav.append(progress, prev, counter, next);

  const currentIndex = () => {
    const { left } = ul.getBoundingClientRect();
    let idx = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const d = Math.abs(card.getBoundingClientRect().left - left);
      if (d < best) { best = d; idx = i; }
    });
    return idx;
  };

  // scroll positions = slides - slides in view + 1 (the source's "1/6" for 9 slides, 4 in view)
  const positions = () => {
    const stride = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : ul.clientWidth;
    const gap = stride - cards[0].offsetWidth;
    const inView = Math.max(1, Math.round((ul.clientWidth + gap) / stride));
    return Math.max(1, cards.length - inView + 1);
  };

  const update = () => {
    const max = Math.max(ul.scrollWidth - ul.clientWidth, 0);
    const count = positions();
    const atEnd = ul.scrollLeft >= max - 1;
    const idx = atEnd ? count - 1 : Math.min(count - 1, currentIndex());
    current.textContent = `${idx + 1}`;
    total.textContent = `${count}`;
    // scrollbar thumb: viewport share of the track, moved by the scroll offset
    const share = ul.scrollWidth ? ul.clientWidth / ul.scrollWidth : 1;
    bar.style.width = `${Math.min(100, share * 100)}%`;
    bar.style.left = `${ul.scrollWidth ? (ul.scrollLeft / ul.scrollWidth) * 100 : 0}%`;
    prev.disabled = ul.scrollLeft <= 1;
    next.disabled = atEnd;
    nav.hidden = max <= 1;
  };

  const go = (dir) => {
    const idx = Math.min(positions() - 1, Math.max(0, currentIndex() + dir));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ul.scrollTo({
      left: cards[idx].offsetLeft - ul.firstElementChild.offsetLeft,
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  ul.addEventListener('scroll', () => window.requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  // the section is still hidden while it decorates: re-measure once the track has a size
  if ('ResizeObserver' in window) new ResizeObserver(() => update()).observe(ul);
  block.append(nav);
  window.requestAnimationFrame(update);
}

/**
 * Category filter tabs ("All 15" plus one button per card category).
 * @param {Element} block
 * @param {HTMLUListElement} ul
 */
function buildFilter(block, ul) {
  const cards = [...ul.children];
  const categories = [...new Set(cards.map((c) => c.dataset.category).filter(Boolean))];
  const bar = document.createElement('div');
  bar.className = 'cards-teaser-filter';
  bar.setAttribute('role', 'toolbar');

  const makeButton = (label, value, count) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.filter = value;
    btn.innerHTML = `<span class="cards-teaser-filter-label"></span> <span class="cards-teaser-filter-count">${count}</span>`;
    btn.querySelector('.cards-teaser-filter-label').textContent = label;
    btn.setAttribute('aria-pressed', value === '' ? 'true' : 'false');
    btn.addEventListener('click', () => {
      bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      cards.forEach((card) => {
        card.hidden = value !== '' && card.dataset.category !== value;
      });
    });
    return btn;
  };

  bar.append(makeButton('All', '', cards.length));
  if (categories.length > 1) {
    categories.forEach((cat) => {
      bar.append(makeButton(cat, cat, cards.filter((c) => c.dataset.category === cat).length));
    });
  }
  block.prepend(bar);
}

/**
 * Fade-up entrance (source: data-aos="fade-up", ease-in-out). The hidden start state is only
 * applied once the observer exists, so without JS / IntersectionObserver / with reduced motion
 * the statement stays visible.
 * @param {Element} block
 */
function revealOnScroll(block) {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const show = () => block.classList.add('cards-teaser-revealed');
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      show();
      io.disconnect();
    }
  }, { rootMargin: '0px 0px -120px 0px' });
  block.classList.add('cards-teaser-reveal');
  io.observe(block);
  window.addEventListener('beforeprint', show, { once: true });
}

/**
 * mosaic-2 (ranked top 10): marks the rank <strong> of the "1 | Read by …" line and wraps the
 * " | " separator so the CSS can move the rank into the hover overlay and drop the pipe.
 * Text is only re-wrapped (no content removed), so without JS the authored line stays as is.
 * @param {HTMLUListElement} ul
 */
function markRanks(ul) {
  ul.querySelectorAll('.cards-teaser-card-meta').forEach((p) => {
    const rank = p.querySelector(':scope > strong:first-child');
    const rest = rank && rank.nextSibling;
    if (!rest || rest.nodeType !== Node.TEXT_NODE) return;
    const [sep] = rest.textContent.match(/^\s*\|\s*/) || [];
    if (!sep) return;
    rank.classList.add('cards-teaser-card-rank');
    const span = document.createElement('span');
    span.className = 'cards-teaser-card-sep';
    span.textContent = sep;
    rest.textContent = rest.textContent.slice(sep.length);
    rest.before(span);
  });
}

/**
 * cards-teaser: teaser card grid / slider / mosaic with many style options.
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children];
  let intro = null;
  if (block.classList.contains('title-left') && rows.length > 1) {
    const first = rows[0];
    if (first.children.length === 1 && !first.querySelector('picture')) {
      intro = first;
      intro.className = 'cards-teaser-intro';
      rows.shift();
    }
  }

  const ul = document.createElement('ul');
  rows.forEach((row) => {
    const card = buildCard(row);
    if (card) ul.append(card);
  });
  optimizeImages(ul);

  block.replaceChildren();
  if (intro) block.append(intro);
  block.append(ul);

  if (block.classList.contains('slider') || block.classList.contains('slider-light-shadow')) {
    block.classList.add('cards-teaser-is-slider');
    buildSlider(block, ul);
  }
  if (block.classList.contains('filterable')) buildFilter(block, ul);
  if (block.classList.contains('yellow')) revealOnScroll(block);
  if (block.classList.contains('mosaic-2')) markRanks(ul);
}
