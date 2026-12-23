/* eslint-disable */
/* global WebImporter */

/**
 * Deloitte (www.deloitte.com) cleanup transformer.
 *
 * beforeTransform (removals only, header/footer/nav still in place because the
 * catalog selectors were captured with the site chrome present):
 *   1. Replay payload.template.pageCleanup[<current page URL>] in order. Each
 *      selector removes the element it matches; a selector that matches no
 *      element or several elements is skipped.
 *   2. Remove what still matches the catalog cleanup rules
 *      (migration-work/catalog-template.json cleanup.rules[]) outside the
 *      main content area, for pages not excluded by the rule.
 *   3. Remove hidden containers and tracking / survey widgets.
 *
 * afterTransform: remove site chrome (header, footer, breadcrumbs, skip link,
 * sticky bar, in-page-nav widget controls) and leftover non-authorable nodes.
 * HTML comments are never removed here (field hints written by parsers).
 */

// From migration-work/catalog-template.json cleanup.rules[] (selectors only;
// `exclude` lists page URLs the rule must not run on - none captured).
const CATALOG_CLEANUP_RULES = [
  { rule: '[id*="onetrust"]', type: 'cookie-banner', exclude: [] },
  { rule: '[role="dialog"]', type: 'popup', exclude: [] },
  { rule: 'body [class*="modal"]:not(nav *)', type: 'popup', exclude: [] },
  { rule: 'body [class*="popup"]:not(nav *)', type: 'popup', exclude: [] },
];

const HIDDEN_AND_WIDGET_SELECTORS = [
  '.cmp-layout-container--hide',
  '.cmp-cta--hide',
  '.display-none',
  'div.configpage',
  '[id^="ZN_"]',
  '.QSIWebResponsive',
  // Pilot fix: analytics tracker (loaded live, absent from the catalog capture).
  '[src*="o11.tech"]',
  '[href*="o11.tech"]',
  // Pilot fix: ad/analytics tracking pixels injected at runtime.
  'img[src*="bat.bing.com"]',
  'img[src*="facebook.com/tr"]',
  'img[src*="doubleclick.net"]',
  'img[src*="px.ads.linkedin.com"]',
  'img[src*="analytics.twitter.com"]',
  'img[src*="t.co/i/adsct"]',
  // Validation fix: The Trade Desk tracker iframe (becomes a link on import).
  '[src*="adsrvr.org"]',
  '[href*="adsrvr.org"]',
  // Validation fix: hidden screen-reader helpers and the feedback widget.
  '#open-in-newwindow',
  '#open-in-newtab',
  '[data-component~="feedback-banner"]',
  '.cmp-feedback-banner',
];

// Marks hidden/widget elements instead of removing them: removing them before block
// discovery shifts the catalog's :nth-child selectors. deloitte-drop-hidden.js removes
// the marked elements once the blocks are located.
function markForDrop(root, selectors) {
  selectors.forEach((selector) => {
    const matches = safeQueryAll(root, selector);
    if (matches) matches.forEach((el) => el.setAttribute('data-excat-drop', ''));
  });
}

// Tracker images that survived into the output, plus the empty wrappers they leave.
function removeTrackerImages(root) {
  const trackers = HIDDEN_AND_WIDGET_SELECTORS.filter((s) => s.startsWith('img['));
  trackers.forEach((selector) => {
    const matches = safeQueryAll(root, selector);
    if (!matches) return;
    matches.forEach((img) => {
      let node = img.closest('picture') || img;
      let parent = node.parentElement;
      node.remove();
      while (parent && parent.tagName === 'P' && !parent.textContent.trim() && !parent.querySelector('img, picture, a, video, iframe')) {
        node = parent;
        parent = node.parentElement;
        node.remove();
      }
    });
  });
}

const MAIN_SELECTOR = 'main, [role="main"]';

function normalizePath(url) {
  if (!url || typeof url !== 'string') return null;
  try {
    const u = new URL(url, 'https://www.deloitte.com/');
    let p = u.pathname.replace(/\/+$/, '');
    p = p.replace(/\.(plain\.)?html?$/i, '');
    return p.toLowerCase() || '/';
  } catch (e) {
    return null;
  }
}

function candidatePageUrls(document, payload) {
  const urls = [];
  const params = (payload && payload.params) || {};
  if (params.originalURL) urls.push(params.originalURL);
  if (payload && typeof payload.url === 'string') urls.push(payload.url);
  const og = document.querySelector('meta[property="og:url"]');
  if (og && og.getAttribute('content')) urls.push(og.getAttribute('content'));
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical && canonical.getAttribute('href')) urls.push(canonical.getAttribute('href'));
  try {
    const href = document.location && document.location.href;
    if (href && /^https?:/i.test(href)) urls.push(href);
  } catch (e) { /* no location */ }
  return urls;
}

