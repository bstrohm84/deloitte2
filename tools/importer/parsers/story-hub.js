/* eslint-disable */
/* global WebImporter */

/**
 * story-hub parser: Deloitte "client stories and successes" hub (one custom
 * HTML fragment, div#clientStoriesHub) -> `story-hub` block.
 *
 * Block contract (blocks/story-hub/story-hub.js):
 *   Row 1: intro - heading(s), paragraphs, optional video link (becomes the
 *          play button).
 *   A row holding only a list (+ optional label paragraph): the category bar;
 *          the first entry "All" shows every tile, other entries match a
 *          tile's categories exactly (case-insensitive).
 *   Every other row: tile = picture | linked heading + teaser | categories
 *          (comma separated).
 *
 * Source: header#clientStoriesHeader (h1, h2, p, background mp4), the
 * Services / Industries filter bar (options built by script from each tile's
 * data-storyfilter), and a.stories__gallery tiles (background image in
 * data-src, p.category, h2 title, h3 teaser). Hidden tiles (.hidden-feature)
 * and partner lockups are skipped. Tile badges (img.badge: SVG pills whose
 * text is drawn as paths) become a text paragraph in the picture cell, which
 * the block renders as a .story-hub-badge.
 * Category bar: the source's own filter options. The page script builds the
 * Services / Industries checkbox lists on click from a fixed taxonomy (below,
 * copied from the source fragment script) and shows the entries that have at
 * least one visible story, sorted by name. Option labels keep their commas
 * ("Engineering, AI & Data"); tile category cells use the comma-free story
 * tags ("Engineering AI & Data") because the block splits categories on
 * commas, and the block compares both without commas.
 */

