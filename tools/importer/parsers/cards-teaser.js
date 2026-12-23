/* eslint-disable */
/* global WebImporter */

/**
 * cards-teaser parser.
 *
 * Block contract (blocks/cards-teaser/cards-teaser.js): one row per card,
 * cells = [picture-only media cell (optional), body cell]. The body holds a
 * linked heading, description, and an optional meta paragraph that starts
 * with <strong>Label</strong> (e.g. "<strong>Perspective</strong> | 5 minute
 * read"). With `title-left` the first single-cell row is the intro column.
 *
 * Source forms (catalog instances vary):
 *   - promo containers (.cmp-promo-container__content-item items, cmp-promo cards)
 *   - swiper carousels (.swiper-slide items)              -> `slider`
 *   - mosaic tiles (.cmp-mosaic-grid__cell items)
 *   - blog-post cards (.cmp-blog-post__card-wrapper)       -> `filterable`
 *   - text-only link tiles (no images)                     -> `link-tile`
 *   - title column beside a carousel                       -> `title-left`
 *   - single-card fragments (mosaic image/panel, title, CTA buttons) -> one card
 * Card links: the whole promo is wrapped in one <a>; its href is rebuilt on the
 * card heading.
 */

const ITEM_SELECTORS = [
  '.cmp-promo-container__content-item',
  '.swiper-slide',
  '.cmp-mosaic-grid__cell',
  '.cmp-list-image-v2__body',
  '.promo, .cmp-promo',
];

const BLOCK_TAGS = new Set(['DIV', 'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'UL', 'OL', 'BLOCKQUOTE', 'TABLE', 'SECTION', 'ARTICLE', 'FIGURE', 'PICTURE', 'IMG', 'NAV', 'FORM', 'A']);
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'BUTTON', 'svg', 'SVG', 'TEMPLATE', 'IFRAME', 'INPUT', 'SELECT', 'LINK', 'META']);
const KEEP_TAGS = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'UL', 'OL', 'BLOCKQUOTE', 'TABLE']);
// Carousel / filter chrome that is not content.
const CHROME_SEL = '.cmp-slider__controls, .swiper-pagination, .swiper-scrollbar, .cmp-promo-container__filter, .cmp-advanced-filter-bar, .cmp-promo__image__format-tag, .cmp-mosaic-grid__title__arrow';

function text(el) {
  return (el && el.textContent || '').replace(/\s+/g, ' ').trim();
}

function realHref(a) {
  if (!a) return null;
  const href = (a.getAttribute('href') || '').trim();
  if (!href || href === '#' || /^javascript:/i.test(href)) return null;
  return href;
}

function bestSrc(img) {
  const src = img.getAttribute('src') || '';
  if (src && !src.startsWith('data:')) return src;
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  // Candidates are separated by a comma followed by whitespace (DM URLs contain bare commas).
  const candidates = set.split(/,\s+/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (candidates.length) {
    candidates.sort((a, b) => (parseFloat(b[1]) || 0) - (parseFloat(a[1]) || 0));
    return candidates[0][0];
  }
  return img.getAttribute('data-src') || '';
}

function makeImage(img, document) {
  const url = bestSrc(img);
  if (!url) return null;
  const out = document.createElement('img');
  out.src = url;
  out.alt = img.getAttribute('alt') || '';
  return out;
}

// Card image: first real image that is not a format-tag / icon.
// Each card row stays [image | text]; this only picks which source image fills
// the first (image) cell. Country home pages (with cmp-sticky-bar--homepage
// section bars) show, in the "latest thinking" promos (hide-promo-lc), a
// co-branding logo (Deloitte Insights) before the promo image: the promo image
// is the card image there.
function cardImage(item, document) {
  const imgs = [...item.querySelectorAll('img')];
  const promo = item.ownerDocument.querySelector('div.cmp-sticky-bar--homepage') && item.closest('.hide-promo-lc') && imgs.find((i) => i.closest('.cmp-promo__image') && !i.closest('.cmp-promo__image__format-tag, .cmp-co-branding') && bestSrc(i));
  if (promo) return makeImage(promo, document);
  const img = imgs.find((i) => !i.closest('.cmp-promo__image__format-tag, [class*="icon"]') && bestSrc(i));
  return img ? makeImage(img, document) : null;
}

function clean(node) {
  node.querySelectorAll('img, picture, svg, i, script, style, button').forEach((n) => n.remove());
  node.querySelectorAll('a').forEach((a) => { if (!text(a)) a.remove(); });
  [node, ...node.querySelectorAll('*')].forEach((n) => {
    [...n.attributes].forEach((attr) => {
      if (!['href', 'target', 'title', 'colspan', 'rowspan'].includes(attr.name)) n.removeAttribute(attr.name);
    });
  });
  return node;
}

function para(document, content) {
  const p = document.createElement('p');
  if (typeof content === 'string') p.textContent = content;
  else p.append(content);
  return p;
}

// Buttons often repeat their label (visible + screen-reader copy): "X X" -> "X".
function dedupe(label) {
  const words = label.split(' ');
  if (words.length % 2 === 0) {
    const half = words.length / 2;
    const a = words.slice(0, half).join(' ');
    if (a === words.slice(half).join(' ')) return a;
  }
  return label;
}

function link(document, href, label) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = dedupe(label);
  return a;
}

