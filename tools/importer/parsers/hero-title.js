/* eslint-disable */
/* global WebImporter */

/**
 * hero-title parser: Deloitte legal / policy title band
 * (div.responsivegrid.dcom-theme2-14: title-v2 h1, page-info "Last updated"
 * line, outlined rounded CTA button) -> `hero-title` block.
 *
 * Block contract (blocks/hero-title/hero-title.js): every non-empty cell is
 * merged into one content div, so the block is one row, one cell:
 *   h1 title, optional "Last updated" paragraph, optional CTA link paragraph.
 * The CTA wrapper (div.cmp-button__modal) is kept by deloitte-legal-page.js.
 * Option `light`: a title band other than the legal dark grey one.
 */

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function absoluteDam(href) {
  if (href && href.startsWith('/content/dam/')) return `https://www.deloitte.com${href}`;
  return href;
}

export default function parse(element, { document }) {
  const title = text(element.querySelector('.cmp-title__text, h1'));
  if (!title) return;
  const cell = [];
  const h1 = document.createElement('h1');
  h1.textContent = title;
  cell.push(h1);

  const updated = text(element.querySelector('.cmp-last-updated-title'));
  if (updated) {
    const p = document.createElement('p');
    p.textContent = updated;
    cell.push(p);
  }

  // CTA buttons: a linked button becomes a link paragraph; a button the source
  // renders without a link (e.g. "Global Impact Report home") stays as text.
  element.querySelectorAll('div.button').forEach((btn) => {
    const link = btn.querySelector('a[href]');
    const label = text(link || btn);
    if (!label) return;
    const p = document.createElement('p');
    if (link) {
      const a = document.createElement('a');
      a.setAttribute('href', absoluteDam(link.getAttribute('href')));
      a.textContent = label;
      p.append(a);
    } else {
      p.textContent = label;
    }
    cell.push(p);
  });

  // Legal pages use the dark grey band (dcom-theme2-14); any other title band
  // (e.g. the contact page's light grey dcom-theme2-11) gets the `light` option.
  const name = element.classList.contains('dcom-theme2-14') ? 'hero-title' : 'hero-title (light)';
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells: [[cell]] }));
}
