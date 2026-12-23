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

  /*
   * Home-page look (source cmp-cta__homepage-fixed): full-viewport promo that stays pinned
   * while the following video section scrolls over it. Authored signal: the `fixed` option,
   * or the promo's section being directly followed by a video-hero section.
   */
  const nextSection = block.closest('.section')?.nextElementSibling;
  if (!block.classList.contains('fixed') && !nextSection?.querySelector('.video-hero')) return;
  block.classList.add('fixed');

  // pinning and the load entrance need IntersectionObserver; without it the promo stays static
  if (typeof window.IntersectionObserver !== 'function') return;
  block.classList.add('hero-promo-pinned');

  const animate = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  let entered = false;
  const enter = () => {
    if (entered) return;
    entered = true;
    block.classList.add('hero-promo-entered');
  };
  if (animate) {
    block.classList.add('hero-promo-enter');
    // never leave the copy hidden if the observer does not report the block in view
    setTimeout(enter, 3000);
  }

  new IntersectionObserver(([entry]) => {
    // hide the pinned layer once its in-flow placeholder has scrolled away (source .non-visible)
    block.classList.toggle('hero-promo-offscreen', !entry.isIntersecting);
    if (animate && entry.isIntersecting) requestAnimationFrame(enter);
  }).observe(block);
}
