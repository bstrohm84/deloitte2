/* eslint-disable */
/* global WebImporter */

/**
 * cards-recognition parser.
 *
 * Block contract (blocks/cards-recognition/cards-recognition.js): one row per
 * card; a cell holding only a picture is the card media, the other cell is the
 * card body (heading, text, optional link(s), optional trailing list).
 *
 * Source forms (catalog instances vary a lot):
 *   - list-image-v2 lists (.cmp-list-image-v2__body items)
 *   - statistics cards (.cmp-statistics__content--number-container items);
 *     analyst-logo tiles with a linked caption and no figure -> `boxed`
 *   - expanding-image stat items (.cmp-expanding-img__content-item)
 *   - swiper carousels (.swiper-slide items: download promos, single profile)
 *   - single-card containers (pull quote, image + text container, profile)
 *     -> one card, `alt`
 *   - Deloitte Insights promo containers (div.promo > a > div.cmp-di-promo:
 *     image, title, italic dek, content type) -> `promo`
 * Content outside the cards (a section title/intro) is kept as default
 * content before the block.
 */

const ITEM_SELECTORS = [
  '.cmp-list-image-v2__body',
  '.cmp-statistics__content--number-container',
  '.cmp-expanding-img__content-item',
  '.swiper-slide',
  // Deloitte Insights promo containers (insights-hub): one card per promo.
  'div.promo:has(div.cmp-di-promo)',
];

const DI_PROMO_ITEM = 'div.promo:has(div.cmp-di-promo)';

const BLOCK_TAGS = new Set(['DIV', 'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'UL', 'OL', 'BLOCKQUOTE', 'TABLE', 'SECTION', 'ARTICLE', 'FIGURE', 'PICTURE', 'IMG', 'NAV', 'FORM']);
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'BUTTON', 'svg', 'SVG', 'TEMPLATE', 'IFRAME', 'INPUT', 'SELECT', 'LINK', 'META']);
const KEEP_TAGS = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'UL', 'OL', 'BLOCKQUOTE', 'TABLE']);

