import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * "image" look: the text cell is followed by card cells that sit in a horizontal track
 * (source: card-reveal slider). The track fades/slides in once it scrolls into view.
 * Fallback: without IntersectionObserver, or with reduced motion, the track is shown as-is.
 */
function decorateTrack(block) {
  block.querySelectorAll(':scope > .columns-text-row').forEach((row) => {
    const cols = [...row.children];
    if (cols.length < 2) return;
    const track = document.createElement('div');
    track.className = 'columns-text-track';
    cols.slice(1).forEach((col) => {
      col.classList.add('columns-text-card');
      track.append(col);
    });
    row.append(track);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;
    track.classList.add('columns-text-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    io.observe(track);
  });
}

export default function decorate(block) {
  const rows = [...block.children];
  const maxCols = Math.max(...rows.map((r) => r.children.length), 1);
  block.classList.add(`columns-text-${maxCols}-cols`);

  rows.forEach((row) => {
    row.classList.add('columns-text-row');
    [...row.children].forEach((cell) => {
      cell.classList.add('columns-text-col');
      const pic = cell.querySelector('picture');
      if (pic && pic.closest('p') === cell.firstElementChild) {
        cell.firstElementChild.classList.add('columns-text-image');
      }
      // CTA cell: only link paragraphs (first link renders as the filled button)
      const kids = [...cell.children];
      if (kids.length && kids.every((el) => {
        const a = el.matches('p') && el.querySelector('a');
        return a && el.textContent.trim() === a.textContent.trim();
      })) {
        cell.classList.add('columns-text-cta');
      }
      if (cell.querySelector('ul, ol') && cell.querySelector('h2, h3, h4, h5, h6')) {
        cell.classList.add('columns-text-list');
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  if (block.classList.contains('image')) decorateTrack(block);
}