// Generic content collector (headings, paragraphs, lists, links) in document order.
function collect(root, document, skip = []) {
  const out = [];
  const walk = (el) => {
    if (skip.includes(el)) return;
    if (SKIP_TAGS.has(el.tagName) || el.tagName === 'IMG' || el.tagName === 'PICTURE') return;
    if (el.matches && el.matches(CHROME_SEL)) return;
    if (KEEP_TAGS.has(el.tagName) && !skip.some((s) => el.contains(s))) {
      if (text(el)) out.push(clean(el.cloneNode(true)));
      return;
    }
    if (el.classList && el.classList.contains('cmp-title') && !el.querySelector('h1, h2, h3, h4, h5, h6') && text(el)) {
      const h = document.createElement('h3');
      h.textContent = text(el);
      out.push(h);
      return;
    }
    if (el.tagName === 'A') {
      const label = text(el);
      const href = realHref(el);
      const hasBlocks = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName) && c.tagName !== 'A');
      if (!hasBlocks) {
        if (label) out.push(para(document, href ? link(document, href, label) : label));
        return;
      }
      [...el.children].forEach(walk);
      return;
    }
    const hasBlockChild = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName));
    if (!hasBlockChild) {
      if (!text(el)) return;
      const p = document.createElement('p');
      [...el.childNodes].forEach((n) => p.append(n.cloneNode(true)));
      clean(p);
      if (text(p)) out.push(p);
      return;
    }
    [...el.children].forEach(walk);
  };
  walk(root);
  return out;
}

// Body for an AEM promo card (cmp-promo / blog-post card).
function promoBody(item, document, href) {
  const body = [];
  const titleEl = item.querySelector('.cmp-promo__content__title');
  const title = text(titleEl);
  if (title) {
    const h = document.createElement(/^H[1-6]$/.test(titleEl.tagName) ? titleEl.tagName.toLowerCase() : 'h3');
    if (href) h.append(link(document, href, title));
    else h.textContent = title;
    body.push(h);
  }
  item.querySelectorAll('.cmp-promo__content__subtitle, .cmp-promo__content__desc').forEach((d) => {
    collect(d, document).forEach((n) => body.push(n));
  });
  const loc = [...item.querySelectorAll('.cmp-promo__content__location, .cmp-promo__content__date')]
    .map(text).filter(Boolean);
  if (loc.length) body.push(para(document, loc.join(' | ')));
  const type = text(item.querySelector('.cmp-promo__content__type'));
  const readTime = text(item.querySelector('.cmp-promo__content__read-time'));
  if (type || readTime) {
    const p = document.createElement('p');
    if (type) {
      const strong = document.createElement('strong');
      strong.textContent = type;
      p.append(strong);
    }
    if (readTime) p.append(`${type ? ' | ' : ''}${readTime}`);
    body.push(p);
  }
  // Link label rendered as the card CTA ("Find out more", "See all").
  const label = text(item.querySelector('.cmp-promo__content__link-label'));
  if (label && href) body.push(para(document, link(document, href, label)));
  // CTA links inside the promo that are not the card link itself.
  item.querySelectorAll('.cmp-promo__content a[href], .cmp-promo__cta a[href]').forEach((a) => {
    const h = realHref(a);
    if (h && h !== href && text(a)) body.push(para(document, link(document, h, text(a))));
  });
  return body;
}

// Body for a mosaic tile (toggle tiles have no link; their modal content is not in the page).
function mosaicBody(item, document, href) {
  const body = [];
  const heading = item.querySelector('.cmp-mosaic-grid__title h1, .cmp-mosaic-grid__title h2, .cmp-mosaic-grid__title h3, .cmp-mosaic-grid__title h4, .cmp-mosaic-grid__title h5, .cmp-mosaic-grid__title h6, .cmp-mosaic-grid__title .cmp-title');
  const title = text(heading);
  if (title) {
    const tag = heading && /^H[1-6]$/.test(heading.tagName) ? heading.tagName.toLowerCase() : 'h3';
    const h = document.createElement(tag);
    if (href) h.append(link(document, href, title));
    else h.textContent = title;
    body.push(h);
  }
  const textScope = item.querySelector('.cmp-mosaic-grid__text');
  if (textScope) collect(textScope, document).forEach((n) => body.push(n));
  const cta = text(item.querySelector('.cmp-mosaic-grid__link'));
  if (cta && href) body.push(para(document, link(document, href, cta)));
  return body;
}

