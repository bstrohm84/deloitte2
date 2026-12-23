/* eslint-disable */
/* global WebImporter */

/**
 * carousel-stories parser.
 *
 * Block contract (blocks/carousel-stories/carousel-stories.js): one row per
 * slide, cells = [text cell (heading, description, CTA link), image cell].
 * The decorator detects the image-only cell, so order is free.
 *
 * Source forms:
 *   - dual-animation slider v2 (.cmp-dual-slider-v2): each li.swiper-slide
 *     holds a __left-wrapper (CTA text) and a __right-wrapper (image or video)
 *   - dual-animation slider v1 (.cmp-dual-slider): separate left (text) and
 *     right (image) swipers; slides are paired by index
 *   - interactive-container carousel (.cmp-interactive-container--carousel):
 *     .swiper-slide CTA components with text + image          -> `green`
 *
 * Variants: v1 sliders -> `framed-image` (the catalog's majority group for the
 * v1 markup; its dark / framed-image-light / alt-4 groups share identical
 * markup and cannot be told apart), interactive carousel -> `green`, v2 ->
 * default.
 */

const HEADINGS = 'h1, h2, h3, h4, h5, h6';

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
  if (src && !src.startsWith('data:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (candidates.length) {
    candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
    return candidates[0][0];
  }
  return img.getAttribute('data-src') || '';
}

// Visible label of a link/button: drops screen-reader duplicates and icons.
function label(el) {
  const c = el.cloneNode(true);
  c.querySelectorAll('i, svg, script, style').forEach((n) => n.remove());
  const sr = c.querySelectorAll('.sr-only, .visually-hidden');
  if (sr.length) {
    const withoutSr = c.cloneNode(true);
    withoutSr.querySelectorAll('.sr-only, .visually-hidden').forEach((n) => n.remove());
    if (text(withoutSr)) return text(withoutSr);
  }
  return text(c);
}

function inline(src, target, document) {
  src.childNodes.forEach((n) => {
    if (n.nodeType === 3) {
      target.append(n.textContent);
    } else if (n.nodeType === 1) {
      const tag = n.tagName;
      if (['SCRIPT', 'STYLE', 'IMG', 'PICTURE', 'SVG', 'BUTTON', 'I'].includes(tag)) return;
      if (tag === 'BR') {
        target.append(document.createElement('br'));
      } else if (tag === 'A') {
        const href = realHref(n);
        const t = label(n);
        if (!t) return;
        if (href) {
          const a = document.createElement('a');
          a.href = href;
          a.textContent = t;
          target.append(a);
        } else {
          target.append(t);
        }
      } else if (['STRONG', 'B', 'EM', 'U', 'SUP', 'SUB'].includes(tag)) {
        const e = document.createElement(tag === 'B' ? 'strong' : tag.toLowerCase());
        inline(n, e, document);
        if (text(e)) target.append(e);
      } else {
        inline(n, target, document);
      }
    }
  });
  while (target.lastChild && (target.lastChild.nodeName === 'BR'
    || (target.lastChild.nodeType === 3 && !target.lastChild.textContent.trim()))) target.lastChild.remove();
  while (target.firstChild && target.firstChild.nodeType === 3 && !target.firstChild.textContent.trim()) target.firstChild.remove();
  if (target.firstChild && target.firstChild.nodeType === 3) target.firstChild.textContent = target.firstChild.textContent.replace(/^\s+/, '');
  if (target.lastChild && target.lastChild.nodeType === 3) target.lastChild.textContent = target.lastChild.textContent.replace(/\s+$/, '');
}