// Same matching as the template URL / pageInstances lookup: compare pathnames
// with trailing slash and .html stripped. The first candidate that matches wins.
function findPageKey(keys, document, payload) {
  if (!keys || !keys.length) return null;
  const byPath = new Map();
  keys.forEach((k) => {
    const p = normalizePath(k);
    if (p && !byPath.has(p)) byPath.set(p, k);
  });
  const candidates = candidatePageUrls(document, payload);
  for (let i = 0; i < candidates.length; i += 1) {
    if (keys.includes(candidates[i])) return candidates[i];
    const p = normalizePath(candidates[i]);
    if (p && byPath.has(p)) return byPath.get(p);
  }
  return null;
}

function safeQueryAll(root, selector) {
  try {
    return [...root.querySelectorAll(selector)];
  } catch (e) {
    return null;
  }
}

function replayPageCleanup(document, payload) {
  const template = (payload && payload.template) || {};
  const pageCleanup = template.pageCleanup;
  if (!pageCleanup || typeof pageCleanup !== 'object') return null;
  const key = findPageKey(Object.keys(pageCleanup), document, payload);
  if (!key) return null;
  const selectors = Array.isArray(pageCleanup[key]) ? pageCleanup[key] : [];
  selectors.forEach((selector) => {
    const matches = safeQueryAll(document, selector);
    if (!matches || matches.length !== 1) return;
    const [el] = matches;
    if (el === document.documentElement || el === document.body || el === document.head) return;
    const main = document.querySelector(MAIN_SELECTOR);
    if (main && el.contains(main)) return;
    el.remove();
  });
  return key;
}

function isExcluded(rule, pageKey, document, payload) {
  const list = rule.exclude || rule.excludePages || rule.excludedPages || [];
  if (!list.length) return false;
  if (pageKey && list.includes(pageKey)) return true;
  return !!findPageKey(list, document, payload);
}

function removeCatalogRulesOutsideMain(document, payload, pageKey) {
  const main = document.querySelector(MAIN_SELECTOR);
  CATALOG_CLEANUP_RULES.forEach((rule) => {
    if (isExcluded(rule, pageKey, document, payload)) return;
    const matches = safeQueryAll(document, rule.rule);
    if (!matches) return;
    matches.forEach((el) => {
      if (!el.isConnected) return;
      if (el === document.documentElement || el === document.body || el === document.head) return;
      if (main && (main === el || main.contains(el) || el.contains(main))) return;
      el.remove();
    });
  });
}

function removeAll(root, selectors) {
  selectors.forEach((selector) => {
    const matches = safeQueryAll(root, selector);
    if (matches) matches.forEach((el) => { if (el.isConnected) el.remove(); });
  });
}

export default function transform(hookName, element, payload) {
  const document = (element && element.ownerDocument) || (payload && payload.document);
  if (!document) return;

  if (hookName === 'beforeTransform') {
    const pageKey = replayPageCleanup(document, payload);
    removeCatalogRulesOutsideMain(document, payload, pageKey);
    markForDrop(document, HIDDEN_AND_WIDGET_SELECTORS);
  }

  if (hookName === 'afterTransform') {
    removeTrackerImages(document);
    // Anything still marked (e.g. copied into a block) goes now.
    removeAll(document, ['[data-excat-drop]']);
    // Site chrome: header, footer, navigation and breadcrumbs.
    removeAll(document, [
      'a.cmp-skip-navigation-link',
      'header#header',
      'header',
      'footer',
      'div.breadcrumb-language-container',
      // Pilot fix: header welcome/geo notice and tracker helpers that sit outside <header>.
      'div.cmp-header__welcome',
      'div#header-default',
      '#open-in-newtab',
      // Pilot fix: the floating "Jump to" in-page nav is page chrome, not content.
      'div.in-page-navigation',
      'a[href*="o11.tech"]',
      'img[src*="o11.tech"]',
      'iframe[src*="o11.tech"]',
      '[src*="o11.tech"]',
      '[href*="o11.tech"]',
      'div.cmp-breadcrumbs',
      'nav.cmp-breadcrumbs__container',
      'div.sitelanguageselector',
      'div.cmp-sticky-bar',
      // In-page-nav widget: keep its links (catalog default content),
      // drop the decorative controls.
      'div.cmp-in-page-nav__mobile-backdrop',
      'div.cmp-in-page-nav__dots',
      'div.cmp-in-page-nav__bg-shape',
      'div.cmp-in-page-nav__section--device-toggle',
      // Video.js player chrome left inside media components.
      'div.vjs-control-bar',
      'div.vjs-text-track-display',
      'div.vjs-loading-spinner',
      'div.vjs-modal-dialog',
      'div.vjs-error-display',
      // Non-authorable nodes.
      'script',
      'style',
      'noscript',
      'link',
      'iframe.frc-i-agent',
      'iframe[id^="_hjSafeContext"]',
      'iframe[title="Api Service"]',
      'template',
    ]);

    // Tracking / framework attributes.
    const ATTRS = ['data-clientlibs', 'data-component', 'data-tracking', 'data-analytics', 'onclick', 'data-original-title'];
    document.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(',')).forEach((el) => {
      ATTRS.forEach((a) => el.removeAttribute(a));
    });
  }
}
