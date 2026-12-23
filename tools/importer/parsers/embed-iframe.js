/* eslint-disable */
/* global WebImporter */

/**
 * embed-iframe: Deloitte Infogram component (div.infogram.cmp-infogram).
 * Row 1: optional heading and intro text. Row 2: a standalone link to the
 * embedded page (the decorator turns the first link-only element into an
 * iframe). The embed URL comes from the rendered iframe, or from the
 * .infogram-embed data-id when the iframe has not been rendered.
 * Share bar, skip link and other widget chrome are dropped.
 */

const CHROME = [
  'script', 'style', 'noscript', 'svg', 'button', 'iframe', 'template',
  '.cmp-skip-infogram-navigation-link', '.cmp-infogram__header-share',
  '.social-share-anchor', '.cmp-share-bar', '.share', '.infogram-embed',
  '.sr-only', '.ghost',
].join(', ');

function text(el) {
  return ((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
}

function embedUrl(element) {
  const iframe = element.querySelector('iframe[src*="infogram"]')
    || [...element.querySelectorAll('iframe[src]')].find((f) => /^https?:/i.test(f.getAttribute('src') || '')
      && !/gigya|_hjSafeContext|about:blank/i.test(f.getAttribute('src')));
  let href = iframe ? iframe.getAttribute('src') : '';
  if (!href) {
    const embed = element.querySelector('.infogram-embed[data-id]');
    if (embed) href = `https://e.infogram.com/${embed.getAttribute('data-id').replace(/^\/+/, '')}`;
  }
  if (!href) return '';
  try {
    const u = new URL(href, 'https://e.infogram.com/');
    // Page-specific embed parameters are added again by the embed itself.
    u.searchParams.delete('parent_url');
    u.searchParams.delete('src');
    u.hash = '';
    return u.href;
  } catch (e) {
    return href;
  }
}

function embedTitle(element) {
  const embed = element.querySelector('.infogram-embed[data-title]');
  const iframe = element.querySelector('iframe[title]');
  return ((embed && embed.getAttribute('data-title')) || (iframe && iframe.getAttribute('title')) || '')
    .replace(/\s+/g, ' ').trim();
}

// Heading and intro text around the embed, in document order.
function headerContent(document, element) {
  const clone = element.cloneNode(true);
  clone.querySelectorAll(CHROME).forEach((n) => n.remove());
  const out = [];
  [...clone.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol')]
    .filter((n) => !n.parentElement.closest('h1, h2, h3, h4, h5, h6, p, ul, ol'))
    .forEach((n) => {
      if (!text(n)) return;
      let node;
      if (/^H[1-6]$/.test(n.tagName)) {
        node = document.createElement(n.tagName === 'H1' ? 'h2' : n.tagName.toLowerCase());
        node.textContent = text(n);
      } else {
        node = n.cloneNode(true);
        [node, ...node.querySelectorAll('*')].forEach((e) => {
          [...e.attributes].forEach((a) => { if (!['href', 'title'].includes(a.name)) e.removeAttribute(a.name); });
        });
        node.querySelectorAll('a').forEach((a) => { if (!text(a)) a.remove(); });
      }
      out.push(node);
    });
  return out;
}

export default function parse(element, { document, params }) {
  const href = embedUrl(element);
  const header = headerContent(document, element);
  if (!href && !header.length) return;

  const cells = [];
  if (header.length) cells.push([header]);
  if (href) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = href;
    if (!header.length) {
      const title = embedTitle(element);
      if (title) {
        const h = document.createElement('h3');
        h.textContent = title;
        cells.push([[h]]);
      }
    }
    cells.push([[a]]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'embed-iframe', cells });
  element.replaceWith(block);
}
