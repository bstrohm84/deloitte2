/* eslint-disable */
/* global WebImporter */

/**
 * columns-media: Deloitte split media/text sections.
 * One row per media/text pair: a media cell (picture, or a picture plus a
 * video link) and a text cell (heading, paragraphs, lists, CTA links).
 *
 * Source forms:
 *   - CTA component (cmp-cta__container-content with cmp-cta__img-container)
 *   - container row (cmp-container__row > columns: title/text | image/video)
 *   - dual animation slider (left text slides paired with right media slides)
 *   - video component with text (cmp-video__container-text + container-video)
 *   - sectional wrapper (cmp-container__sectional-wrapper)
 *   - fallback: first image vs everything else
 *
 * Variants (option classes the block supports):
 *   image-left-panel-cyan       CTA on dcom-theme1-1
 *   image-left-panel-cyan-light CTA on dcom-theme4-1
 *   image-left-panel-light      CTA banner on bg-teal1
 *   image-left                  CTA single button / multiple buttons
 *   image-left-2                CTA standard image full width
 *   image-left-panel            other CTA forms
 *   image-left-3                sectional wrapper
 *   panel-2 / panel             video component with text (text left / no controls)
 *   image-dark                  container row with a Dynamic Media video player
 *   cyan                        YouTube video or dual animation slider
 *
 * Video: Dynamic Media players only expose a DASH (.mpd) stream, so the
 * poster image is linked to the stream (keeps the cell a media cell). YouTube
 * embeds keep their URL only in the component's JSON-LD (or the consented
 * iframe); without either the cookie fallback is dropped and no link remains.
 * Content inside hidden containers (cmp-layout-container--hide) is ignored.
 */

const JUNK = [
  'script', 'style', 'noscript', 'svg', 'button', 'template',
  '.cmp-video__cookie-fallback', '[class*="youtube-fallback"]',
  '.video-js', '.cmp-video-dm', '.vjs-control-bar', '.vjs-text-track-display',
  '.cmp-sticky-bar__breaker', '.sr-only', '.swiper-notification',
  '.swiper-pagination', '.swiper-button-prev', '.swiper-button-next',
  '.swiper-scrollbar', '.cmp-dual-slider__controls', '.cmp-dual-slider__peek',
  'i[class*="icon"]', '.ghost',
].join(', ');

function text(el) {
  return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
}

function realHref(a) {
  if (!a) return null;
  const href = (a.getAttribute('href') || '').trim();
  if (!href || href.startsWith('#') || /^javascript:/i.test(href)) return null;
  return href;
}

function bestSrc(img) {
  const src = img.getAttribute('src') || '';
  if (src && !src.startsWith('data:') && !src.startsWith('blob:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (candidates.length) {
    candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
    return candidates[0][0];
  }
  return img.getAttribute('data-src') || '';
}

function cleanImg(document, img) {
  const src = bestSrc(img);
  if (!src) return null;
  const out = document.createElement('img');
  out.src = src;
  out.alt = img.getAttribute('alt') || '';
  return out;
}

function isFallbackImg(img) {
  return !!img.closest('.cmp-video__cookie-fallback, [class*="youtube-fallback"]')
    || /\/fallback_v/i.test(img.getAttribute('src') || '');
}

// JSON-LD video data (YouTube embeds keep their URL only there).
function videoLd(scope) {
  const scripts = [...scope.querySelectorAll('script[type="application/ld+json"]')];
  for (let i = 0; i < scripts.length; i += 1) {
    try {
      const j = JSON.parse(scripts[i].textContent);
      if (j && (j.embedUrl || j.contentUrl)) return j;
    } catch (e) { /* ignore */ }
  }
  return null;
}

function youtubeWatch(url) {
  const m = (url || '').match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/);
  return m ? `https://www.youtube.com/watch?v=${m[1]}` : url;
}

function hasVideo(scope) {
  return !!scope.querySelector('video, .cmp-video-dm, .cmp-video__container-video, iframe[src*="youtube"], iframe[src*="vimeo"]');
}

