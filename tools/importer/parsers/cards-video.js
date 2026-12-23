/* eslint-disable */
/* global WebImporter */

/**
 * cards-video parser.
 *
 * Block contract (blocks/cards-video/cards-video.js): one row per video,
 * cells = [picture-only thumbnail cell, body cell (title linked to the video
 * URL, optional duration paragraph like "23:42")].
 *
 * Source: a Dynamic Media video.js playlist (div.playlist-wrapper with
 * li.vjs-playlist-item entries: thumbnail, cite name, time duration). The
 * video sources are not in the list items; they come from the player's
 * data-dmvideoplaylistarray JSON on the enclosing .cmp-dm-video-wrapper,
 * paired with the items by name, then by order.
 * Deloitte Insights promo videos (no playlist): see parseDiPromoVideos.
 */

function text(el) {
  return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
}

function bestSrc(img) {
  const src = img.getAttribute('src') || '';
  if (src && !src.startsWith('data:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (candidates.length) {
    candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
    return candidates[0][0];
  }
  return img.getAttribute('data-src') || '';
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
  let holder = element.closest('[data-dmvideoplaylistarray]');
  if (!holder) {
    const wrapper = element.closest('.cmp-dm-video-wrapper, .cmp-dm-video, .cmp-video__container-video, .video');
    holder = wrapper && (wrapper.matches('[data-dmvideoplaylistarray]') ? wrapper : wrapper.querySelector('[data-dmvideoplaylistarray]'));
  }
  if (!holder) return [];
  try {
    const list = JSON.parse(holder.getAttribute('data-dmvideoplaylistarray'));
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function videoUrl(entry) {
  if (!entry || !Array.isArray(entry.sources) || !entry.sources.length) return '';
  const rank = (s) => {
    const src = (s && s.src) || '';
    if (/\.mp4(\?|$)/i.test(src)) return 0;
    if (/\.m3u8(\?|$)/i.test(src)) return 1;
    return 2;
  };
  const best = [...entry.sources].filter((s) => s && s.src).sort((a, b) => rank(a) - rank(b))[0];
  return best ? best.src : '';
}

// Deloitte Insights home "Videos": an intro text column beside DI promo cards
// (a.cmp-promo-tracking around div.cmp-di-promo: thumbnail + title, linking to
// YouTube). Emits `cards-video (intro-left)`: the intro is the first one-cell row.
function parseDiPromoVideos(element, document) {
  const anchors = [...element.querySelectorAll('a.cmp-promo-tracking')].filter((a) => a.querySelector('.cmp-di-promo'));
  if (!anchors.length) return false;
  const rows = [];
  const intro = [];
  element.querySelectorAll('.cmp-di-text p, .cmp-text p').forEach((p) => {
    if (anchors.some((a) => a.contains(p)) || !text(p)) return;
    const c = p.cloneNode(true);
    c.querySelectorAll('img, svg, script, style').forEach((n) => n.remove());
    [c, ...c.querySelectorAll('*')].forEach((n) => [...n.attributes].forEach((attr) => {
      if (attr.name !== 'href') n.removeAttribute(attr.name);
    }));
    intro.push(c);
  });
  if (intro.length) rows.push([intro]);
  anchors.forEach((a) => {
    const title = text(a.querySelector('.cmp-di-promo__content__title, h3, h4'));
    const imgEl = [...a.querySelectorAll('img')].find((i) => bestSrc(i));
    if (!title && !imgEl) return;
    const media = [];
    if (imgEl) {
      const img = document.createElement('img');
      img.src = bestSrc(imgEl);
      img.alt = imgEl.getAttribute('alt') || title;
      media.push(img);
    }
    const h = document.createElement('h3');
    const href = (a.getAttribute('href') || '').trim();
    if (href && !href.startsWith('#')) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = title;
      h.append(link);
    } else {
      h.textContent = title;
    }
    rows.push([media.length ? media : '', [h]]);
  });
  if (rows.length < 2 && !intro.length) return false;
  const name = intro.length ? 'cards-video (intro-left)' : 'cards-video';
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells: rows }));
  return true;
}

