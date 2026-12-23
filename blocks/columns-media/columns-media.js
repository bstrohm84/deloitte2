import { createOptimizedPicture } from '../../scripts/aem.js';

const VIDEO_RE = /(\.mp4|\.webm|youtube\.com|youtu\.be|vimeo\.com|brightcove|players\.)/i;

function isMediaCell(cell) {
  const hasMedia = cell.querySelector('picture, img, video, iframe');
  if (!hasMedia) return false;
  const clone = cell.cloneNode(true);
  clone.querySelectorAll('a').forEach((a) => {
    if (VIDEO_RE.test(a.href)) a.remove();
  });
  return !clone.textContent.trim();
}

function decorateVideo(cell) {
  const link = [...cell.querySelectorAll('a')].find((a) => VIDEO_RE.test(a.href));
  if (!link) return;
  cell.classList.add('columns-media-video');
  const picture = cell.querySelector('picture');
  const play = document.createElement('a');
  play.href = link.href;
  play.className = 'columns-media-play';
  play.setAttribute('aria-label', link.textContent.trim() || 'Play video');
  if (picture) {
    play.append(picture);
  }
  const span = document.createElement('span');
  span.className = 'columns-media-play-icon';
  play.append(span);
  const host = link.closest('p') || link;
  host.replaceWith(play);
  cell.querySelectorAll('p:empty').forEach((p) => p.remove());
}

export default function decorate(block) {
  const rows = [...block.children];
  const maxCols = Math.max(...rows.map((r) => r.children.length), 1);
  block.classList.add(`columns-media-${maxCols}-cols`);

  rows.forEach((row) => {
    row.classList.add('columns-media-row');
    [...row.children].forEach((cell, idx) => {
      if (isMediaCell(cell)) {
        cell.classList.add('columns-media-media');
        if (idx === 0) row.classList.add('columns-media-media-first');
        decorateVideo(cell);
      } else {
        cell.classList.add('columns-media-text');
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '900' }]));
  });
}
