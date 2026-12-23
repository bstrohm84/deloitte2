/* eslint-disable */
/* global WebImporter */

/**
 * carousel-quote parser.
 *
 * Block contract (blocks/carousel-quote/carousel-quote.js): one row per
 * slide. Optional picture-only headshot cell, then a text cell: the quote
 * paragraph(s) followed by an attribution paragraph (the last paragraph).
 *
 * Source forms:
 *   - swiper scrollbar carousel (div.cmp-carousel-scrollbar.swiper) whose
 *     .swiper-slide items each hold a pull-quote (.cmp-pull-quote) with an
 *     optional .cmp-pull-quote-content__image headshot and a .cmp-text body
 *   - a single pull-quote (no swiper)                       -> one slide
 *   - an Infogram embed (div.infogram) the catalog grouped here: the quotes
 *     live inside the third-party iframe, so the slide carries a link to the
 *     embed URL (no quote text is available in the page)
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

function cleanParagraph(p, document) {
  const out = document.createElement('p');
  const walk = (node, target) => {
    node.childNodes.forEach((n) => {
      if (n.nodeType === 3) {
        target.append(n.textContent);
      } else if (n.nodeType === 1) {
        const tag = n.tagName;
        if (['SCRIPT', 'STYLE', 'IMG', 'PICTURE', 'SVG', 'BUTTON', 'I'].includes(tag)) return;
        if (tag === 'BR') {
          target.append(document.createElement('br'));
        } else if (tag === 'A' && n.getAttribute('href') && text(n)) {
          const a = document.createElement('a');
          a.href = n.getAttribute('href');
          a.textContent = text(n);
          target.append(a);
        } else if (['STRONG', 'B', 'EM', 'I', 'U', 'SUP', 'SUB'].includes(tag)) {
          const e = document.createElement(tag.toLowerCase());
          walk(n, e);
          if (text(e)) target.append(e);
        } else {
          walk(n, target);
        }
      }
    });
  };
  walk(p, out);
  // trim trailing <br>s
  while (out.lastChild && (out.lastChild.nodeName === 'BR'
    || (out.lastChild.nodeType === 3 && !out.lastChild.textContent.trim()))) out.lastChild.remove();
  return text(out) ? out : null;
}

function quoteRow(scope, document) {
  const imgEl = [...scope.querySelectorAll('.cmp-pull-quote-content__image img, .cmp-pull-quote__image img, img')]
    .find((i) => bestSrc(i) && !i.closest('[class*="icon"]'));
  const textScope = scope.querySelector('.cmp-pull-quote-content__wrapper') || scope.querySelector('.cmp-text') || scope;
  let paras = [...textScope.querySelectorAll('p, blockquote')].filter((p) => !p.parentElement.closest('p, blockquote'));
  const content = [];
  if (paras.length) {
    paras.forEach((p) => {
      const c = cleanParagraph(p, document);
      if (c) content.push(c);
    });
  } else {
    const t = text(textScope);
    if (t) {
      const p = document.createElement('p');
      p.textContent = t;
      content.push(p);
    }
  }
  // attribution outside the text paragraphs (e.g. a name/title element)
  const attribution = scope.querySelector('.cmp-pull-quote__author, .cmp-pull-quote-content__author, .cmp-pull-quote__name');
  if (attribution && !paras.some((p) => p.contains(attribution))) {
    const p = cleanParagraph(attribution, document);
    if (p) content.push(p);
  }
  if (!content.length && !imgEl) return null;
  const row = [];
  if (imgEl) {
    const img = document.createElement('img');
    img.src = bestSrc(imgEl);
    img.alt = imgEl.getAttribute('alt') || '';
    row.push([img]);
  }
  row.push(content);
  return row;
}

function infogramRow(element, document) {
  const iframe = element.querySelector('iframe[src*="infogram"], iframe[src]');
  let href = iframe ? iframe.getAttribute('src') : '';
  if (!href) {
    const embed = element.querySelector('.infogram-embed[data-id], [data-id]');
    if (embed) href = `https://e.infogram.com/${embed.getAttribute('data-id')}`;
  }
  if (!href) return null;
  try {
    const u = new URL(href, 'https://e.infogram.com/');
    u.searchParams.delete('parent_url');
    u.searchParams.delete('src');
    u.hash = '';
    href = u.href;
  } catch (e) { /* keep as is */ }
  const content = [];
  const title = text(element.querySelector('.cmp-infogram__header-title'));
  if (title) {
    const p = document.createElement('p');
    p.textContent = title;
    content.push(p);
  }
  const p = document.createElement('p');
  const a = document.createElement('a');
  a.href = href;
  a.textContent = href;
  p.append(a);
  content.push(p);
  return [content];
}

export default function parse(element, { document, params }) {
  const rows = [];
  const swiper = element.matches('.swiper, .cmp-carousel-scrollbar') ? element
    : element.querySelector('.cmp-carousel-scrollbar, .swiper');
  const slides = swiper
    ? [...swiper.querySelectorAll('.swiper-slide')].filter((s) => !s.classList.contains('swiper-slide-duplicate'))
    : [];

  if (slides.length) {
    slides.forEach((s) => {
      const r = quoteRow(s, document);
      if (r) rows.push(r);
    });
  } else if (element.querySelector('.cmp-pull-quote') || element.matches('.cmp-pull-quote, .pull-quote')) {
    const quotes = element.matches('.cmp-pull-quote, .pull-quote') ? [element] : [...element.querySelectorAll('.cmp-pull-quote')];
    quotes.forEach((q) => {
      const r = quoteRow(q, document);
      if (r) rows.push(r);
    });
  } else if (element.matches('.infogram, .cmp-infogram') || element.querySelector('.cmp-infogram, .infogram-embed')) {
    const r = infogramRow(element, document);
    if (r) rows.push(r);
  }

  if (!rows.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-quote', cells: rows });
  element.replaceWith(block);
}