// Deloitte Insights custom HTML fragments ("More insights for you" on the Top 10
// page): an intro column (div.col-intro) beside a.article-box video promos
// (thumbnail, h3 title, "video • 4-min watch" footer). Emits
// `cards-video (intro-left)` with the section heading in the intro cell.
function parseArticleBoxVideos(element, document) {
  const boxes = [...element.querySelectorAll('a.article-box')];
  if (!boxes.length) return false;
  const rows = [];
  const intro = [];
  const heading = element.querySelector('.section-heading-col h2, h2');
  if (text(heading)) {
    const h2 = document.createElement('h2');
    h2.textContent = text(heading);
    intro.push(h2);
  }
  element.querySelectorAll('.col-intro p').forEach((p) => {
    if (!text(p)) return;
    const c = document.createElement('p');
    [...p.childNodes].forEach((n) => {
      if (n.nodeType === 3) c.append(n.textContent);
      else if (n.tagName === 'A' && n.getAttribute('href')) {
        const a = document.createElement('a');
        a.setAttribute('href', n.getAttribute('href'));
        a.textContent = text(n);
        c.append(a);
      } else c.append(n.textContent || '');
    });
    intro.push(c);
  });
  if (intro.length) rows.push([intro]);
  boxes.forEach((box) => {
    const title = text(box.querySelector('h3, h4, .promo-col'));
    const imgEl = [...box.querySelectorAll('img')].find((i) => bestSrc(i));
    if (!title && !imgEl) return;
    const media = [];
    if (imgEl) {
      const img = document.createElement('img');
      img.src = bestSrc(imgEl);
      img.alt = imgEl.getAttribute('alt') || title;
      media.push(img);
    }
    const body = [];
    const h = document.createElement('h3');
    const href = (box.getAttribute('href') || '').trim();
    if (href && !href.startsWith('#') && !/^javascript:/i.test(href)) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = title;
      h.append(link);
    } else {
      h.textContent = title;
    }
    body.push(h);
    const meta = [...box.querySelectorAll('.article-footer .pub-date, .article-footer .read-time')].map(text).filter(Boolean);
    if (meta.length) {
      const p = document.createElement('p');
      p.textContent = meta.join(' • ');
      body.push(p);
    }
    rows.push([media.length ? media : '', body]);
  });
  if (rows.length < 2) return false;
  // Source cards are stacked (image above title + meta, 3-up): `stacked` on top of
  // intro-left (which the block JS needs to lift the intro column).
  const name = intro.length ? 'cards-video (intro-left, stacked)' : 'cards-video (stacked)';
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells: rows }));
  return true;
}

export default function parse(element, { document, params }) {
  if (!element.querySelector('li.vjs-playlist-item, a.cmp-promo-tracking') && element.querySelector('a.article-box')
    && parseArticleBoxVideos(element, document)) return;
  if (!element.querySelector('li.vjs-playlist-item') && parseDiPromoVideos(element, document)) return;
  const playlist = readPlaylist(element);
  const used = new Set();
  const items = [...element.querySelectorAll('li.vjs-playlist-item')];

  const rows = [];
  items.forEach((item, index) => {
    const name = text(item.querySelector('.vjs-playlist-name, cite'));
    const imgEl = [...item.querySelectorAll('img')].find((i) => bestSrc(i));
    if (!name && !imgEl) return;

    let entry = playlist.find((p, i) => !used.has(i) && p && p.name && p.name.trim() === name);
    if (!entry && playlist[index] && !used.has(index)) entry = playlist[index];
    if (entry) used.add(playlist.indexOf(entry));

    const media = [];
    if (imgEl) {
      const img = document.createElement('img');
      img.src = bestSrc(imgEl);
      img.alt = imgEl.getAttribute('alt') || name;
      media.push(img);
    } else if (entry && (entry.thumbnail || entry.poster)) {
      const img = document.createElement('img');
      img.src = entry.thumbnail || entry.poster;
      img.alt = entry.posterAlt || name;
      media.push(img);
    }

    const body = [];
    const title = name || (entry && entry.name) || '';
    const href = videoUrl(entry);
    if (title) {
      const h = document.createElement('h3');
      if (href) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = title;
        h.append(a);
      } else {
        h.textContent = title;
      }
      body.push(h);
    }
    const duration = text(item.querySelector('.vjs-playlist-duration, time')) || formatDuration(entry && entry.duration);
    if (duration) {
      const p = document.createElement('p');
      p.textContent = duration;
      body.push(p);
    }
    const desc = entry && entry.description ? String(entry.description).trim() : '';
    if (desc) {
      const p = document.createElement('p');
      p.textContent = desc;
      body.push(p);
    }
    rows.push([media.length ? media : '', body]);
  });

  if (!rows.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-video', cells: rows });
  element.replaceWith(block);
}