// Media cell content for a column that holds an image and/or video.
function mediaCell(document, col) {
  const out = [];
  const dm = col.querySelector('video, .cmp-video-dm');
  const iframe = col.querySelector('iframe[src*="youtube"], iframe[src*="vimeo"]');
  const ld = videoLd(col);
  const poster = (dm && (dm.getAttribute('poster')
    || (col.querySelector('video[poster]') && col.querySelector('video[poster]').getAttribute('poster')))) || '';
  const imgs = [...col.querySelectorAll('img')].filter((i) => !isFallbackImg(i) && bestSrc(i));

  if (dm) {
    // Dynamic Media player: poster image linked to the stream.
    const source = col.querySelector('source[src]');
    const src = (source && source.getAttribute('src')) || '';
    let img = null;
    if (poster) {
      img = document.createElement('img');
      img.src = poster;
      img.alt = '';
    } else if (imgs[0]) {
      img = cleanImg(document, imgs[0]);
    }
    if (src && !src.startsWith('blob:')) {
      const a = document.createElement('a');
      a.href = src;
      if (/\.(mp4|webm)(\?|$)/i.test(src)) {
        // Decorator turns an mp4 link into a play overlay.
        if (img) out.push(img);
        a.textContent = text(col.querySelector('[data-analytics-video-name]')) || 'Play video';
        const p = document.createElement('p');
        p.append(a);
        out.push(p);
      } else if (img) {
        a.append(img);
        out.push(a);
      } else {
        a.textContent = src;
        out.push(a);
      }
    } else if (img) {
      out.push(img);
    }
    return out;
  }

  const embed = (iframe && iframe.getAttribute('src')) || (ld && (ld.embedUrl || ld.contentUrl)) || '';
  if (embed) {
    const thumb = (ld && ld.thumbnailUrl) || (imgs[0] && bestSrc(imgs[0])) || '';
    if (thumb) {
      const img = document.createElement('img');
      img.src = Array.isArray(thumb) ? thumb[0] : thumb;
      img.alt = (ld && ld.name) || '';
      out.push(img);
    }
    const a = document.createElement('a');
    a.href = youtubeWatch(embed);
    a.textContent = (ld && ld.name) || 'Play video';
    const p = document.createElement('p');
    p.append(a);
    out.push(p);
    return out;
  }

  imgs.forEach((i) => {
    const img = cleanImg(document, i);
    if (img) out.push(img);
  });
  return out;
}

function stripAttrs(root) {
  [root, ...root.querySelectorAll('*')].forEach((e) => {
    [...e.attributes].forEach((attr) => {
      if (!['href', 'title', 'src', 'alt', 'colspan', 'rowspan'].includes(attr.name)) e.removeAttribute(attr.name);
    });
  });
}

