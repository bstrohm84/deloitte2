import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Scroll-linked entrance: tiles slide in from their offset while the gallery scrolls into view.
 * One-shot (never moves back once revealed); skipped for reduced motion or missing APIs, so the
 * tiles stay in their static, visible position.
 * @param {Element} block
 */
function enableEntrance(block) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  let rest = 1;
  let frame = 0;
  let observer;
  let onScroll = () => {};
  const update = () => {
    frame = 0;
    const { top } = block.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const next = 1 - Math.min(Math.max((vh - top) / (vh * 0.6), 0), 1);
    rest = Math.min(rest, next);
    block.style.setProperty('--columns-gallery-rest', rest.toFixed(3));
    if (rest <= 0) {
      window.removeEventListener('scroll', onScroll);
      if (observer) observer.disconnect();
    }
  };
  onScroll = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };
  const finish = () => {
    rest = 0;
    block.style.setProperty('--columns-gallery-rest', '0');
    window.removeEventListener('scroll', onScroll);
    if (observer) observer.disconnect();
  };
  reduce.addEventListener('change', finish, { once: true });
  block.style.setProperty('--columns-gallery-rest', '1');
  block.classList.add('columns-gallery-motion');
  // act only on real layout: sections stay hidden (zero-size) while the page loads
  observer = new IntersectionObserver((entries) => {
    const entry = entries[entries.length - 1];
    if (!entry.boundingClientRect.height) return;
    if (entry.isIntersecting) {
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    } else if (entry.boundingClientRect.bottom <= 0) {
      finish();
    } else {
      window.removeEventListener('scroll', onScroll);
    }
  });
  observer.observe(block);
}

/**
 * columns-gallery: a row of images side by side (first image wider).
 * Every cell of every row is one gallery item; captions in a cell are kept.
 * @param {Element} block
 */
export default function decorate(block) {
  const items = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      if (!cell.querySelector('picture') && !cell.textContent.trim()) return;
      cell.className = 'columns-gallery-item';
      items.push(cell);
    });
  });

  items.forEach((item) => {
    item.querySelectorAll('picture > img').forEach((img) => {
      const url = new URL(img.src, window.location.href);
      if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
      img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '1200' }]));
    });
  });

  const grid = document.createElement('div');
  grid.className = 'columns-gallery-grid';
  grid.append(...items);
  block.classList.add(`columns-gallery-${items.length}-cols`);
  block.replaceChildren(grid);
  try {
    enableEntrance(block);
  } catch (e) {
    block.classList.remove('columns-gallery-motion');
  }
}
