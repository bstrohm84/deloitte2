/* eslint-disable */
/* global WebImporter */

/**
 * insights-mosaic parser (Deloitte Insights home page featured mosaic).
 *
 * Block contract (blocks/insights-mosaic/insights-mosaic.js):
 *  - story rows (have a picture): picture | linked heading, dek, meta line
 *    (the block renders the first two wide, the next two as a pair, the rest
 *    as a scrolling strip, which is the source order)
 *  - rail panels (no picture), in order: one cell holding the panel label as
 *    a plain first paragraph, then its items (linked headings with dek/meta,
 *    or a list of links)
 *
 * Source: each story is an a.cmp-promo-tracking around div.cmp-di-promo
 * (image, title, dek, type • read time). Rail panels are promo container
 * wrappers with an h3.cmp-title__text label (Featured, Trending Insights) and
 * DI link lists (div.cmp-di-link-list__content). Rail item images are hidden
 * on the source and are not imported (a picture would turn the panel into a
 * story row).
 */

const PANEL_SELECTOR = 'div.cmp-di-promo-container-wrapper:has(.cmp-title__text), div.cmp-di-link-list__content';

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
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

function linked(document, tag, label, href) {
  const h = document.createElement(tag);
  if (href) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    h.append(a);
  } else {
    h.textContent = label;
  }
  return h;
}

function para(document, value) {
  const p = document.createElement('p');
  p.textContent = value;
  return p;
}

// "Article • 6-min read"
function metaLine(promo) {
  const details = promo.querySelector('.cmp-di-promo__content__details');
  if (!details) return '';
  const parts = [...details.children]
    .filter((c) => !c.classList.contains('cmp-di-promo-divider'))
    .map(text)
    .filter(Boolean);
  return parts.join(' • ');
}

function promoBody(document, anchor, headingTag) {
  const out = [];
  const content = anchor.querySelector('.cmp-di-promo__content') || anchor;
  const title = text(content.querySelector('.cmp-di-promo__content__title, h1, h2, h3, h4'));
  if (!title) return out;
  out.push(linked(document, headingTag, title, realHref(anchor)));
  const dek = text(content.querySelector('.cmp-di-promo__content__desc, p'));
  if (dek) out.push(para(document, dek));
  const meta = metaLine(content);
  if (meta) out.push(para(document, meta));
  return out;
}

function storyRow(document, anchor) {
  const body = promoBody(document, anchor, 'h3');
  if (!body.length) return null;
  const imgEl = [...anchor.querySelectorAll('img')].find((i) => bestSrc(i));
  const media = [];
  if (imgEl) {
    const img = document.createElement('img');
    img.src = bestSrc(imgEl);
    img.alt = imgEl.getAttribute('alt') || '';
    media.push(img);
  }
  return media.length ? [media, body] : [body];
}

function panelCell(document, panel) {
  const out = [];
  if (panel.matches('div.cmp-di-link-list__content')) {
    const label = text(panel.querySelector('.cmp-di-link-list__content__title, h2, h3, h4'));
    if (label) out.push(para(document, label));
    panel.querySelectorAll(':scope .cmp-di-link-list__content__desc').forEach((d) => {
      if (d.closest('li')) return;
      const t = text(d);
      if (t) out.push(para(document, t));
    });
    const list = panel.querySelector('ol, ul');
    if (list) {
      const l = document.createElement(list.tagName.toLowerCase());
      list.querySelectorAll(':scope > li').forEach((li) => {
        const item = document.createElement('li');
        const a = li.querySelector('a[href]');
        const label = text(li.querySelector('.cmp-di-link-list__content__list-item-label') || a || li);
        if (!label) return;
        if (realHref(a)) {
          const link = document.createElement('a');
          link.href = realHref(a);
          link.textContent = label;
          item.append(link);
        } else {
          // label-only items (no link) keep the bold title the linked items show
          const strong = document.createElement('strong');
          strong.textContent = label;
          item.append(strong);
        }
        const desc = text(li.querySelector('.cmp-di-link-list__content__desc'));
        if (desc) {
          item.append(document.createElement('br'));
          item.append(desc);
        }
        l.append(item);
      });
      if (l.children.length) out.push(l);
    }
    return out;
  }
  const label = text(panel.querySelector('.cmp-title__text'));
  if (label) out.push(para(document, label));
  panel.querySelectorAll('a.cmp-promo-tracking').forEach((a) => out.push(...promoBody(document, a, 'h4')));
  return out;
}

export default function parse(element, { document }) {
  const panels = [...element.querySelectorAll(PANEL_SELECTOR)]
    .filter((p, i, all) => !all.some((o) => o !== p && o.contains(p)));
  const inPanel = (el) => panels.some((p) => p.contains(el));

  const anchors = [...element.querySelectorAll('a.cmp-promo-tracking')]
    .filter((a) => !inPanel(a) && !a.closest('.slick-cloned'));
  const seen = new Set();
  const cells = [];
  anchors.forEach((a) => {
    const key = realHref(a) || text(a);
    if (seen.has(key)) return;
    seen.add(key);
    const row = storyRow(document, a);
    if (row) cells.push(row);
  });
  panels.forEach((p) => {
    const cell = panelCell(document, p);
    if (cell.length) cells.push([cell]);
  });

  if (!cells.length) return;
  const block = WebImporter.Blocks.createBlock(document, { name: 'insights-mosaic', cells });
  element.replaceWith(block);
}