function text(el) {
  return (el.textContent || '').replace(/\s+/g, ' ').trim();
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

// Fresh <img> with the resolved source and alt (no wrappers, no DM conversion).
function makeImage(img, document) {
  const url = bestSrc(img);
  if (!url) return null;
  const out = document.createElement('img');
  out.src = url;
  out.alt = img.getAttribute('alt') || '';
  return out;
}

// Strip images, icons and empty anchors from a cloned content node.
function clean(node) {
  node.querySelectorAll('img, picture, svg, i[class*="icon"], script, style, button').forEach((n) => n.remove());
  node.querySelectorAll('a').forEach((a) => { if (!text(a)) a.remove(); });
  [node, ...node.querySelectorAll('*')].forEach((n) => {
    [...n.attributes].forEach((attr) => {
      if (!['href', 'target', 'title', 'colspan', 'rowspan'].includes(attr.name)) n.removeAttribute(attr.name);
    });
  });
  return node;
}

// Collect authorable content (headings, paragraphs, lists, quotes, links)
// from `root` in document order, skipping images and any subtree in `skip`.
function collect(root, document, skip = []) {
  const out = [];
  const walk = (el) => {
    if (skip.some((s) => s === el)) return;
    if (SKIP_TAGS.has(el.tagName)) return;
    if (el.tagName === 'IMG' || el.tagName === 'PICTURE') return;
    if (KEEP_TAGS.has(el.tagName)) {
      if (!text(el)) return;
      if (skip.some((s) => el.contains(s))) {
        [...el.children].forEach(walk);
        return;
      }
      out.push(clean(el.cloneNode(true)));
      return;
    }
    // DI meta line (content type, bullet divider, read time as sibling inline
    // boxes): one paragraph "Article • 4-min read", not one per child.
    if (el.matches && el.matches('.cmp-di-promo__content__details, .cmp-di-article-info__content')) {
      const t = text(el);
      if (t) {
        const p = document.createElement('p');
        p.textContent = t;
        out.push(p);
      }
      return;
    }
    // AEM title component rendered without a heading element (stat figure).
    if (el.classList && el.classList.contains('cmp-title') && !el.querySelector('h1, h2, h3, h4, h5, h6') && text(el)) {
      const h = document.createElement('h3');
      h.textContent = text(el);
      out.push(h);
      return;
    }
    const hasBlockChild = [...el.children].some((c) => BLOCK_TAGS.has(c.tagName));
    if (!hasBlockChild) {
      if (!text(el)) return;
      if (el.tagName === 'A') {
        const href = realHref(el);
        const p = document.createElement('p');
        if (href) {
          const a = document.createElement('a');
          a.href = href;
          a.textContent = text(el);
          p.append(a);
        } else {
          p.textContent = text(el);
        }
        out.push(p);
        return;
      }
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

// A DI promo whose column also holds a link list: the column is the card.
function diPromoColumns(items) {
  return items.map((item) => {
    const col = item.parentElement;
    if (col && col.querySelectorAll(DI_PROMO_ITEM).length === 1 && col.querySelector(':scope > .cmp-di-link-list')) return col;
    return item;
  });
}

function findItems(element) {
  for (let i = 0; i < ITEM_SELECTORS.length; i += 1) {
    const sel = ITEM_SELECTORS[i];
    const all = [...element.querySelectorAll(sel)];
    if (element.matches(sel)) all.unshift(element);
    let items = all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
    // A wrapper can carry the item class too: then the innermost items are the cards.
    if (items.length === 1) {
      const leaves = all.filter((el) => !all.some((o) => o !== el && el.contains(o)));
      if (leaves.length > 1) items = leaves;
    }
    if (items.length && sel === DI_PROMO_ITEM) items = diPromoColumns(items);
    if (items.length) return { items, kind: sel };
  }
  return { items: [element], kind: 'single' };
}

function cardRow(item, document, kind) {
  const srcImg = [...item.querySelectorAll('img')].find((img) => bestSrc(img));
  const img = srcImg ? makeImage(srcImg, document) : null;
  // DI promo images are Dynamic Media smart crops picked by the rendered width (a portrait
  // 768-x-880 crop on 2-up rows); use the square 660-x-660 crop the desktop page shows.
  if (img && kind === DI_PROMO_ITEM && /media\.deloitte\.com\/is\/image\/[^?]+:\d+-x-\d+/.test(img.src)) {
    img.src = img.src.replace(/:(\d+)-x-(\d+)/, ':660-x-660').replace(/&(wid|hei)=\d+/g, '');
  }
  // A DI promo is one anchor around the whole card: collect from the card
  // content inside it (the card link is rebuilt on the title below).
  const contentRoot = kind === DI_PROMO_ITEM ? (item.querySelector('div.cmp-di-promo__content') || item) : item;
  const body = collect(contentRoot, document);

  // Rebuild a lost card link on the title: if the body has no link but the
  // card (e.g. its image) links somewhere, link the first heading.
  if (!body.some((n) => n.querySelector && n.querySelector('a[href]')) && !body.some((n) => n.tagName === 'A')) {
    const href = [...item.querySelectorAll('a')].map(realHref).find(Boolean);
    const heading = body.find((n) => /^H[1-6]$/.test(n.tagName));
    if (href && heading) {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = text(heading);
      heading.replaceChildren(a);
    }
  }

  // DI promo column with a link list beside the promo (Insights home Spotlight):
  // the list of article links is the card's trailing list.
  if (kind === DI_PROMO_ITEM && item !== contentRoot) {
    item.querySelectorAll('.cmp-di-link-list ul, .cmp-di-link-list ol').forEach((list) => {
      if (list.parentElement && list.parentElement.closest('.cmp-di-link-list ul, .cmp-di-link-list ol')) return;
      if (text(list)) body.push(clean(list.cloneNode(true)));
    });
  }

  if (!body.length && !img) return null;
  return [img ? [img] : [], body];
}

// Deloitte Insights custom HTML fragments ("Get connected" on the Top 10 page:
// section#connected, div.col-lg-4 columns of h3.email-heading,
// p.email-subheading and a.email-link-para links). One body-only card per
// column: [h3, description, link paragraph(s)].
function parseEmailColumns(element, document) {
  const cols = [...element.querySelectorAll('.row > div[class*="col-"]')].filter((c) => c.querySelector('.email-heading'));
  if (!cols.length) return false;
  const cells = cols.map((col) => {
    const body = [];
    const h = document.createElement('h3');
    h.textContent = text(col.querySelector('.email-heading'));
    body.push(h);
    col.querySelectorAll('.email-subheading').forEach((p) => {
      if (!text(p)) return;
      const c = document.createElement('p');
      c.textContent = text(p);
      body.push(c);
    });
    col.querySelectorAll('a[href]').forEach((a) => {
      if (!text(a)) return;
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = text(a);
      p.append(link);
      body.push(p);
    });
    return [body];
  });
  // Top 10 "Get connected" columns: own option for the DI 3-column look.
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'cards-recognition (connected)', cells }));
  return true;
}

export default function parse(element, { document, params }) {
  if (element.querySelector('.email-heading') && !element.querySelector('.cmp-list-image-v2, .cmp-statistics, div.promo')
    && parseEmailColumns(element, document)) return;
  const { items, kind } = findItems(element);

  let cells = items.map((item) => cardRow(item, document, kind)).filter(Boolean);
  if (!cells.length) return;
  // No card has media: one body cell per row instead of an empty media column.
  if (cells.every(([media]) => !media.length)) cells = cells.map(([, body]) => [body]);

  // Variant detection.
  let variant = null;
  const singleCard = kind === 'single'
    || (kind === '.swiper-slide' && items.length === 1 && element.querySelector('.cmp-profile-promo'));
  if (kind === DI_PROMO_ITEM) {
    variant = 'promo';
    // Insights home "Spotlight": promo columns lifted to hold a link list.
    if (items.some((item) => !item.matches(DI_PROMO_ITEM))) variant = 'promo, spotlight';
    // Insights article "Related content": horizontal featured-detailed promos
    // (image left 180x135, 2 columns).
    else if (element.querySelector('.cmp-di-promo--featured-detailed-opt3')) variant = 'related';
  } else if (singleCard) {
    variant = 'alt';
  } else if (kind === '.cmp-statistics__content--number-container') {
    const logoTiles = items.every((item) => {
      const fig = item.querySelector('.cmp-title');
      return item.querySelector('img') && (!fig || !text(fig)) && item.querySelector('a[href]');
    });
    if (logoTiles) variant = 'boxed';
  }

  // Content outside the cards (section title / intro) stays as default content.
  const preamble = kind === 'single' ? [] : collect(element, document, items);

  const name = variant ? `cards-recognition (${variant})` : 'cards-recognition';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  if (preamble.length) {
    const frag = document.createElement('div');
    preamble.forEach((n) => frag.append(n));
    element.before(...frag.childNodes);
  }
  element.replaceWith(block);
}
