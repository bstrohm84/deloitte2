/* eslint-disable */
/* global WebImporter */

/**
 * Country home page (template "home") corrections.
 *
 * Default export: early transformer, runs BEFORE the cleanup transformer.
 *   - The band links under a block ("Explore more client stories",
 *     "10 reasons to join Deloitte", "Awards & Recognition") are plain link
 *     buttons wrapped in div.cmp-button__modal, which the catalog cleanup
 *     removes as a modal. The class is renamed so they survive (attribute
 *     change only: no element moves before block discovery).
 *   - The homepage sticky bars ("Our thinking" / "Our work" / "Careers") are
 *     section headings; the cleanup drops div.cmp-sticky-bar as page chrome.
 *     The class is dropped (cmp-sticky-bar--homepage stays for the section
 *     selectors).
 *
 * Named export homeLateTransformer: runs after block discovery (with the
 * section transformer), before the parsers.
 *   - A link button inside a claimed block element would be lost when the
 *     parser replaces that element, so it is moved, as a <p><a>, right after
 *     the element (it stays in the same section).
 *   - A sticky bar is reduced to its heading.
 */

const BODY = 'div.bodyresponsivegridcontainer';
const LINK_BUTTON = `${BODY} div.button.cmp-btn__link`;

function text(el) {
  return (el ? el.textContent : '').replace(/\s+/g, ' ').trim();
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const document = element.ownerDocument;
  if (!document.querySelector(`${BODY} div.cmp-cta__homepage-fixed, ${BODY} div.cmp-sticky-bar--homepage`)) return;

  document.querySelectorAll(`${LINK_BUTTON} div.cmp-button__modal`).forEach((m) => {
    if (!m.querySelector('a[href]')) return;
    m.classList.remove('cmp-button__modal');
    m.classList.add('cmp-button__inline');
    // The catalog cleanup also removes one of these wrappers by position
    // (div.button > div:nth-child(1)); an empty placeholder takes that slot.
    const placeholder = document.createElement('div');
    placeholder.setAttribute('data-excat-drop', '');
    m.before(placeholder);
  });
  document.querySelectorAll(`${BODY} div.cmp-sticky-bar--homepage`).forEach((bar) => {
    bar.classList.remove('cmp-sticky-bar');
  });
}

export function homeLateTransformer(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const document = element.ownerDocument;
  const blocks = (payload && payload.pageBlocks) || [];
  if (!document.querySelector(`${BODY} div.cmp-sticky-bar--homepage`)) return;

  blocks.forEach(({ element: blockEl }) => {
    if (!blockEl || !blockEl.parentNode) return;
    let anchor = blockEl;
    blockEl.querySelectorAll('div.button.cmp-btn__link').forEach((btn) => {
      const a = btn.querySelector('a[href]');
      if (!a || !text(a)) return;
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = text(a);
      p.append(link);
      anchor.after(p);
      anchor = p;
      btn.remove();
    });
  });

  document.querySelectorAll(`${BODY} div.cmp-sticky-bar--homepage`).forEach((bar) => {
    const h = bar.querySelector('h1, h2, h3, h4, h5, h6');
    if (!h || !text(h)) return;
    const heading = document.createElement('h3');
    heading.textContent = text(h);
    bar.replaceChildren(heading);
  });
}