function cardRow(item, document) {
  // The card's own link: the wrapping anchor (promo / mosaic tile) or the item itself.
  const wrapper = item.tagName === 'A' ? item
    : item.querySelector('a.cmp-promo-tracking, :scope > a, .cmp-mosaic-grid__cell > a') || item.closest('a');
  let href = realHref(wrapper);

  let body;
  if (item.querySelector('.cmp-promo__content__title, .cmp-promo__content') || item.matches('.cmp-promo__content')) {
    body = promoBody(item, document, href);
  } else if (item.querySelector('.cmp-mosaic-grid__panel, .cmp-mosaic-grid__title')) {
    body = mosaicBody(item, document, href);
  } else {
    body = collect(item, document);
    // Rebuild a lost card link on the first heading.
    if (!href) href = [...item.querySelectorAll('a')].map(realHref).find(Boolean) || null;
    const hasLink = body.some((n) => n.querySelector('a[href]'));
    const heading = body.find((n) => /^H[1-6]$/.test(n.tagName));
    if (!hasLink && href && heading) heading.replaceChildren(link(document, href, text(heading)));
  }

  const img = cardImage(item, document);
  if (!body.length && !img) return null;
  return [img ? [img] : [], body];
}

function findItems(element) {
  for (let i = 0; i < ITEM_SELECTORS.length; i += 1) {
    const sel = ITEM_SELECTORS[i];
    const all = [...element.querySelectorAll(sel)];
    if (element.matches(sel)) all.unshift(element);
    let items = all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
    // A wrapper can carry the item class too (live promo containers with several rows):
    // then the innermost items are the cards.
    if (items.length === 1) {
      const leaves = all.filter((el) => !all.some((o) => o !== el && el.contains(o)));
      if (leaves.length > 1) items = leaves;
    }
    if (items.length) return { items, kind: sel };
  }
  return { items: [element], kind: 'single' };
}

// Title column beside the cards (container row with a text column and a cards column).
function findTitleColumn(element, items) {
  const row = element.querySelector('.cmp-container__row');
  if (!row) return null;
  const cols = [...row.children].filter((c) => c.matches('.aem-GridColumn, .valign-top'));
  if (cols.length < 2) return null;
  const withItems = cols.filter((c) => items.some((it) => c.contains(it)));
  if (withItems.length !== 1) return null;
  const titleCol = cols.find((c) => !withItems.includes(c) && text(c));
  return titleCol || null;
}

// The catalog sometimes claims parts of a mosaic tile (its image, its text
// panel) as separate instances. Rebuild whole tiles instead: the first claimed
// part takes every claimed tile of the same mosaic and emits one block.
function parseMosaicParts(element, document) {
  const cell = element.closest('.cmp-mosaic-grid__cell');
  if (!cell || element === cell || element.querySelector('.cmp-mosaic-grid__cell')) return false;
  let cellsUsed = [cell];
  const tiles = cell.closest('.cmp-mosaic-grid__tiles');
  if (tiles && element.hasAttribute('data-excat-block')) {
    cellsUsed = [...tiles.querySelectorAll('.cmp-mosaic-grid__cell')]
      .filter((c) => c === cell || c.matches('[data-excat-block]') || c.querySelector('[data-excat-block]'));
  }
  const rows = cellsUsed.map((c) => cardRow(c, document)).filter(Boolean);
  if (!rows.length) return false;
  const anyImage = rows.some(([media]) => media.length);
  const cells = anyImage ? rows : rows.map(([, body]) => [body]);
  const dark = cellsUsed.some((c) => c.matches('.cmp-mosaic-grid__cell--image-tile'));
  const block = WebImporter.Blocks.createBlock(document, { name: dark ? 'cards-teaser (dark)' : 'cards-teaser', cells });
  cellsUsed[0].before(block);
  cellsUsed.forEach((c) => c.remove());
  return true;
}

