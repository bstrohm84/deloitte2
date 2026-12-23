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
 * cards-tile: image tiles with a caption band (or caption overlaid on the image),
 * the whole tile links to the first authored link.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-tile-card';
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((cell) => {
      const pictureOnly = !!cell.querySelector('picture') && !cell.textContent.trim();
      cell.className = pictureOnly ? 'cards-tile-card-image' : 'cards-tile-card-body';
    });
    if (!li.textContent.trim() && !li.querySelector('picture')) return;
    // a link wrapping only the picture is unwrapped so the body link can carry the tile
    li.querySelectorAll('.cards-tile-card-image a').forEach((a) => {
      if (!li.querySelector('.cards-tile-card-body a[href]')) {
        const body = li.querySelector('.cards-tile-card-body');
        if (body) {
          const heading = body.querySelector('h1, h2, h3, h4, h5, h6, p');
          if (heading && !heading.querySelector('a')) {
            const link = document.createElement('a');
            link.href = a.href;
            link.append(...heading.childNodes);
            heading.append(link);
          }
        }
      }
      a.replaceWith(...a.childNodes);
    });
    if (li.querySelector('a[href]')) li.classList.add('cards-tile-card-linked');
    ul.append(li);
  });
  optimizeImages(ul);
  block.replaceChildren(ul);
}
