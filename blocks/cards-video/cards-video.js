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

const DURATION = /^\d{1,2}:\d{2}(:\d{2})?$/;

/**
 * Returns an embeddable URL for YouTube / Vimeo links, or null.
 * @param {string} href
 */
function embedUrl(href) {
  let url;
  try { url = new URL(href, window.location.href); } catch (e) { return null; }
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'youtu.be') return `https://www.youtube.com/embed/${url.pathname.slice(1)}?autoplay=1&rel=0`;
  if (host.endsWith('youtube.com')) {
    const id = url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).pop();
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
  }
  if (host.endsWith('vimeo.com')) {
    const id = url.pathname.split('/').filter(Boolean).pop();
    return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : null;
  }
  return null;
}

/**
 * Replaces the media with an inline player when the card links to a video.
 * @param {HTMLLIElement} card
 * @param {string} href
 */
function playInline(card, href) {
  const media = card.querySelector('.cards-video-card-image');
  if (!media) return false;
  const src = embedUrl(href);
  if (src) {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.title = card.querySelector('.cards-video-card-body')?.textContent.trim() || 'Video';
    media.replaceChildren(iframe);
  } else if (/\.(mp4|webm|m3u8)(\?|$)/i.test(href)) {
    const video = document.createElement('video');
    video.src = href;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    media.replaceChildren(video);
  } else {
    return false;
  }
  card.classList.add('cards-video-card-playing');
  return true;
}

/**
 * cards-video: grid of video thumbnails with duration badge and title.
 * Option intro-left: the first single-cell text row is an intro column beside the cards.
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children];
  let intro = null;
  if (block.classList.contains('intro-left') && rows.length > 1
    && rows[0].children.length === 1 && !rows[0].querySelector('picture')) {
    intro = rows.shift();
    intro.className = 'cards-video-intro';
  }

  const ul = document.createElement('ul');
  rows.forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-video-card';
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((cell) => {
      const pictureOnly = !!cell.querySelector('picture') && !cell.textContent.trim();
      cell.className = pictureOnly ? 'cards-video-card-image' : 'cards-video-card-body';
    });
    if (!li.textContent.trim() && !li.querySelector('picture')) return;

    // a cell or paragraph holding only a duration becomes the badge on the thumbnail
    let media = li.querySelector('.cards-video-card-image');
    if (!media) {
      const pic = li.querySelector('picture');
      if (pic) {
        media = document.createElement('div');
        media.className = 'cards-video-card-image';
        (pic.closest('a') || pic).replaceWith(media);
        media.append(pic);
        li.prepend(media);
      }
    }
    li.querySelectorAll('.cards-video-card-body p, .cards-video-card-body').forEach((el) => {
      if (el.children.length === 0 && DURATION.test(el.textContent.trim()) && media) {
        const badge = document.createElement('span');
        badge.className = 'cards-video-duration';
        badge.textContent = el.textContent.trim();
        media.append(badge);
        el.remove();
      }
    });

    const link = li.querySelector('a[href]');
    if (link) {
      li.classList.add('cards-video-card-linked');
      // Dynamic Media DASH streams have no in-page player here: open them in a new window
      if (/\.mpd(\?|#|$)/i.test(link.getAttribute('href'))) {
        link.target = '_blank';
        link.rel = 'noopener';
      }
      link.addEventListener('click', (e) => {
        if (playInline(li, link.href)) e.preventDefault();
      });
    }
    ul.append(li);
  });
  optimizeImages(ul);

  block.replaceChildren();
  if (intro) block.append(intro);
  block.append(ul);
}
