/* eslint-disable */
/* global WebImporter */

/**
 * video-feature parser (Deloitte Dynamic Media video.js player).
 *
 * Block contract (blocks/video-feature/video-feature.js): one row holding a
 * poster <picture>/<img>, a link to the video and an optional caption
 * (heading / paragraph).
 *
 * Source forms: div.video.cmp-video.cmp-video__modern, the player container
 * (div.cmp-video__container-video.dynamic-media-player), the inner
 * div.video-container, or a themed responsivegrid wrapper around the video.
 *
 * Video URL: the <source> stream (Dynamic Media only exposes a DASH .mpd);
 * when the player only holds a blob: src, the stream URL is derived from the
 * poster (is/image/deloitte/<asset> -> is/content/deloitte/<asset>.mpd).
 * A YouTube iframe / link, when present, wins.
 *
 * Variant: "light" when the claimed element is (or holds) the pale tinted
 * band wrapper (responsivegrid.dcom-theme3-5) - oracle / salesforce.
 */

function text(el) {
  return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
}

function absolute(url) {
  if (!url) return '';
  if (url.startsWith('//')) return `https:${url}`;
  return url;
}

function findYouTube(element) {
  const iframe = element.querySelector('iframe[src*="youtube"], iframe[data-src*="youtube"]');
  if (iframe) return absolute(iframe.getAttribute('src') || iframe.getAttribute('data-src'));
  const a = element.querySelector('a[href*="youtube.com/watch"], a[href*="youtu.be/"]');
  if (a) return a.getAttribute('href');
  const holder = element.querySelector('[data-video-id][class*="youtube"], [data-youtube-id]');
  if (holder) {
    const id = holder.getAttribute('data-youtube-id') || holder.getAttribute('data-video-id');
    if (id) return `https://www.youtube.com/watch?v=${id}`;
  }
  return '';
}

function posterUrl(element) {
  const img = element.querySelector('.vjs-poster img, picture img, img');
  if (img) {
    const src = img.getAttribute('src') || '';
    if (src && !src.startsWith('data:')) return { img, src: absolute(src) };
    const srcset = img.getAttribute('srcset') || '';
    const first = srcset.split(/\s+\d+[wx],?\s*/)[0].trim();
    if (first) return { img, src: absolute(first) };
  }
  const p = element.querySelector('[poster]');
  if (p) return { img: null, src: absolute(p.getAttribute('poster')) };
  return { img: null, src: '' };
}

function streamUrl(element, poster) {
  const sources = [...element.querySelectorAll('source[src], video[src]')]
    .map((s) => absolute(s.getAttribute('src')))
    .filter((s) => s && !s.startsWith('blob:'));
  const mp4 = sources.find((s) => /\.(mp4|webm|m3u8)(\?|$)/i.test(s));
  if (mp4) return mp4;
  if (sources.length) return sources[0];
  const m = poster && poster.match(/^(https?:\/\/[^/]+)\/is\/image\/([^/]+)\/([^?#]+)/);
  if (m) return `${m[1]}/is/content/${m[2]}/${m[3]}.mpd`;
  return '';
}

function videoTitle(element, img) {
  const alt = img ? (img.getAttribute('alt') || '').trim() : '';
  if (alt) return alt;
  const named = element.querySelector('[data-analytics-video-name]');
  if (named) {
    const name = named.getAttribute('data-analytics-video-name').split('|')[0].trim();
    if (name) return name;
  }
  return '';
}

function captionNodes(element) {
  const nodes = [];
  element.querySelectorAll('.cmp-title, .cmp-text, .cmp-video__title, .cmp-video__description').forEach((c) => {
    if (c.closest('.video-js, .vjs-control-bar')) return;
    if (nodes.some((n) => n.contains(c))) return;
    if (!text(c)) return;
    const blocks = [...c.querySelectorAll('h1, h2, h3, h4, h5, h6, p')].filter((n) => text(n));
    if (blocks.length) blocks.forEach((b) => nodes.push(b));
  });
  return nodes;
}

export default function parse(element, { document, params }) {
  const { img, src } = posterUrl(element);
  const href = findYouTube(element) || streamUrl(element, src);
  const title = videoTitle(element, img);
  const caption = captionNodes(element);

  const cell = [];
  if (src) {
    const picture = document.createElement('picture');
    const image = document.createElement('img');
    image.src = src;
    image.alt = title;
    picture.append(image);
    const p = document.createElement('p');
    p.append(picture);
    cell.push(p);
  }
  if (href) {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = href;
    a.textContent = title || href;
    p.append(a);
    cell.push(p);
  }
  cell.push(...caption);
  if (!cell.length) return;

  // Only when the claimed element carries the band itself (the catalog's
  // light instances claim the themed wrapper; plain ones claim the player).
  const light = element.matches('.dcom-theme3-5') || !!element.querySelector('.dcom-theme3-5');
  const name = light ? 'video-feature (light)' : 'video-feature';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: [[cell]] });
  element.replaceWith(block);
}