// Deloitte Insights "Top 10" ranked grid (section#top-articles: .article-box
// cards with data-key rank, image, rank + title in .article-hover, "Read by"
// line). Link and summary come from data-excat-href / data-excat-desc, set by
// deloitte-top10.js from the page's CSV. Emits `cards-teaser (mosaic-2)` in
// rank order (the option spans the 1st and 10th tile 2x2, as on the source);
// the list heading row stays as default content before the block.
function parseTop10(element, document) {
  const boxes = [...element.querySelectorAll('.article-box[data-key]')]
    .filter((b) => b.querySelector('.article-hover'))
    .sort((a, b) => Number(a.getAttribute('data-key')) - Number(b.getAttribute('data-key')));
  if (!boxes.length) return false;
  const cells = boxes.map((box) => {
    const ps = [...box.querySelectorAll('.article-hover p')];
    const rank = text(ps[0]);
    const title = text(ps[ps.length - 1]);
    const img = box.querySelector('.article-img img');
    const media = [];
    if (img && img.getAttribute('src') && !img.getAttribute('src').startsWith('data:')) {
      const i = document.createElement('img');
      i.setAttribute('src', img.getAttribute('src'));
      i.setAttribute('alt', title);
      media.push(i);
    }
    const body = [];
    const h = document.createElement('h3');
    const href = box.getAttribute('data-excat-href');
    if (href) {
      const a = document.createElement('a');
      a.setAttribute('href', href);
      a.textContent = title;
      h.append(a);
    } else {
      h.textContent = title;
    }
    body.push(h);
    const desc = box.getAttribute('data-excat-desc');
    if (desc) {
      const p = document.createElement('p');
      p.textContent = desc;
      body.push(p);
    }
    const like = text(box.querySelector('.likeText'));
    if (rank || like) {
      const meta = document.createElement('p');
      if (rank) {
        const strong = document.createElement('strong');
        strong.textContent = rank;
        meta.append(strong);
      }
      if (like) meta.append(document.createTextNode(`${rank ? ' | ' : ''}${like}`));
      body.push(meta);
    }
    return media.length ? [media, body] : ['', body];
  });
  const before = [];
  const heading = element.querySelector('.article-head-left h2, .article-head-left h1');
  if (text(heading)) {
    const h2 = document.createElement('h2');
    h2.textContent = text(heading);
    before.push(h2);
  }
  const sub = element.querySelector('.article-head-right h4');
  if (text(sub)) {
    const p = document.createElement('p');
    p.textContent = text(sub);
    before.push(p);
  }
  element.before(...before);
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'cards-teaser (mosaic-2)', cells }));
  return true;
}

export default function parse(element, { document, params }) {
  if (element.querySelector('.article-box[data-key] .article-hover') && parseTop10(element, document)) return;
  if (parseMosaicParts(element, document)) return;
  const { items, kind } = findItems(element);

  let cells = items.map((item) => cardRow(item, document)).filter(Boolean);
  if (!cells.length) return;

  const anyImage = cells.some(([media]) => media.length);
  if (!anyImage) cells = cells.map(([, body]) => [body]);

  // Content outside the cards: title column (title-left) or default content.
  const titleCol = kind === 'single' ? null : findTitleColumn(element, items);
  const outside = kind === 'single' ? [] : collect(element, document, items);

  // Variant detection (structural options only; colour-only options are not
  // detectable from the markup and stay on the default).
  let variant = null;
  if (element.matches('.cmp-blog-post__card-wrapper, .cmp-blog-post') || element.querySelector('.cmp-blog-post__card-wrapper')) {
    variant = 'filterable';
  } else if (titleCol) {
    variant = 'title-left';
  } else if (kind === '.swiper-slide' && items.length > 1) {
    variant = 'slider';
  } else if (kind === 'single' && element.closest('.cmp-mosaic-grid__cell--image-tile')) {
    variant = 'dark';
  } else if (kind === 'single' && element.matches('.title-v2, .cmp-title') && !element.querySelector('img')) {
    variant = 'yellow';
  } else if (kind === 'single' && element.matches('.cmp-cta__button-container, .cmp-btn, .button')) {
    variant = 'cyan-light';
  } else if (!anyImage && cells.every((row) => row[row.length - 1].some((n) => n.querySelector && n.querySelector('a[href]')))) {
    variant = 'link-tile';
  }

  // Pill CTA buttons: one card per link.
  if (variant === 'cyan-light') {
    const links = [...element.querySelectorAll('a[href]')].filter((a) => realHref(a) && text(a));
    if (links.length > 1) cells = links.map((a) => [[para(document, link(document, realHref(a), text(a)))]]);
  }

  if (variant === 'title-left') {
    const intro = collect(titleCol, document);
    if (intro.length) {
      const width = cells[0].length;
      // Intro is a single-cell row; card rows keep their own width.
      cells.unshift([intro]);
      if (width > 1) { /* decorator reads first single-cell row as intro */ }
    }
  }

  const name = variant ? `cards-teaser (${variant})` : 'cards-teaser';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });

  if (variant !== 'title-left' && outside.length) {
    element.before(...outside);
  } else if (variant === 'title-left') {
    const rest = collect(element, document, [...items, titleCol]);
    if (rest.length) element.before(...rest);
  }
  element.replaceWith(block);
}
