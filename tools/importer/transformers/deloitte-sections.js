/* eslint-disable */
/* global WebImporter */

/**
 * Deloitte (www.deloitte.com) section transformer.
 *
 * Uses payload.template.sections (page-templates.json). Each section is
 * { id, name, selector: string[], style, blocks, defaultContent }.
 *
 * beforeTransform (parser target elements still exist):
 *   - resolve each section to its element (first selector that matches an
 *     element no earlier section already took; a section entry whose element
 *     is taken is skipped so no empty section is created),
 *   - walk the resolved sections in reverse DOM order and insert <hr> before
 *     every non-first section; styled sections get a temporary
 *     data-excat-section-id marker on their <hr>. A styled first section gets
 *     a temporary marked <hr> too (removed again in afterTransform).
 *
 * afterTransform: walk the markers in reverse and add a Section Metadata block
 * (Style) at the end of each styled section, i.e. before the next <hr>
 * sibling, then drop the marker attribute / the first section's temporary <hr>.
 */

const MARK_ATTR = 'data-excat-section-id';
const FIRST_ATTR = 'data-excat-section-first';

function queryFirst(document, selector) {
  try {
    return document.querySelector(selector);
  } catch (e) {
    return null;
  }
}

function isTaken(el, taken) {
  return taken.some((t) => t === el || t.contains(el) || el.contains(t));
}

function resolveSections(document, sections) {
  const taken = [];
  const resolved = [];
  sections.forEach((section) => {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (let i = 0; i < selectors.length; i += 1) {
      const sel = selectors[i];
      if (sel) {
        const el = queryFirst(document, sel);
        if (el && !isTaken(el, taken)) {
          taken.push(el);
          resolved.push({ section, el });
          return;
        }
      }
    }
  });
  // DOM order (template order may differ from page order).
  resolved.sort((a, b) => {
    if (a.el === b.el) return 0;
    // eslint-disable-next-line no-bitwise
    return (a.el.compareDocumentPosition(b.el) & 4) ? -1 : 1; // 4 = FOLLOWING
  });
  return resolved;
}

function sectionEnd(marker) {
  // Last node of the section that starts at `marker`: everything up to the
  // next <hr> sibling (or the end of the parent).
  let node = marker.nextElementSibling;
  while (node && node.tagName !== 'HR') node = node.nextElementSibling;
  return node; // insert before this (null = append)
}

export default function transform(hookName, element, payload) {
  const template = (payload && payload.template) || {};
  const sections = Array.isArray(template.sections) ? template.sections : [];
  if (sections.length < 2) return;
  const document = (element && element.ownerDocument) || (payload && payload.document);
  if (!document) return;

  if (hookName === 'beforeTransform') {
    const resolved = resolveSections(document, sections);
    for (let i = resolved.length - 1; i >= 0; i -= 1) {
      const { section, el } = resolved[i];
      if (!el.parentNode) continue;
      if (i > 0) {
        const hr = document.createElement('hr');
        if (section.style) hr.setAttribute(MARK_ATTR, section.id);
        el.parentNode.insertBefore(hr, el);
      } else if (section.style) {
        const hr = document.createElement('hr');
        hr.setAttribute(MARK_ATTR, section.id);
        hr.setAttribute(FIRST_ATTR, 'true');
        el.parentNode.insertBefore(hr, el);
      }
    }
  }

  if (hookName === 'afterTransform') {
    const byId = new Map(sections.map((s) => [s.id, s]));
    const markers = [...document.querySelectorAll(`hr[${MARK_ATTR}]`)];
    for (let i = markers.length - 1; i >= 0; i -= 1) {
      const marker = markers[i];
      const section = byId.get(marker.getAttribute(MARK_ATTR));
      if (section && section.style && marker.parentNode) {
        const meta = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        const before = sectionEnd(marker);
        if (before) before.parentNode.insertBefore(meta, before);
        else marker.parentNode.appendChild(meta);
      }
      if (marker.hasAttribute(FIRST_ATTR)) {
        marker.remove();
      } else {
        marker.removeAttribute(MARK_ATTR);
      }
    }
  }
}