// Text cell: heading(s), paragraphs, lists, CTA links in document order.
function textCell(scope, document) {
  const out = [];
  const seen = new Set();
  const walk = (el) => {
    if (seen.has(el)) return;
    if (el.matches('script, style, noscript, .sr-only, [class*="cookie-fallback"], [class*="youtube-fallback"]')) return;
    if (el.matches(HEADINGS)) {
      const level = Math.max(2, Number(el.tagName[1]));
      const h = document.createElement(`h${level}`);
      inline(el, h, document);
      if (text(h)) out.push(h);
      return;
    }
    if (el.matches('.cmp-title') && !el.querySelector(HEADINGS)) {
      const h = document.createElement('h3');
      h.textContent = text(el);
      if (text(h)) out.push(h);
      return;
    }
    if (el.matches('p')) {
      const p = document.createElement('p');
      inline(el, p, document);
      if (text(p)) out.push(p);
      return;
    }
    if (el.matches('ul, ol')) {
      const list = document.createElement(el.tagName.toLowerCase());
      el.querySelectorAll(':scope > li').forEach((li) => {
        const item = document.createElement('li');
        inline(li, item, document);
        if (text(item)) list.append(item);
      });
      if (list.children.length) out.push(list);
      return;
    }
    if (el.matches('.button-container, .cmp-btn')) {
      const links = [...el.querySelectorAll('a')];
      if (links.length) {
        links.forEach((a) => {
          const t = label(a);
          const href = realHref(a);
          if (!t) return;
          const p = document.createElement('p');
          if (href) {
            const link = document.createElement('a');
            link.href = href;
            link.textContent = t;
            p.append(link);
          } else {
            p.textContent = t;
          }
          out.push(p);
        });
      } else if (label(el)) {
        // Button whose anchor was dropped (no href in the source): keep its label.
        const p = document.createElement('p');
        p.textContent = label(el);
        out.push(p);
      }
      return;
    }
    if (el.tagName === 'A') {
      const t = label(el);
      const href = realHref(el);
      if (t && href) {
        const p = document.createElement('p');
        const link = document.createElement('a');
        link.href = href;
        link.textContent = t;
        p.append(link);
        out.push(p);
      }
      return;
    }
    const hasElementChildren = el.children.length > 0;
    if (!hasElementChildren) {
      const t = text(el);
      if (t && !el.matches('img, picture')) {
        const p = document.createElement('p');
        p.textContent = t;
        out.push(p);
      }
      return;
    }
    [...el.children].forEach(walk);
  };
  if (scope) [...scope.children].forEach(walk);
  return out;
}

function imageFrom(scope, document) {
  if (!scope) return null;
  const img = [...scope.querySelectorAll('img')].find((i) => {
    const s = bestSrc(i);
    return s && !/fallback_video\.svg/i.test(s)
      && !i.closest('[class*="cookie-fallback"], [class*="youtube-fallback"], [class*="icon"]');
  });
  if (!img) return null;
  const out = document.createElement('img');
  out.src = bestSrc(img);
  out.alt = img.getAttribute('alt') || '';
  return out;
}

function slidesOf(swiperScope) {
  if (!swiperScope) return [];
  return [...swiperScope.querySelectorAll('.swiper-slide')]
    .filter((s) => !s.classList.contains('swiper-slide-duplicate'));
}

function row(textScope, imageScope, document) {
  const content = textCell(textScope, document);
  const img = imageFrom(imageScope, document);
  if (!content.length && !img) return null;
  return [content, img ? [img] : ''];
}

export default function parse(element, { document, params }) {
  const rows = [];
  let variant = null;

  const v2 = element.matches('.cmp-dual-slider-v2__container') ? element
    : element.querySelector('.cmp-dual-slider-v2__container') || (element.matches('.cmp-dual-slider-v2') ? element : null);
  const v1 = !v2 && (element.matches('.cmp-dual-slider__container') ? element
    : element.querySelector('.cmp-dual-slider__container'));

  if (v2) {
    slidesOf(v2).forEach((slide) => {
      const r = row(slide.querySelector('[class*="__left-wrapper"]') || slide,
        slide.querySelector('[class*="__right-wrapper"]') || slide, document);
      if (r) rows.push(r);
    });
  } else if (v1) {
    variant = 'framed-image';
    const left = slidesOf(v1.querySelector('.cmp-dual-slider__left-wrapper'));
    const right = slidesOf(v1.querySelector('.cmp-dual-slider__right-wrapper'));
    const n = Math.max(left.length, right.length);
    for (let i = 0; i < n; i += 1) {
      const r = row(left[i], right[i], document);
      if (r) rows.push(r);
    }
  } else {
    if (element.closest('.cmp-interactive-container--carousel') || element.querySelector('.cmp-interactive-container--carousel')
      || element.matches('.cmp-interactive-container__content')) variant = 'green';
    const slides = slidesOf(element);
    const items = slides.length ? slides : [element];
    items.forEach((slide) => {
      const textScope = slide.querySelector('.cmp-cta__text-wrapper, .cmp-cta__container-text, [class*="__left-wrapper"]') || slide;
      const imgScope = slide.querySelector('.cmp-cta__img-container, [class*="__right-wrapper"]') || slide;
      // Keep CTA buttons that sit next to the text wrapper.
      const content = textCell(textScope, document);
      const wrapper = slide.querySelector('.cmp-cta__button-wrapper');
      if (wrapper && !textScope.contains(wrapper)) textCell(wrapper, document).forEach((n) => content.push(n));
      const img = imageFrom(imgScope, document);
      if (content.length || img) rows.push([content, img ? [img] : '']);
    });
  }

  if (!rows.length) return;
  const name = variant ? `carousel-stories (${variant})` : 'carousel-stories';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: rows });
  element.replaceWith(block);
}
