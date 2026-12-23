/* eslint-disable */
/* global WebImporter */

/**
 * Deloitte legal / policy pages (legal-info template).
 *
 * beforeTransform, running BEFORE deloitte-cleanup.js (attribute changes only,
 * so the catalog's block / section selectors still match the unchanged page):
 *   the title band's outlined CTA ("Download the PDF", "View our privacy
 *   notice", "Manage cookie preferences") is rendered inside
 *   div.cmp-button__modal. The catalog page cleanup (and its
 *   body [class*="modal"] rule) removes that wrapper as a popup, which drops
 *   the CTA. Renaming the wrapper class keeps the CTA for the hero-title
 *   parser; real modal dialogs elsewhere on the page are unaffected.
 */
export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const document = (element && element.ownerDocument) || (payload && payload.document);
  if (!document) return;
  document
    .querySelectorAll('div.bodyresponsivegridcontainer div.dcom-theme2-14 div.button div.cmp-button__modal')
    .forEach((el) => {
      el.classList.remove('cmp-button__modal');
      el.classList.add('cmp-button__inline');
    });
}
