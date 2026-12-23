/* eslint-disable */
/* global WebImporter */

/**
 * Removes the hidden/widget elements deloitte-cleanup.js marked with data-excat-drop.
 * Runs as a late transformer: after block discovery (so the catalog's :nth-child
 * selectors matched the unchanged page) and before the parsers run.
 * Tracking pixels go with their empty <picture>/<p> wrappers.
 */
export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const document = (element && element.ownerDocument) || (payload && payload.document);
  if (!document) return;
  document.querySelectorAll('[data-excat-drop]').forEach((el) => {
    if (!el.isConnected) return;
    if (el === document.body || el === document.documentElement) return;
    let node = el.tagName === 'IMG' ? (el.closest('picture') || el) : el;
    let parent = node.parentElement;
    node.remove();
    while (parent && parent.tagName === 'P' && !parent.textContent.trim()
      && !parent.querySelector('img, picture, a, video, iframe')) {
      node = parent;
      parent = node.parentElement;
      node.remove();
    }
  });
}
