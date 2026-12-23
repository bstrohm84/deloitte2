import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Hero promo: mid-page background photo with an overlaid title, subtitle,
 * short text and a call-to-action button.
 * @param {Element} block
 */
export default function decorate(block) {
  const media = document.createElement('div');
  media.className = 'hero-promo-media';
  const content = document.createElement('div');
  content.className = 'hero-promo-content';

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const pic = cell.querySelector('picture');
      if (pic && !media.children.length) {
        const holder = pic.closest('p');
        media.append(pic);
        if (holder && !holder.textContent.trim()) holder.remove();
      }
      if (cell.textContent.trim()) content.append(...cell.childNodes);
    });
  });

  content.querySelectorAll('a').forEach((a) => {
    const p = a.closest('p');
    if (p && p.textContent.trim() === a.textContent.trim()) {
      p.classList.add('button-container');
      a.classList.add('button');
    }
  });

  block.replaceChildren();
  if (media.children.length) block.append(media);
  block.append(content);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ media: '(min-width: 900px)', width: '2000' }, { width: '900' }]));
  });
}
