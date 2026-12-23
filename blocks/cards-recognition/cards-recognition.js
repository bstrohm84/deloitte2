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

/**
 * cards-recognition: recognition / stat / topic cards.
 * Each row is a card; a cell holding only a picture is the card media,
 * any other cell is the card body. A trailing list in the body becomes the link list.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-recognition-card';
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((cell) => {
      const onlyPicture = cell.children.length === 1 && cell.querySelector(':scope > picture, :scope > p > picture')
        && !cell.textContent.trim();
      cell.className = onlyPicture ? 'cards-recognition-card-image' : 'cards-recognition-card-body';
      cell.querySelectorAll(':scope > ul, :scope > ol').forEach((list) => list.classList.add('cards-recognition-card-links'));
    });
    if (!li.textContent.trim() && !li.querySelector('picture')) return;
    const links = li.querySelectorAll('a[href]');
    if (links.length === 1 && !li.querySelector('.cards-recognition-card-links')) {
      li.classList.add('cards-recognition-card-linked');
    }
    ul.append(li);
  });
  optimizeImages(ul);
  block.replaceChildren(ul);
}
