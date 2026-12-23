/**
 * cards-contact: people / contact cards.
 * Each row is one card: [photo] [name heading, role, bio, email / phone / social links].
 * A row with a single text-only cell (no picture, no link) becomes the block title.
 * Options: slider / carousel turn the list into a paged horizontal track.
 */
import { createOptimizedPicture } from '../../scripts/aem.js';

const SOCIAL = /linkedin\.com|twitter\.com|x\.com|facebook\.com|instagram\.com|youtube\.com/i;

function classifyLinks(body) {
  body.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    let type = '';
    if (href.startsWith('mailto:')) type = 'email';
    else if (href.startsWith('tel:')) type = 'phone';
    else {
      try {
        const { hostname } = new URL(href, window.location.href);
        if (SOCIAL.test(hostname)) {
          type = 'social';
          [a.dataset.network] = hostname.replace(/^www\./, '').split('.');
          if (!a.getAttribute('aria-label')) a.setAttribute('aria-label', a.textContent.trim() || a.dataset.network);
        }
      } catch (e) { /* ignore malformed href */ }
    }
    if (type) a.classList.add(`cards-contact-${type}`);
  });
  body.querySelectorAll('p, li').forEach((p) => {
    const links = [...p.querySelectorAll('a')];
    if (!links.length) return;
    ['email', 'phone', 'social'].forEach((type) => {
      if (links.every((a) => a.classList.contains(`cards-contact-${type}`))) {
        p.classList.add(`cards-contact-${type}-row`);
      }
    });
  });
}

function buildSlider(block, ul) {
  const nav = document.createElement('div');
  nav.className = 'cards-contact-nav';
  nav.innerHTML = `<div class="cards-contact-progress"><span></span></div>
    <button type="button" class="cards-contact-prev" aria-label="Previous"></button>
    <span class="cards-contact-count"></span>
    <button type="button" class="cards-contact-next" aria-label="Next"></button>`;
  const bar = nav.querySelector('.cards-contact-progress span');
  const count = nav.querySelector('.cards-contact-count');
  const prev = nav.querySelector('.cards-contact-prev');
  const next = nav.querySelector('.cards-contact-next');

  const pages = () => Math.max(1, Math.ceil((ul.scrollWidth - 1) / ul.clientWidth));
  const update = () => {
    const total = pages();
    const current = Math.min(total, Math.round(ul.scrollLeft / (ul.clientWidth || 1)) + 1);
    count.textContent = `${current}/${total}`;
    bar.style.width = `${(current / total) * 100}%`;
    prev.disabled = current <= 1;
    next.disabled = current >= total;
    nav.hidden = total <= 1;
  };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const go = (dir) => ul.scrollBy({ left: dir * ul.clientWidth, behavior: reduce.matches ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  ul.addEventListener('scroll', () => window.requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  // the section is hidden while the page loads; re-measure once the track has a size
  if ('ResizeObserver' in window) new ResizeObserver(() => update()).observe(ul);
  block.append(nav);
  window.requestAnimationFrame(update);
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-contact-list';
  let title;

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!title && !ul.children.length && cells.length === 1
      && !row.querySelector('picture, img, a')) {
      title = document.createElement('div');
      title.className = 'cards-contact-title';
      title.append(...cells[0].childNodes);
      return;
    }
    const li = document.createElement('li');
    li.className = 'cards-contact-card';
    cells.forEach((cell) => {
      const onlyPicture = cell.querySelector('picture, img')
        && cell.textContent.trim() === '';
      cell.className = onlyPicture ? 'cards-contact-image' : 'cards-contact-body';
      if (!onlyPicture) classifyLinks(cell);
      li.append(cell);
    });
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '200' }]));
  });

  const content = document.createElement('div');
  content.className = 'cards-contact-content';
  content.append(ul);
  block.replaceChildren(...(title ? [title, content] : [content]));

  if (block.classList.contains('slider') || block.classList.contains('carousel')) {
    buildSlider(content, ul);
  }
}