// story tag (lower case) -> industry option label (source names)
const INDUSTRIES = {
  consumer: 'Consumer',
  'energy-resources-industrials': 'Energy, Resources & Industrials',
  'financial services': 'Financial Services',
  'government & public services': 'Government & Public Services',
  'life sciences & health care': 'Life Sciences & Health Care',
  'technology-media-telecommunications': 'Technology, Media & Telecommunications',
};
// Source services taxonomy (option label, story tag). "Consulting" is only a
// group heading in the source (no option of its own).
const SERVICES = [
  ['Tax', 'Tax'], ['HR & Payroll Operate (Tax)', 'HR & Payroll Operate (Tax)'],
  ['Audit', 'Audit'], ['Assurance', 'Assurance'],
  ['Customer', 'Customer'], ['Enterprise Technology & Performance', 'Enterprise Technology & Performance'],
  ['ETP As A Service/Operate', 'ETP As A Service/Operate'], ['Human Capital', 'Human Capital'],
  ['Strategy & Transactions', 'Strategy & Transactions'],
  ['Risk, Regulatory & Forensic', 'Risk Regulatory & Forensic'], ['Cyber', 'Cyber'], ['Cyber Operate', 'Cyber Operate'],
  ['M&A', 'M&A'], ['Engineering, AI & Data', 'Engineering AI & Data'],
  ['Engineering As A Service/Operate', 'Engineering As A Service/Operate'],
  ['Finance Transformation', 'Finance Transformation'], ['Finance Operate', 'Finance Operate'],
  ['Supply Chain & Network Operations', 'Supply Chain & Network Operations'], ['Sustainability', 'Sustainability'],
];
const NOT_SERVICES = /^(deloitte-uk|story from afar|australia|japan|ai spotlight)$/i;
// Badge SVGs draw their text as paths: visible pill text per badge file.
const BADGES = {
  'story-logo': 'Story from Deloitte UK',
  'deloitte-aus-tag': 'Stories from afar: Australia',
  'germany-story': 'Stories from afar: Germany',
  'stories-from-afar-japan': 'Stories from afar: Japan',
  'ai-spotlight-badge': 'Special edition',
};
const byName = (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' });

function text(el) {
  return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

function tokens(tile) {
  return (tile.getAttribute('data-storyfilter') || '').split(',').map((t) => t.trim()).filter(Boolean);
}

// Category cell value for a story tag (no commas: the block splits on them).
function label(token) {
  return (INDUSTRIES[token.toLowerCase()] || token).replace(/,/g, '');
}

function badgeText(img) {
  const file = ((img.getAttribute('src') || '').split('?')[0].split('/').pop() || '').replace(/\.svg$/i, '').toLowerCase();
  if (BADGES[file]) return BADGES[file];
  return (img.getAttribute('alt') || '').replace(/\s+/g, ' ').trim();
}

export default function parse(element, { document }) {
  const hub = element.querySelector('#clientStoriesHub') || element;
  const rows = [];

  // Intro
  const header = hub.querySelector('#clientStoriesHeader');
  if (header) {
    const intro = [];
    header.querySelectorAll('section h1, section h2, section p').forEach((n) => {
      if (!text(n)) return;
      const c = document.createElement(n.tagName.toLowerCase());
      c.textContent = text(n);
      intro.push(c);
    });
    const src = header.querySelector('video source[src], video[src]');
    if (src) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.setAttribute('href', src.getAttribute('src'));
      a.textContent = 'Play video';
      p.append(a);
      intro.push(p);
    }
    if (intro.length) rows.push([intro]);
  }

  const tiles = [...hub.querySelectorAll('a.stories__gallery')]
    .filter((t) => !t.classList.contains('hidden-feature') && t.querySelector('h2, h3'));

  // Category bar
  const present = new Set();
  tiles.forEach((t) => tokens(t).forEach((k) => present.add(k.toLowerCase())));
  const industries = Object.entries(INDUSTRIES).filter(([k]) => present.has(k)).map(([, v]) => v).sort(byName);
  const services = SERVICES.filter(([, tag]) => present.has(tag.toLowerCase())).map(([name]) => name).sort(byName);
  if (industries.length || services.length) {
    const nav = [];
    const navLabel = text(hub.querySelector('#navBar nav p'));
    if (navLabel) {
      const p = document.createElement('p');
      p.textContent = navLabel;
      nav.push(p);
    }
    const ul = document.createElement('ul');
    ['All', ...industries, ...services].forEach((v) => {
      const li = document.createElement('li');
      li.textContent = v;
      ul.append(li);
    });
    nav.push(ul);
    rows.push([nav]);
  }

  // Tiles
  tiles.forEach((tile) => {
    const art = tile.querySelector('.story-article') || tile;
    const imgSrc = art.getAttribute('data-src')
      || ((art.getAttribute('style') || '').match(/url\(["']?([^"')]+)["']?\)/) || [])[1] || '';
    const title = text(tile.querySelector('h2'));
    const teaser = text(tile.querySelector('h3'));
    const media = [];
    if (imgSrc) {
      const img = document.createElement('img');
      img.setAttribute('src', imgSrc);
      img.setAttribute('alt', '');
      media.push(img);
      // Visible badge pills (e.g. "Story from Deloitte UK"): text beside the picture.
      tile.querySelectorAll('img.badge').forEach((b) => {
        const t = badgeText(b);
        if (!t) return;
        const bp = document.createElement('p');
        bp.textContent = t;
        media.push(bp);
      });
    }
    const body = [];
    // Visible category line above the title (p.category on the source).
    const category = text(tile.querySelector('p.category'));
    if (category && category.toLowerCase() !== 'undefined') {
      const cp = document.createElement('p');
      cp.textContent = category;
      body.push(cp);
    }
    const h = document.createElement('h3');
    const href = tile.getAttribute('href');
    if (href && title) {
      const a = document.createElement('a');
      a.setAttribute('href', href);
      a.textContent = title;
      h.append(a);
    } else {
      h.textContent = title || teaser;
    }
    body.push(h);
    if (teaser && title) {
      const p = document.createElement('p');
      p.textContent = teaser;
      body.push(p);
    }
    const tags = [...new Set(tokens(tile).filter((k) => !NOT_SERVICES.test(k)).map(label))].join(', ');
    rows.push([media.length ? media : '', body, tags]);
  });

  const width = Math.max(...rows.map((r) => r.length));
  rows.forEach((r) => { while (r.length < width) r.push(''); });
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'story-hub', cells: rows }));
}
