/**
 * cards-link: compact link / resource cards.
 * Each row is one card: [icon or image (optional)] [body: title link, description, extra links].
 * With a single link the whole card is clickable and shows a trailing arrow;
 * with several links (e.g. Download PDF / View PDF) each link stays separate.
 */
import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-link-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-link-card';
    [...row.children].forEach((cell) => {
      const media = cell.querySelector('picture, img, .icon') && !cell.textContent.trim();
      cell.className = media ? 'cards-link-image' : 'cards-link-body';
      if (!media && !cell.children.length && !cell.textContent.trim()) return;
      li.append(cell);
    });
    const links = li.querySelectorAll('.cards-link-body a');
    if (links.length === 1) li.classList.add('cards-link-single');
    else if (links.length > 1) li.classList.add('cards-link-multi');
    links.forEach((a) => {
      try {
        if (new URL(a.href).origin !== window.location.origin) a.classList.add('cards-link-external');
      } catch (e) { /* ignore */ }
    });
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]));
  });
  block.replaceChildren(ul);
}
