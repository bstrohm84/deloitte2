/* eslint-disable */
/* global WebImporter */

/**
 * Deloitte Insights article (template "insights-article") corrections.
 *
 * Default export: early transformer (before block discovery; attribute
 * changes only, nothing moves):
 *   - Page chrome marked for removal (data-excat-drop, removed by
 *     deloitte-drop-hidden.js once blocks are located): the sticky
 *     sub-navigation (div.di-sub-navigation), the left rail ("More" sub-nav
 *     toggle, share bar) and the intro share bar, the repeated article-info line of the intro and the author
 *     profile modal (hidden dialog).
 *   - In-page links (href="#<id>") get data-excat-anchor = the slug of the
 *     target's heading, i.e. the id that heading gets on import, so the
 *     static-text parser can point them at it.
 *
 * Named export articleLateTransformer: runs after block discovery, before the
 * parsers: the right rail ("<Month> UPDATES" / "Archive" link lists) is moved
 * before the article column, so it reads as the update index after the intro
 * instead of interrupting the article text.
 */

const BODY = 'div.bodyresponsivegridcontainer';

function slug(s) {
  return (s || '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[\d-]+/, '');
}

function isArticle(document) {
  return !!document.querySelector(`${BODY} div.cmp-di-intro`) && !!document.querySelector(`${BODY} div.cmp-di-article-left-right__sticky`);
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const document = element.ownerDocument;
  if (!isArticle(document)) return;

  const drop = (sel) => document.querySelectorAll(sel).forEach((n) => n.setAttribute('data-excat-drop', ''));
  drop(`${BODY} div.di-sub-navigation`);
  drop(`${BODY} div.cmp-di-article-left__rail div.socialshare`);
  drop(`${BODY} nav.cmp-di-subnav`);
  drop(`${BODY} button.cmp-di-subnav__more`);
  drop(`${BODY} div.cmp-di-share-bar`);
  drop(`${BODY} div.cmp-di-intro div[class*="__container__social-share"]`);
  drop(`${BODY} div.cmp-di-intro div.di-promo-modal-container`);
  const infos = [...document.querySelectorAll(`${BODY} div.cmp-di-intro div[class*="__container__article-info"]`)];
  infos.slice(1).forEach((n) => n.setAttribute('data-excat-drop', ''));

  document.querySelectorAll(`${BODY} a[href^="#"]`).forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    if (!id) return;
    let target = null;
    try { target = document.getElementById(decodeURIComponent(id)); } catch (e) { target = null; }
    if (!target) return;
    const heading = target.matches('h1, h2, h3, h4, h5, h6') ? target : target.querySelector('h1, h2, h3, h4, h5, h6');
    const s = heading && slug(heading.textContent.replace(/\s+/g, ' ').trim());
    if (s) a.setAttribute('data-excat-anchor', s);
  });
}

export function articleLateTransformer(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const document = element.ownerDocument;
  if (!isArticle(document)) return;
  const article = document.querySelector(`${BODY} div.content-width-di div.cmp-di-article-left-right__sticky`);
  const column = article && article.closest(`${BODY} div.content-width-di > div.aem-Grid > div.responsivegrid`);
  if (!column) return;
  const grid = column.parentElement;
  [...grid.children].filter((c) => c !== column && c.querySelector('div.cmp-di-article-right__rail'))
    .forEach((rail) => column.before(rail));
}
