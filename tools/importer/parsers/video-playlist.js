/* eslint-disable */
/* global WebImporter */

/**
 * video-playlist parser (Deloitte Dynamic Media video.js playlist).
 *
 * Block contract (blocks/video-playlist/video-playlist.js):
 *   Row 1: intro (heading + text, no video link).
 *   Each further row = one episode: thumbnail picture | title, duration
 *   paragraph (e.g. 2:30) and the video link.
 *
 * Source forms: div.video.cmp-video:has(.cmp-video__playlist), or a wider
 * responsivegrid claim that also holds an intro column next to the video
 * (mergers-acquisitions). Intro = headings / text outside the player and
 * playlist. Episodes come from the rendered playlist items (.vjs-playlist-item);
 * their video URLs come from the player's data-dmvideoplaylistarray JSON
 * (paired by name, then by order). With no rendered items, the JSON alone
 * drives the episode rows. Dynamic Media only exposes DASH .mpd streams.
 */

const ORIGIN = 'https://www.deloitte.com';

function text(el) {
  return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
}

function absolute(url) {
  if (!url) return '';
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('/')) return `${ORIGIN}${url}`;
  return url;
}

function formatDuration(seconds) {
  const s = Math.round(Number(seconds) || 0);
  if (!s) return '';
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

function readPlaylist(element) {
  const holder = element.querySelector('[data-dmvideoplaylistarray]');
  if (!holder) return [];
  try {
    const arr = JSON.parse(holder.getAttribute('data-dmvideoplaylistarray'));
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function sourceOf(entry) {
  if (!entry || !Array.isArray(entry.sources)) return '';
  const srcs = entry.sources.map((s) => absolute(s && s.src)).filter(Boolean);
  return srcs.find((s) => /\.(mp4|webm|m3u8)(\?|$)/i.test(s)) || srcs[0] || '';
}

function isChrome(el) {
  return !!el.closest('.video-js, .vjs-playlist, .playlist-wrapper, .vjs-control-bar, .cmp-video__playlist, script');
}

function introNodes(element) {
  const nodes = [];
  element.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol').forEach((n) => {
    if (isChrome(n)) return;
    if (nodes.some((x) => x.contains(n))) return;
    if (!text(n)) return;
    nodes.push(n);
  });
  return nodes;
}

function episodeRow(document, { thumb, alt, title, duration, href }) {
  const left = [];
  if (thumb) {
    const picture = document.createElement('picture');
    const img = document.createElement('img');
    img.src = thumb;
    img.alt = alt || title || '';
    picture.append(img);
    left.push(picture);
  }
  const right = [];
  const t = document.createElement('p');
  t.textContent = title || alt || 'Video';
  right.push(t);
  if (duration) {
    const d = document.createElement('p');
    d.textContent = duration;
    right.push(d);
  }
  if (href) {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = href;
    a.textContent = href;
    p.append(a);
    right.push(p);
  }
  return [left.length ? left : '', right];
}

export default function parse(element, { document, params }) {
  const playlist = readPlaylist(element);
  const used = new Set();
  const byName = (name) => {
    const i = playlist.findIndex((e, idx) => !used.has(idx) && e && text({ textContent: e.name || '' }) === name);
    return i;
  };

  const episodes = [];
  const items = [...element.querySelectorAll('.vjs-playlist-item')];
  items.forEach((item, index) => {
    const img = item.querySelector('img');
    const title = text(item.querySelector('.vjs-playlist-name'))
      || (img && (img.getAttribute('alt') || '').trim()) || '';
    const duration = text(item.querySelector('.vjs-playlist-duration'));
    let idx = byName(title);
    if (idx < 0 && index < playlist.length && !used.has(index)) idx = index;
    const entry = idx >= 0 ? playlist[idx] : null;
    if (idx >= 0) used.add(idx);
    let thumb = img ? (img.getAttribute('src') || '') : '';
    if ((!thumb || thumb.startsWith('data:')) && img) {
      thumb = (img.getAttribute('srcset') || '').split(/\s+\d+[wx],?\s*/)[0].trim();
    }
    if ((!thumb || thumb.startsWith('data:')) && entry) thumb = entry.thumbnail || entry.poster || '';
    episodes.push({
      thumb: absolute(thumb),
      alt: img ? (img.getAttribute('alt') || '').trim() : '',
      title,
      duration: duration || (entry ? formatDuration(entry.duration) : ''),
      href: sourceOf(entry),
    });
  });

  // No rendered playlist items: build the episodes from the JSON alone.
  if (!episodes.length) {
    playlist.forEach((entry) => {
      if (!entry) return;
      episodes.push({
        thumb: absolute(entry.thumbnail || entry.poster || ''),
        alt: entry.posterAlt || '',
        title: entry.name || '',
        duration: formatDuration(entry.duration),
        href: sourceOf(entry),
      });
    });
  }

  if (!episodes.length) return;

  const cells = [];
  const intro = introNodes(element);
  if (intro.length) cells.push([intro, '']);
  episodes.forEach((ep) => cells.push(episodeRow(document, ep)));

  const block = WebImporter.Blocks.createBlock(document, { name: 'video-playlist', cells });
  element.replaceWith(block);
}
