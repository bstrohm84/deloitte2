/* eslint-disable */
/* global WebImporter */

/**
 * ev-body parser (shared site block, webcast-detail usage).
 *
 * Source: the event pages' 700px body column (div.responsivegrid.content-width-700--with-padding):
 * an intro text component (eyebrow + lede), the social share bar, then a container with the
 * event copy (host / presenters, CPE line, key takeaways). The ev-body decorator reads:
 *   - two or more rows: the first is the intro, the rest the copy (it renders the share bar
 *     itself, between intro and copy, as on the live page; the source share bar is not copied)
 *   - variant `aside` (copy beside a CTA card): with three or more rows the last row is the
 *     card. Used when the copy container has two columns (text | card).
 * Text is copied in order: headings, paragraphs (keeping bold, links and line breaks), lists,
 * button links (as bold link paragraphs) and images.
 */

const SKIP = 'script, style, noscript, template, button, .sr-only, .visually-hidden, [hidden], [data-excat-drop], .cmp-share-bar, .socialshare';
const INLINE_KEEP = ['A', 'B', 'STRONG', 'EM', 'I', 'U', 'SUP', 'SUB', 'BR'];

function text(el) {
  return (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function isRealHref(href) {
  return href && !/^(#|javascript:)/i.test(href.trim());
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

// Inline copy: keeps bold/italic/links/line breaks, unwraps everything else.
function inline(document, src) {
  const frag = document.createDocumentFragment();
  [...src.childNodes].forEach((n) => {
    if (n.nodeType === 3) frag.append(document.createTextNode(n.textContent.replace(/\s+/g, ' ')));
    else if (n.nodeType === 1) {
      if (n.matches(SKIP) || n.matches('i[class*="icon"]')) return;
      if (n.tagName === 'A') {
        const href = n.getAttribute('href');
        if (!text(n)) return;
        if (!isRealHref(href)) {
          frag.append(inline(document, n));
          return;
        }
        const a = document.createElement('a');
        a.href = href;
        a.append(inline(document, n));
        frag.append(a);
      } else if (INLINE_KEEP.includes(n.tagName)) {
        const c = document.createElement(n.tagName.toLowerCase());
        c.append(inline(document, n));
        frag.append(c);
      } else frag.append(inline(document, n));
    }
  });
  return frag;
}

function list(document, src) {
  const out = document.createElement(src.tagName.toLowerCase());
  src.querySelectorAll(':scope > li').forEach((li) => {
    const item = document.createElement('li');
    [...li.childNodes].forEach((c) => {
      if (c.nodeType === 1 && /^(UL|OL)$/.test(c.tagName)) item.append(list(document, c));
      else if (c.nodeType === 1 && c.tagName === 'P') item.append(inline(document, c));
      else if (c.nodeType === 1) {
        const wrap = document.createElement('span');
        wrap.append(c.cloneNode(true));
        item.append(inline(document, wrap));
      } else if (c.nodeType === 3) item.append(document.createTextNode(c.textContent.replace(/\s+/g, ' ')));
    });
    if (text(item)) out.append(item);
  });
  return out;
}

// Flow content of a source subtree, in document order.
function flow(document, root, out = []) {
  [...root.children].forEach((el) => {
    if (el.matches(SKIP)) return;
    if (/^H[1-6]$/.test(el.tagName)) {
      if (!text(el)) return;
      const level = el.tagName === 'H1' ? 'h2' : el.tagName.toLowerCase();
      const h = document.createElement(level);
      h.textContent = text(el);
      out.push(h);
    } else if (el.tagName === 'P') {
      const p = document.createElement('p');
      p.append(inline(document, el));
      p.querySelectorAll('img').forEach((i) => i.remove());
      if (text(p)) out.push(p);
      el.querySelectorAll('img').forEach((img) => {
        const src = bestSrc(img);
        if (!src || src.startsWith('data:')) return;
        const pi = document.createElement('p');
        const i = document.createElement('img');
        i.src = src;
        i.alt = img.getAttribute('alt') || '';
        pi.append(i);
        out.push(pi);
      });
    } else if (el.tagName === 'UL' || el.tagName === 'OL') {
      const l = list(document, el);
      if (l.children.length) out.push(l);
    } else if (el.tagName === 'TABLE') {
      out.push(el.cloneNode(true));
    } else if (el.tagName === 'IMG') {
      const src = bestSrc(el);
      if (!src || src.startsWith('data:')) return;
      const p = document.createElement('p');
      const i = document.createElement('img');
      i.src = src;
      i.alt = el.getAttribute('alt') || '';
      p.append(i);
      out.push(p);
    } else if (el.matches('.cmp-btn, .button') && el.querySelector('a[href]')) {
      el.querySelectorAll('a[href]').forEach((a) => {
        const href = a.getAttribute('href');
        if (!text(a) || !isRealHref(href)) return;
        const p = document.createElement('p');
        const st = document.createElement('strong');
        const link = document.createElement('a');
        link.href = href;
        link.textContent = text(a);
        st.append(link);
        p.append(st);
        out.push(p);
      });
    } else if (el.matches('.cmp-text__item') && !el.querySelector('p, ul, ol, h1, h2, h3, h4, h5, h6, div') && text(el)) {
      const p = document.createElement('p');
      p.append(inline(document, el));
      out.push(p);
    } else flow(document, el, out);
  });
  return out;
}

// The copy container's columns (cmp-container__row children with content).
function columnsOf(container) {
  const row = container.querySelector('.cmp-container__row');
  if (!row) return [];
  return [...row.children].filter((c) => text(c) || c.querySelector('img'));
}

export default function parse(element, { document }) {
  const grid = element.querySelector(':scope > .aem-Grid') || element;
  const rows = [];
  let aside = false;
  let introDone = false;
  [...grid.children].forEach((part) => {
    if (part.matches(SKIP) || part.matches('.socialshare, .cmp-share-bar')) return;
    if (!text(part) && !part.querySelector('img')) return;
    const cols = part.matches('.container') ? columnsOf(part) : [];
    if (cols.length >= 2) {
      // copy beside a CTA card: card = last column
      const card = flow(document, cols[cols.length - 1]);
      const copy = cols.slice(0, -1).flatMap((c) => flow(document, c));
      if (!introDone) rows.push([[]]);
      if (copy.length) rows.push([copy]);
      if (card.length) rows.push([card]);
      aside = true;
      introDone = true;
      return;
    }
    const content = flow(document, part);
    if (!content.length) return;
    rows.push([content]);
    introDone = true;
  });
  const cells = rows.filter((r) => r[0].length);
  // a lone row is copy only; two or more: the first is the intro
  const name = aside && cells.length >= 3 ? 'ev-body (aside)' : 'ev-body';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: cells.length ? cells : [['']] });
  element.replaceWith(block);
}
