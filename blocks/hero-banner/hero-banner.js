import { createOptimizedPicture } from '../../scripts/aem.js';

const VIDEO_RE = /\.(mp4|webm|ogg|mov)(\?|#|$)/i;

function optimizePictures(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, true, [{ media: '(min-width: 900px)', width: '2000' }, { width: '900' }]));
  });
}

function buildVideo(href) {
  const video = document.createElement('video');
  video.src = href;
  video.muted = true;
  // honour reduced motion: keep the first frame instead of looping playback
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  video.autoplay = !reduce;
  video.preload = reduce ? 'metadata' : 'auto';
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('aria-hidden', 'true');
  return video;
}

/**
 * Hero banner: full-width background image (or looping video) with an
 * overlaid heading, optional subheading and intro text.
 * @param {Element} block
 */
export default function decorate(block) {
  const media = document.createElement('div');
  media.className = 'hero-banner-media';
  const content = document.createElement('div');
  content.className = 'hero-banner-content';

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const pic = cell.querySelector('picture');
      const videoLink = [...cell.querySelectorAll('a')].find((a) => VIDEO_RE.test(a.href));
      if (pic && !media.querySelector('picture')) {
        const holder = pic.closest('p');
        media.append(pic);
        if (holder && !holder.textContent.trim()) holder.remove();
      }
      if (videoLink) {
        if (!media.querySelector('video')) media.append(buildVideo(videoLink.href));
        const holder = videoLink.closest('p');
        if (holder && holder.textContent.trim() === videoLink.textContent.trim()) holder.remove();
        else videoLink.remove();
      }
      if (cell.textContent.trim()) content.append(...cell.childNodes);
    });
  });

  block.replaceChildren();
  if (media.children.length) {
    block.append(media);
    block.classList.add('hero-banner-has-media');
  }
  block.append(content);
  optimizePictures(block);
}
