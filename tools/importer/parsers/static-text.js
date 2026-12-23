/* eslint-disable */
/* global WebImporter */

/**
 * static-text parser: Deloitte legal body text -> the site's existing
 * `static-text` block (shared code, used as is).
 *
 * Block contract (blocks/static-text/static-text.js): rich text in one or more
 * cells; every node is kept in order. Shape of the site's earlier authored
 * legal pages: one block per source component, one row, one cell.
 *   - div.subtitle-v2 (cmp-subtitle h3)  -> `static-text (legal, subtitle)`, <h3>
 *   - div.text-v2 (cmp-text rich text)   -> `static-text (legal)`, its children
 * An empty source component (e.g. a blank subtitle) is removed.
 */

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function absoluteDam(root) {
  root.querySelectorAll('a[href^="/content/dam/"]').forEach((a) => {
    a.setAttribute('href', `https://www.deloitte.com${a.getAttribute('href')}`);
  });
}

// In-page links: the Insights article transformer stores the target
// heading's slug (the id the heading gets on import) in data-excat-anchor.
function fixAnchors(root) {
  root.querySelectorAll('a[data-excat-anchor]').forEach((a) => {
    a.setAttribute('href', `#${a.getAttribute('data-excat-anchor')}`);
    a.removeAttribute('data-excat-anchor');
  });
}

// Deloitte Insights article text (not legal): one `static-text` block (one row,
// one cell of rich text) per article column / container.
//   - div.cmp-di-text components: their .cmp-text children in order; section
//     headings (h2) become h3 (the block's heading level).
//   - div.cmp-di-link-list (article rail): its title as h4, then a list of
//     its links.
function parseDiText(element, document) {
  const nodes = [];
  if (element.matches('.cmp-di-link-list') || (!element.querySelector('.cmp-di-text') && element.querySelector('.cmp-di-link-list'))) {
    element.querySelectorAll('.cmp-di-link-list__content').forEach((list) => {
      const t = text(list.querySelector('.cmp-di-link-list__content__title'));
      if (t) {
        const h4 = document.createElement('h4');
        h4.textContent = t;
        nodes.push(h4);
      }
      const ul = document.createElement('ul');
      list.querySelectorAll('li').forEach((li) => {
        const a = li.querySelector('a[href]');
        const label = text(li);
        if (!label) return;
        const item = document.createElement('li');
        if (a) {
          const link = document.createElement('a');
          link.setAttribute('href', a.getAttribute('href'));
          if (a.hasAttribute('data-excat-anchor')) link.setAttribute('data-excat-anchor', a.getAttribute('data-excat-anchor'));
          link.textContent = label;
          item.append(link);
        } else {
          item.textContent = label;
        }
        ul.append(item);
      });
      if (ul.children.length) nodes.push(ul);
    });
  } else {
    element.querySelectorAll('.cmp-di-text .cmp-text').forEach((body) => {
      [...body.children].forEach((n) => {
        if (!text(n) && !n.querySelector('img, picture, table')) return;
        if (n.tagName === 'H2') {
          const h3 = document.createElement('h3');
          h3.innerHTML = n.innerHTML;
          nodes.push(h3);
        } else {
          nodes.push(n);
        }
      });
    });
  }
  if (!nodes.length) { element.remove(); return; }
  const cell = document.createElement('div');
  nodes.forEach((n) => cell.append(n));
  cell.querySelectorAll('i[class^="icon-"], i[class*=" icon-"]').forEach((i) => i.remove());
  absoluteDam(cell);
  fixAnchors(cell);
  element.replaceWith(WebImporter.Blocks.createBlock(document, {
    name: 'static-text', cells: [[[...cell.childNodes]]],
  }));
}

export default function parse(element, { document }) {
  if (element.matches('.cmp-di-link-list') || element.querySelector('.cmp-di-text, .cmp-di-link-list')) {
    parseDiText(element, document);
    return;
  }
  if (element.classList.contains('subtitle-v2')) {
    const t = text(element.querySelector('.cmp-subtitle__text, h1, h2, h3, h4, h5, h6'));
    if (!t) { element.remove(); return; }
    const h3 = document.createElement('h3');
    h3.textContent = t;
    element.replaceWith(WebImporter.Blocks.createBlock(document, {
      name: 'static-text (legal, subtitle)', cells: [[h3]],
    }));
    return;
  }

  const body = element.querySelector('.cmp-text') || element;
  if (!text(body) && !body.querySelector('img, picture, table')) { element.remove(); return; }
  body.querySelectorAll('i[class^="icon-"], i[class*=" icon-"]').forEach((i) => i.remove());
  absoluteDam(body);
  const nodes = [...body.children];
  // A lone small-print paragraph (<p><sub>Copyright ...</sub></p>) would be a
  // single-paragraph cell, which the content pipeline unwraps to a bare <sub>
  // (0px line box). When the previous source component is a legal text block,
  // the paragraph joins that block's cell instead, so it stays a <p>.
  if (nodes.length === 1 && nodes[0].tagName === 'P'
    && [...nodes[0].childNodes].every((n) => (n.nodeType === 3 && !n.textContent.trim()) || (n.tagName && /^(SUB|SMALL)$/.test(n.tagName)))) {
    const prev = element.previousElementSibling;
    const head = prev && prev.tagName === 'TABLE' && prev.querySelector('tr th, tr td');
    const cellEl = head && /^static[\s-]text\s*\(legal\)$/i.test(text(head)) && prev.querySelector('tr:last-child > td:last-child');
    if (cellEl) {
      cellEl.append(nodes[0]);
      element.remove();
      return;
    }
  }
  element.replaceWith(WebImporter.Blocks.createBlock(document, {
    name: 'static-text (legal)', cells: [[nodes.length ? nodes : body]],
  }));
}
