/* eslint-disable */
/* global WebImporter */

/**
 * hero-promo parser.
 *
 * Decorator contract (blocks/hero-promo/hero-promo.js): the first <picture>
 * becomes the background, everything else is overlay content; a paragraph
 * holding only a link becomes a button.
 * Cells: row 1 = background image, row 2 = heading, optional subheading,
 * text and standalone CTA links (popup-only CTAs keep their label as text).
 *
 * Source: mid-page CTA hero (cmp-cta__bg-img--hero). The background lives in
 * data-*-img-path attributes and an inline background-image style, not in an
 * <img>. The block holds a single background, so the desktop rendition is
 * used (mobile/tablet crops in data-mobile-img-path / data-tablet-img-path
 * have no slot in the block).
 */

const SKIP = [
  'script', 'style', 'noscript', 'template', 'button', 'video', 'source',
  '.video-js', '[class*="vjs-"]', '.cmp-video', '.sr-only', '.visually-hidden',
  '.cmp-layout-container--hide', '.cmp-cta--hide', '.display-none',
  '#list_image_newWindowAlert', '[hidden]',
].join(',');

function text(el) {
  return (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function styleUrl(el) {
  const m = (el.getAttribute('style') || '').match(/background-image:\s*url\((['"]?)([^'")]+)\1\)/i);
  return m ? m[2].replace(/&quot;/g, '') : '';
}

function absolutize(url) {
  if (!url) return '';
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('/')) return `https://www.deloitte.com${url}`;
  return url;
}

function looksValid(url) {
  // some inline styles hold a mangled, re-encoded copy of the DM URL
  return url && !/\/2f\/2f|%20/i.test(url) && !url.startsWith('data:');
}

function findBackground(element) {
  const nodes = [element, ...element.querySelectorAll('[data-desktop-img-path], [data-img-path], [style*="background-image"]')];
  for (const n of nodes) {
    if (n.closest && n !== element && n.closest('.cmp-layout-container--hide')) continue;
    const candidates = [
      n.getAttribute('data-desktop-img-path'),
      n.getAttribute('data-tablet-img-path'),
      n.getAttribute('data-img-path'),
      styleUrl(n),
    ].map(absolutize).filter(looksValid);
    if (candidates.length) return candidates[0];
  }
  return '';
}

function bestSrc(img) {
  const src = img.getAttribute('src') || '';
  if (src && !src.startsWith('data:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (!candidates.length) return img.getAttribute('data-src') || '';
  candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
  return candidates[0][0];
}

function isRealHref(href) {
  return href && !/^(#|javascript:)/i.test(href.trim());
}

// visible label: screen-reader duplicates and icons removed
function label(a) {
  const c = a.cloneNode(true);
  c.querySelectorAll(SKIP).forEach((n) => n.remove());
  return text(c);
}

function link(document, a) {
  const out = document.createElement('a');
  out.href = a.getAttribute('href');
  out.textContent = label(a);
  return out;
}

// inline copy of a text element: keeps real links and basic emphasis
function inline(document, src, target) {
  [...src.childNodes].forEach((n) => {
    if (n.nodeType === 3) target.append(document.createTextNode(n.textContent.replace(/\s+/g, ' ')));
    else if (n.nodeType === 1 && !n.matches(SKIP) && !n.matches('i[class^="icon-"]')) {
      if (n.tagName === 'A') {
        if (!text(n)) return;
        if (isRealHref(n.getAttribute('href'))) target.append(link(document, n));
        else target.append(document.createTextNode(text(n)));
      } else if (['STRONG', 'B', 'EM', 'SUP', 'SUB', 'BR'].includes(n.tagName)) {
        const c = document.createElement(n.tagName.toLowerCase());
        inline(document, n, c);
        target.append(c);
      } else inline(document, n, target);
    }
  });
  return target;
}

function collectContent(document, element) {
  const out = [];
  const seen = new Set();
  element.querySelectorAll('h1, h2, h3, h4, h5, h6, p, img, a[href]').forEach((n) => {
    if (n.closest(SKIP)) return;
    if ([...seen].some((s) => s.contains(n))) return;
    if (n.tagName === 'IMG') {
      // co-branding logos and other inline images (the background is not an <img>)
      const src = bestSrc(n);
      if (!src || src.startsWith('data:')) return;
      const img = document.createElement('img');
      img.src = src;
      img.alt = n.getAttribute('alt') || '';
      const p = document.createElement('p');
      p.append(img);
      out.push(p);
      return;
    }
    if (n.tagName === 'A') {
      // standalone CTA buttons (links inside text are copied with their paragraph)
      if (n.closest('h1, h2, h3, h4, h5, h6, p')) return;
      const href = n.getAttribute('href');
      if (!label(n)) return;
      const p = document.createElement('p');
      // popup-only CTAs (javascript:void / #) keep their label as text so
      // authors can link it; there is no target to carry over
      if (isRealHref(href)) p.append(link(document, n));
      else p.textContent = label(n);
      out.push(p);
      seen.add(n);
      return;
    }
    if (n.tagName === 'P' && n.closest('h1, h2, h3, h4, h5, h6')) return;
    if (!text(n)) return;
    const tag = n.tagName.toLowerCase();
    const el = inline(document, n, document.createElement(tag));
    out.push(el);
    seen.add(n);
  });
  // mid-page promo: when an earlier h1 (the page hero) exists, shift headings
  // down a level; a promo that is the page's top hero keeps its h1
  const earlierH1 = [...document.querySelectorAll('h1')]
    .some((h) => !element.contains(h) && (h.compareDocumentPosition(element) & 4)
      && !h.closest('header, footer, .cmp-layout-container--hide'));
  if (earlierH1 && out.some((e) => e.tagName === 'H1')) {
    out.forEach((e, i) => {
      const m = e.tagName.match(/^H([1-5])$/);
      if (!m) return;
      const h = document.createElement(`h${+m[1] + 1}`);
      h.append(...e.childNodes);
      out[i] = h;
    });
  }
  return out;
}

export default function parse(element, { document, params }) {
  const cells = [];

  const mediaCell = [];
  const bg = findBackground(element);
  if (bg) {
    const img = document.createElement('img');
    img.src = bg;
    img.alt = '';
    mediaCell.push(img);
  }
  if (mediaCell.length) cells.push([mediaCell]);

  const content = collectContent(document, element);
  cells.push([content.length ? content : '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-promo', cells });
  element.replaceWith(block);
}
