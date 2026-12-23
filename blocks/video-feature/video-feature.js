import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * video-feature — a single video shown as a poster image with a centred play button.
 * Clicking play swaps the poster for the player (mp4/webm file, YouTube or Vimeo, or any
 * other embeddable URL in an iframe).
 */

function optimizePictures(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '1200' }]));
  });
}

function embedUrl(href) {
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch (e) {
    return null;
  }
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'youtu.be') return `https://www.youtube.com/embed/${url.pathname.slice(1)}?autoplay=1&rel=0`;
  if (host.endsWith('youtube.com')) {
    const id = url.searchParams.get('v') || url.pathname.split('/').pop();
    return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  }
  if (host.endsWith('vimeo.com')) {
    const id = url.pathname.split('/').filter(Boolean).pop();
    return `https://player.vimeo.com/video/${id}?autoplay=1`;
  }
  return url.href;
}

function buildPlayer(href, title) {
  if (/\.(mp4|webm|m3u8)(\?|#|$)/i.test(href)) {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.src = href;
    if (title) video.setAttribute('aria-label', title);
    return video;
  }
  const iframe = document.createElement('iframe');
  iframe.src = embedUrl(href);
  iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  iframe.allowFullscreen = true;
  iframe.loading = 'lazy';
  iframe.title = title || 'Video';
  return iframe;
}

export default function decorate(block) {
  if (block.querySelector('.video-feature-media')) return;
  optimizePictures(block);

  const link = block.querySelector('a[href]');
  const href = link ? link.getAttribute('href') : '';
  const picture = block.querySelector('picture');
  const title = (link && link.textContent.trim() !== href && link.textContent.trim())
    || (picture && picture.querySelector('img')?.alt) || 'Play video';
  const caption = [...block.querySelectorAll('h1, h2, h3, h4, h5, h6, p')]
    .filter((el) => !el.querySelector('picture') && !(link && el.contains(link)) && el.textContent.trim());

  const media = document.createElement('div');
  media.className = 'video-feature-media';
  if (picture) {
    const poster = document.createElement('div');
    poster.className = 'video-feature-poster';
    poster.append(picture);
    media.append(poster);
  }

  block.replaceChildren(media);

  if (href && /\.mpd(\?|#|$)/i.test(href)) {
    // Dynamic Media DASH stream: no in-page player, the play overlay opens the stream
    const anchor = document.createElement('a');
    anchor.className = 'video-feature-play';
    anchor.href = href;
    anchor.target = '_blank';
    anchor.rel = 'noopener';
    anchor.setAttribute('aria-label', 'Play video');
    anchor.title = `${title} (opens in a new window)`;
    media.append(anchor);
  } else if (href) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-feature-play';
    button.setAttribute('aria-label', 'Play video');
    if (title !== 'Play video') button.title = title;
    media.append(button);
    const play = () => {
      media.replaceChildren(buildPlayer(href, title));
      media.classList.add('is-playing');
    };
    button.addEventListener('click', play);
    if (!picture) play();
  }

  if (caption.length) {
    const text = document.createElement('div');
    text.className = 'video-feature-caption';
    text.append(...caption);
    block.append(text);
  }
}