// Rich text content of a column, in document order.
function textCell(document, col) {
  const clone = col.cloneNode(true);
  clone.querySelectorAll(JUNK).forEach((n) => n.remove());
  const out = [];
  const picked = [...clone.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, table, blockquote, img, a')]
    .filter((n) => !n.parentElement.closest('h1, h2, h3, h4, h5, h6, p, ul, ol, table, blockquote'))
    .filter((n) => !(n.tagName === 'IMG' && n.closest('a')));
  // Anchors nested in other anchors' scope are handled by their parent anchor.
  const nodes = picked.filter((n) => !(n.tagName !== 'A' && n.closest('a')));
  nodes.forEach((n) => {
    if (n.tagName === 'IMG') {
      const img = cleanImg(document, n);
      if (img) out.push(img);
      return;
    }
    if (n.tagName === 'A') {
      const href = realHref(n);
      const label = text(n);
      if (!href) return;
      const a = document.createElement('a');
      a.href = href;
      const img = n.querySelector('img');
      if (label) {
        a.textContent = label;
      } else if (img) {
        const ci = cleanImg(document, img);
        if (!ci) return;
        a.append(ci);
      } else return;
      const p = document.createElement('p');
      p.append(a);
      out.push(p);
      return;
    }
    if (!text(n) && !n.querySelector('img')) return;
    let node = n;
    if (n.tagName === 'H1') {
      // Keep a single page h1 (the hero); demote section h1s.
      node = document.createElement('h2');
      node.innerHTML = n.innerHTML;
    } else {
      node = n.cloneNode(true);
    }
    node.querySelectorAll('a').forEach((a) => { if (!text(a) && !a.querySelector('img')) a.remove(); });
    node.querySelectorAll('img').forEach((i) => {
      const ci = cleanImg(document, i);
      if (ci) i.replaceWith(ci); else i.remove();
    });
    stripAttrs(node);
    out.push(node);
  });
  if (!out.length && text(clone)) {
    const p = document.createElement('p');
    p.textContent = text(clone);
    out.push(p);
  }
  return out;
}

function isMediaColumn(col) {
  const clone = col.cloneNode(true);
  clone.querySelectorAll(JUNK).forEach((n) => n.remove());
  const hasImg = [...col.querySelectorAll('img')].some((i) => !isFallbackImg(i) && bestSrc(i));
  return (hasImg || hasVideo(col)) && !text(clone);
}

function cellFor(document, col) {
  return isMediaColumn(col) ? mediaCell(document, col) : textCell(document, col);
}

function buildRow(document, cols) {
  return cols.map((c) => cellFor(document, c)).filter((c) => c.length);
}

function directCols(row) {
  return [...row.children].filter((c) => !c.matches('.cmp-sticky-bar__breaker, .ghost, script, style')
    && (text(c) || c.querySelector('img, video, iframe, .cmp-video')));
}

const HIDDEN = '.cmp-layout-container--hide, .cmp-cta--hide, .display-none';

// Queries that ignore hidden (authoring-disabled) containers inside the element.
function qsa(element, selector) {
  return [...element.querySelectorAll(selector)].filter((n) => {
    const h = n.closest(HIDDEN);
    return !h || !element.contains(h) || h === element;
  });
}

function qs(element, selector) {
  return qsa(element, selector)[0] || null;
}

function collectRows(document, element) {
  // Dual animation slider: text slides (left) paired with media slides (right).
  const left = qs(element, '.cmp-dual-slider__left-wrapper');
  const right = qs(element, '.cmp-dual-slider__right-wrapper');
  if (left && right) {
    const ls = [...left.querySelectorAll('.swiper-slide')].filter((s) => !s.classList.contains('swiper-slide-duplicate'));
    const rs = [...right.querySelectorAll('.swiper-slide')].filter((s) => !s.classList.contains('swiper-slide-duplicate'));
    const rows = [];
    ls.forEach((s, i) => {
      const cells = [textCell(document, s)];
      if (rs[i]) cells.push(mediaCell(document, rs[i]));
      const row = cells.filter((c) => c.length);
      if (row.length) rows.push(row);
    });
    if (rows.length) return rows;
  }

  // Dual slider v2: each slide holds text and media.
  const v2 = [...qsa(element, '.cmp-dual-slider-v2__slide .swiper-slide, .swiper-slide.cmp-dual-slider-v2__slide-item')]
    .filter((s) => !s.classList.contains('swiper-slide-duplicate'));
  if (element.matches('.cmp-dual-slider-v2__slide') || v2.length) {
    const slides = v2.length ? v2 : [element];
    const rows = [];
    slides.forEach((s) => {
      const media = s.querySelector('.cmp-video, .cmp-image-v3, .image, picture');
      if (media && media !== s) {
        const clone = s.cloneNode(true);
        const idx = [...s.querySelectorAll('*')].indexOf(media);
        const cm = [...clone.querySelectorAll('*')][idx];
        if (cm) cm.remove();
        const row = [textCell(document, clone), mediaCell(document, media)].filter((c) => c.length);
        if (row.length) rows.push(row);
      } else {
        const row = [textCell(document, s)].filter((c) => c.length);
        if (row.length) rows.push(row);
      }
    });
    if (rows.length) return rows;
  }

  // CTA component: image container + text/button wrappers.
  const ctaContent = qs(element, '.cmp-cta__container-content');
  const imgBox = qs(element, '.cmp-cta__img-container');
  if (ctaContent && imgBox) {
    const textCols = [...ctaContent.children].filter((c) => c !== imgBox && !c.contains(imgBox)
      && (text(c) || c.querySelector('a[href]')));
    const holder = document.createElement('div');
    textCols.forEach((c) => holder.append(c.cloneNode(true)));
    const media = mediaCell(document, imgBox);
    const body = textCell(document, holder);
    const right = qs(element, '.cmp-cta--image--right');
    const row = (right ? [body, media] : [media, body]).filter((c) => c.length);
    if (row.length) return [row];
  }

  // Video component with text beside the player.
  const vText = qs(element, '.cmp-video__container-text');
  const vVideo = qs(element, '.cmp-video__container-video');
  if (vText && vVideo && !qs(element, '.cmp-container__row')) {
    const textFirst = !!qs(element, '.cmp-video__text-left, .cmp-video__text-on-left')
      || !qs(element, '.video-flex-reverse');
    const t = textCell(document, vText);
    const m = mediaCell(document, vVideo);
    const row = (textFirst ? [t, m] : [m, t]).filter((c) => c.length);
    if (row.length) return [row];
  }

  // Container row: one cell per grid column.
  const rowEl = element.matches('.cmp-container__row') ? element : qs(element, '.cmp-container__row');
  if (rowEl) {
    const cols = directCols(rowEl);
    if (cols.length >= 2) {
      const row = buildRow(document, cols);
      if (row.length) return [row];
    }
  }

  // Sectional wrapper.
  const sectional = qs(element, '.cmp-container__sectional-wrapper');
  if (sectional) {
    let cols = directCols(sectional);
    while (cols.length === 1 && cols[0].children.length) cols = directCols(cols[0]);
    if (cols.length >= 2) {
      const row = buildRow(document, cols);
      if (row.length) return [row];
    }
  }

  // Fallback: first real image (or video) vs the rest.
  const img = [...qsa(element, 'img')].find((i) => !isFallbackImg(i) && bestSrc(i));
  const mediaHost = (img && (img.closest('.cmp-image-v3, .cmp-image, .image, picture') || img))
    || qs(element, '.cmp-video__container-video');
  if (mediaHost && mediaHost !== element) {
    const media = mediaCell(document, mediaHost);
    const clone = element.cloneNode(true);
    const idx = [...element.querySelectorAll('*')].indexOf(mediaHost);
    const cm = [...clone.querySelectorAll('*')][idx];
    if (cm) cm.remove();
    const row = [media, textCell(document, clone)].filter((c) => c.length);
    if (row.length) return [row];
  }
  const only = textCell(document, element);
  return only.length ? [[only]] : [];
}

function has(element, selector) {
  return element.matches(selector) || !!qs(element, selector);
}

function detectVariant(element) {
  const isCta = has(element, '.cmp-cta__img-container');
  if (isCta) {
    if (has(element, '.dcom-theme1-1')) return 'image-left-panel-cyan';
    if (has(element, '.dcom-theme4-1')) return 'image-left-panel-cyan-light';
    if (has(element, '.cmp-cta__banner--bg-teal1')) return 'image-left-panel-light';
    if (has(element, '.cmp-cta__single-btn')) return 'image-left';
    if (has(element, '.cmp-cta__standard-img--full-width')) return 'image-left-2';
    // Homepage careers "Join us": large left-50 image CTA with no theme/banner on the
    // CTA root -> white ground, no panel, buttons side by side. image-left renders
    // the white/no-panel look; `large` lets the design pass size it.
    const ctaRoot = element.matches('div.cta') ? element : qs(element, 'div.cta');
    if (ctaRoot && ctaRoot.matches('.cmp-cta__standard-img--large--left-50')
      && !/\bdcom-theme|\bcmp-cta__banner/.test(ctaRoot.className)) return 'image-left, large';
    return 'image-left-panel';
  }
  if (has(element, '.cmp-container__sectional-wrapper')) return 'image-left-3';
  if (has(element, '.cmp-video__container-text')) {
    if (has(element, '.cmp-video__text-left')) return 'panel-2';
    if (has(element, '.cmp-video__without-controls')) return 'panel';
  }
  if (has(element, '.cmp-dual-slider__left-wrapper') || has(element, '.cmp-video__cookie-fallback, [class*="youtube-fallback"]')) return 'cyan';
  if (has(element, '.cmp-video-dm, video')) return 'image-dark';
  return null;
}

export default function parse(element, { document, params }) {
  const rows = collectRows(document, element);
  if (!rows.length) return;
  const width = Math.max(...rows.map((r) => r.length));
  const cells = rows.map((r) => {
    const row = r.slice();
    while (row.length < width) row.push('');
    return row;
  });
  const variant = detectVariant(element);
  const name = variant ? `columns-media (${variant})` : 'columns-media';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
