// gen-header.mjs <captured.html> <out-fragment.html>
// Re-authors the captured header's navigation DATA (texts, hrefs, labels, nesting) as clean semantic
// markup with the prototype's own classes: wrappers dropped, ids/data attrs dropped, live classes mapped.
import * as cheerio from 'cheerio';
import fs from 'node:fs';
const [file, out] = process.argv.slice(2);
const $ = cheerio.load(fs.readFileSync(file, 'utf8'));
const t = (s) => s.replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MAP = [
  ['cmp-header__subnav-tab-content-section', 'mega__section'], ['cmp-header__subnav-tab-content', 'mega__sections'],
  ['cmp-header__subnav-tab', 'mega__tabs'], ['cmp-header__featured-articles', 'mega__feature'],
  ['cmp-header__nav-level-title', 'drawer__title'], ['cmp-header__back-one-level', 'drawer__back'],
  ['cmp-header__nav-level', 'drawer__level'], ['cmp-header__nav-has-levels', 'has-levels'],
  ['cmp-promo__content__title', 'mega-card__title'], ['cmp-promo__content__desc', 'mega-card__desc'],
  ['cmp-promo--card', 'mega-card'],
];
const mapClass = (el) => {
  const cls = ($(el).attr('class') || '').split(/\s+/);
  const icon = cls.find((c) => /^icon-/.test(c));
  for (const [live, mine] of MAP) if (cls.includes(live)) return mine;
  return icon || '';
};
const KEEP = new Set(['nav', 'ul', 'ol', 'li', 'a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'img', 'button', 'section', 'i', 'input']);
const ATTRS = ['href', 'aria-label', 'alt', 'title', 'src', 'role', 'type', 'placeholder'];
function clean(el, depth = 0) {
  if (el.type === 'text') { const s = t(el.data); return s ? esc(s) : ''; }
  if (el.type !== 'tag') return '';
  const tag = el.tagName;
  if (/^(script|style|svg|template|noscript)$/.test(tag)) return '';
  const inner = $(el).contents().map((_, c) => clean(c, depth + 1)).get().filter(Boolean).join(tag === 'a' || tag === 'button' || /^h\d|p$/.test(tag) ? ' ' : '\n');
  const cls = mapClass(el);
  if (tag === 'i') return cls ? `<i class="${cls}"></i>` : '';
  if (tag === 'span' || (tag === 'div' && !cls)) return inner; // unwrap
  if (!KEEP.has(tag) && !cls) return inner;
  if (tag === 'img' && !$(el).attr('src')) return '';
  const name = KEEP.has(tag) ? tag : 'div';
  if ((name === 'ul' || name === 'section' || name === 'nav' || name === 'li') && !inner && !cls && !$(el).attr('aria-label')) return '';
  if (/^h\d$/.test(name) && $(el).closest('.cmp-promo--card').length) return `<p class="mega-card__title">${inner}</p>`;
  let attrs = cls ? ` class="${cls}"` : '';
  for (const a of ATTRS) { const v = $(el).attr(a); if (v !== undefined && !(a === 'src' && v.startsWith('data:'))) attrs += ` ${a}="${esc(v)}"`; }
  if (name === 'img' || name === 'input') return `<${name}${attrs}>`;
  return `<${name}${attrs}>${inner}</${name}>`;
}
const parts = {};
$('.cmp-header__primary-nav--desktop > li').each((i, li) => { parts[`MEGA${i}`] = clean($(li).children('.cmp-header__slidedown-container').get(0)).replace(/^<div[^>]*>|<\/div>$/g, ''); });
parts.DRAWER = $('.cmp-header__primary-nav--devices > li').map((_, li) => clean(li)).get().join('\n');
parts.PROFILE = clean($('.cmp-header__actions .profile-pic .nav-content').get(0));
parts.SELECTOR = $('#cmp-site-selector-dialog').length ? clean($('#cmp-site-selector-dialog').get(0)) : '';
const skip = $('a.cmp-skip-navigation-link, a[aria-label="Skip to main content"]').first();
parts.SKIP = skip.length ? t(skip.text()) : '';
fs.writeFileSync(out, JSON.stringify(parts, null, 1));
for (const [k, v] of Object.entries(parts)) console.log(k, v.length, (v.match(/<a /g) || []).length, 'links');
