/* eslint-disable */
/* global WebImporter */

/**
 * ins-intro parser: Deloitte Insights page intro -> the site's existing
 * `ins-intro` block (shared code, used as is).
 *
 * Block contract (blocks/ins-intro/ins-intro.js): one cell, the h1 then the
 * subtitle (an h2). The block draws its own eyebrow space and the grey rule,
 * so the source's "Deloitte Insights" eyebrow text is not authored (same as
 * the site's existing Insights pages).
 *
 * Insights home pages (title "Deloitte Insights" with no eyebrow) get the
 * `global` option, which the existing block styles for that intro.
 */

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

export default function parse(element, { document }) {
  const titleEl = element.querySelector('.cmp-title__text, h1');
  const title = text(titleEl);
  if (!title) return;
  const subtitle = text(element.querySelector('.cmp-subtitle__text, .cmp-di-subtitle h2, h2'));

  const cell = [];
  const h1 = document.createElement('h1');
  h1.textContent = title;
  cell.push(h1);
  if (subtitle) {
    const h2 = document.createElement('h2');
    h2.textContent = subtitle;
    cell.push(h2);
  }
  // Insights article intro (cmp-di-intro with article info / author byline):
  // the same cell gets the byline ("By <author>, ...") and the info line
  // ("Article • 7-min read • <date>") as paragraphs after the subtitle, in the
  // source order (byline above the info line); never `global`. The shared
  // block keeps the authored order of everything after the h1.
  const article = element.querySelector('div[class*="__container__article-info"], div[class*="__container__diauthors"]');
  if (article) {
    const names = [...element.querySelectorAll('div[class*="__container__diauthors"] .cmp-di-authors__name')]
      .map(text).filter(Boolean);
    if (names.length) {
      const p = document.createElement('p');
      p.textContent = `By ${names.join(', ')}`;
      cell.push(p);
    }
    const info = text(element.querySelector('div[class*="__container__article-info"]'));
    if (info) {
      const p = document.createElement('p');
      p.textContent = info;
      cell.push(p);
    }
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'ins-intro', cells: [[cell]] }));
    return;
  }
  const home = !element.querySelector('.cmp-di-title__page-intro, .cmp-eyebrow__text');
  const name = home ? 'ins-intro (global)' : 'ins-intro';
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells: [[cell]] }));
}
