/* eslint-disable */
/* global WebImporter */

/**
 * ev-related parser (shared site block, webcast-detail usage).
 *
 * Source: the event pages' related-content band (div.responsivegrid.dcom-theme2-11).
 * Its card ships empty on the live event pages, so an empty block renders the same
 * grey band; a band with only a title ("Our thinking") becomes a heading-only row
 * (the decorator shows it as the band title, no card). Pictures and other text, when
 * present, are kept in one cell (the decorator classifies them by content).
 * Option no-card when the band's card container is hidden (and no title).
 */

function text(el) {
  return (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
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

export default function parse(element, { document }) {
  const cell = [];
  element.querySelectorAll('h1, h2, h3, h4, h5, h6, p, img, a[href]').forEach((n) => {
    if (n.closest('script, style, noscript, .sr-only, [hidden]')) return;
    if (/^H\d$/.test(n.tagName)) {
      if (!text(n)) return;
      const h = document.createElement(n.tagName.toLowerCase());
      h.textContent = text(n);
      cell.push(h);
    } else if (n.tagName === 'P') {
      if (n.closest('h1, h2, h3, h4, h5, h6') || !text(n)) return;
      const p = document.createElement('p');
      p.textContent = text(n);
      cell.push(p);
    } else if (n.tagName === 'IMG') {
      const src = bestSrc(n);
      if (!src || src.startsWith('data:')) return;
      const img = document.createElement('img');
      img.src = src;
      img.alt = n.getAttribute('alt') || '';
      cell.push(img);
    } else if (!n.closest('p, h1, h2, h3, h4, h5, h6') && text(n) && !/^(#|javascript:)/i.test(n.getAttribute('href'))) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.href = n.getAttribute('href');
      a.textContent = text(n);
      p.append(a);
      cell.push(p);
    }
  });
  // no-card: the band's card container is hidden on the live page (already
  // dropped with the hidden containers), so only the empty grey band shows.
  const card = [...element.querySelectorAll('div.container.rounded-corners-2')]
    .find((c) => !c.closest('.cmp-layout-container--hide, [data-excat-drop]'));
  const name = !cell.length && !card ? 'ev-related (no-card)' : 'ev-related';
  const block = WebImporter.Blocks.createBlock(document, { name, cells: [[cell.length ? cell : '']] });
  element.replaceWith(block);
}
