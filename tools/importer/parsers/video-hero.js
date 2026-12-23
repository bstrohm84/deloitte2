/* eslint-disable */
/* global WebImporter */

/**
 * video-hero parser (existing site block, blocks/video-hero).
 *
 * Follows the library Video convention: 1 column; the first content row holds
 * the video source (a link to the video file) plus the optional poster image.
 * The site's video-hero adds one more single-cell row with the overlay text,
 * as authored on the existing home pages:
 *   row 1: <p><a href="…mp4">…mp4</a></p>, optional poster <p><img></p>
 *   row 2: <h2>, lede <p>, one <p><em><a></a></em></p> per CTA (outlined buttons)
 *
 * Source: div.video.cmp-video__homepage. The live player streams an adaptive
 * set (<source …/is/content/deloitte/<name>-AVS.mpd>), which a plain <video>
 * cannot play. The set's progressive mp4 renditions are listed by Dynamic
 * Media (req=set,json, CORS *): the 720p rendition (or the largest below it)
 * is used, by its file path (…/_media_/….mp4: the block needs an .mp4 URL).
 * Without one, the stream link itself is kept.
 */

function text(el) {
  return (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function absolute(href, base) {
  try { return new URL(href, base).href; } catch (e) { return href; }
}

function progressiveMp4(streamUrl) {
  const m = /^(https?:\/\/[^/]+)\/is\/content\/(.+?)(\.mpd|\.m3u8)?(\?.*)?$/i.exec(streamUrl || '');
  if (!m) return null;
  const [, origin, set] = m;
  try {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${origin}/is/image/${set}?req=set,json`, false);
    xhr.send();
    if (xhr.status !== 200) return null;
    const json = JSON.parse(xhr.responseText.replace(/^[^{]*/, '').replace(/[^}]*$/, ''));
    let items = json && json.set && json.set.item;
    if (!items) return null;
    if (!Array.isArray(items)) items = [items];
    const mp4 = items
      .map((i) => i && i.v)
      .filter((v) => v && v.suffix === 'mp4' && v.id)
      .map((v) => ({ id: /\.mp4$/i.test(v.path || '') ? v.path : v.id, h: parseInt(v.dy, 10) || 0 }))
      .sort((a, b) => b.h - a.h);
    const pick = mp4.find((v) => v.h <= 720) || mp4[mp4.length - 1];
    return pick ? `${origin}/is/content/${pick.id}` : null;
  } catch (e) {
    return null;
  }
}

export default function parse(element, { document, params }) {
  const base = (params && params.originalURL)
    || (document.location && document.location.href) || 'https://www.deloitte.com/';
  const p = (child) => { const n = document.createElement('p'); if (child) n.append(child); return n; };

  // row 1: video source (+ poster)
  // video.js swaps the rendered <video src> for a blob: URL (MSE); the authored
  // stream stays in <source src> (or, failing that, somewhere in the markup).
  const srcs = [...element.querySelectorAll('video source[src], video[src]')]
    .map((n) => n.getAttribute('src'))
    .filter((s) => s && !/^blob:/i.test(s));
  if (!srcs.length) {
    const m = /https?:\/\/[^"'\s<>]+\/is\/content\/[^"'\s<>]+?\.(mpd|m3u8|mp4)/i.exec(element.innerHTML);
    if (m) srcs.push(m[0]);
  }
  const streamUrl = srcs.length ? absolute(srcs[0], base) : '';
  const videoUrl = /\.(mp4|webm)(\?|$)/i.test(streamUrl) ? streamUrl : (progressiveMp4(streamUrl) || streamUrl);
  const sourceCell = [];
  if (videoUrl) {
    const a = document.createElement('a');
    a.href = videoUrl;
    a.textContent = videoUrl;
    sourceCell.push(p(a));
  }
  const posterHolder = element.querySelector('[data-bg-image]');
  const poster = posterHolder && posterHolder.getAttribute('data-bg-image');
  if (poster) {
    const img = document.createElement('img');
    img.src = absolute(poster, base);
    img.alt = '';
    sourceCell.push(p(img));
  }

  // row 2: overlay text
  const textScope = element.querySelector('.cmp-video__text') || element;
  const content = [];
  const heading = textScope.querySelector('h1, h2, h3');
  if (heading && text(heading)) {
    const h = document.createElement('h2');
    h.textContent = text(heading);
    content.push(h);
  }
  textScope.querySelectorAll('.title-v2 p, .cmp-text p').forEach((src) => {
    if (src.closest('.cmp-video__cta') || !text(src)) return;
    content.push(p(document.createTextNode(text(src))));
  });
  textScope.querySelectorAll('.cmp-video__cta a[href]').forEach((a) => {
    const label = text(a);
    if (!label) return;
    const link = document.createElement('a');
    link.href = absolute(a.getAttribute('href'), base);
    link.textContent = label;
    const em = document.createElement('em');
    em.append(link);
    content.push(p(em));
  });

  const cells = [];
  if (sourceCell.length) cells.push([sourceCell]);
  if (content.length) cells.push([content]);
  const block = WebImporter.Blocks.createBlock(document, { name: 'video-hero', cells });
  element.replaceWith(block);
}
