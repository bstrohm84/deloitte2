/* eslint-disable */
/* global WebImporter */

/**
 * Deloitte Insights (www.deloitte.com/<country>/<lang>/insights/...) chrome transformer.
 *
 * Insights pages use their own header and footer experience fragments
 * (not the site <header>/<footer> that deloitte-cleanup.js removes), so this
 * transformer removes them in afterTransform, after block discovery and parsing
 * (removing them earlier would shift the catalog's :nth-child selectors).
 * Used only by the insights import scripts, so content-landing is unaffected.
 *
 * Also removes the My Deloitte subscription banner experience fragment: on
 * the source it is a fixed bottom bar hidden at load (display:none), and the
 * insights footer fragment (/insights-footer) already renders it, so it is
 * not page content. Plus decorative widget bits (alert icons).
 */

const CHROME_SELECTORS = [
  'div.headerexperiencefragment',
  'div.footerexperiencefragment',
  'div.cmp-di-header',
  'div.di-main__popup',
  'a.cmp-skip-navigation-link',
  'a[href="#maincontent"]',
  'span#maincontent',
  'div#gigya-container',
  // My Deloitte subscription banner (hidden fixed bar, owned by the insights footer fragment).
  'div.experiencefragment:has(div.di-subscription-banner)',
  'div.di-subscription-banner',
  'img[src*="/insights/icons/svg/icon-alert"]',
  // The Trade Desk universal pixel (an iframe the importer turns into a link).
  'iframe[src*="adsrvr.org"]',
  'img[src*="adsrvr.org"]',
];

function removeAll(root, selectors) {
  selectors.forEach((selector) => {
    let matches = [];
    try {
      matches = [...root.querySelectorAll(selector)];
    } catch (e) {
      return;
    }
    matches.forEach((el) => {
      if (!el.isConnected) return;
      if (el === root.body || el === root.documentElement) return;
      el.remove();
    });
  });
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'afterTransform') return;
  const document = (element && element.ownerDocument) || (payload && payload.document);
  if (!document) return;
  removeAll(document, CHROME_SELECTORS);
  document.querySelectorAll('a[href*="adsrvr.org"]').forEach((a) => {
    const p = a.parentElement;
    a.remove();
    if (p && p.tagName === 'P' && !p.textContent.trim() && !p.children.length) p.remove();
  });
  // "Please enable JavaScript" fallback text left behind by <noscript>.
  document.querySelectorAll('p, div').forEach((el) => {
    if (!el.isConnected || el.children.length) return;
    if (/^please enable javascript to view the site\.?$/i.test((el.textContent || '').trim())) el.remove();
  });
}
