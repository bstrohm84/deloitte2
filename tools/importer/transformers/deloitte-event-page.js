/* eslint-disable */
/* global WebImporter */

/**
 * Deloitte event / Dbriefs webcast detail pages (webcast-detail template).
 *
 * beforeTransform (runs before block discovery, so it only changes attributes
 * and marks elements; deloitte-drop-hidden.js removes the marked ones after
 * the blocks are located):
 *   - hero image (default content): the source <img> src is the Mobile smart
 *     crop; use the widest srcset candidate (the Desktop crop) and drop srcset.
 *   - mark the link lists' hidden overflow dropdown entry (button + empty list),
 *     the swiper pager / live-region chrome and the mobile CTA clone for removal.
 * afterTransform: the live image component resets the hero src to the
 * viewport's crop, so the hero wrapper is replaced by a fresh <p><img> with the
 * Desktop crop (from srcset, or by swapping the :Mobile / :Tablet suffix).
 */

const DROP = [
  'li.cmp-link-list-v3__dropdown',
  'div.cmp-slider__controls',
  'span.swiper-notification',
  // Pilot fix: the mobile fixed-bottom clone of the sticky-bar CTA (body level).
  // The original inside the sticky bar is the ev-sticky CTA and stays.
  'div.cmp-btn--clone:not(div.cmp-sticky-bar *)',
];

function widest(img) {
  const set = img.getAttribute('srcset') || img.getAttribute('data-srcset') || '';
  // Dynamic Media URLs contain commas (fit=stretch,1): split only before the next URL
  const candidates = set.split(/,\s+(?=https?:|\/)/).map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (!candidates.length) return null;
  candidates.sort((a, b) => (parseInt(b[1], 10) || 0) - (parseInt(a[1], 10) || 0));
  return candidates[0][0];
}

function desktopHero(document) {
  document.querySelectorAll('div.image--hero img').forEach((img) => {
    const src = widest(img) || (img.getAttribute('src') || '').replace(/:(Mobile|Tablet)\?/, ':Desktop?');
    if (src) img.setAttribute('src', src);
    img.removeAttribute('srcset');
    img.removeAttribute('data-srcset');
  });
}

export default function transform(hookName, element, payload) {
  const document = (element && element.ownerDocument) || (payload && payload.document);
  if (!document) return;
  if (hookName === 'afterTransform') {
    // A fresh <img> outside the live image component (which resets the src of
    // the one it manages) replaces the whole hero image wrapper.
    document.querySelectorAll('div.image--hero').forEach((hero) => {
      const img = hero.querySelector('img');
      if (!img) return;
      const src = widest(img) || (img.getAttribute('src') || '').replace(/:(Mobile|Tablet)\?/, ':Desktop?');
      if (!src || src.startsWith('data:')) return;
      const out = document.createElement('img');
      out.setAttribute('src', src);
      out.setAttribute('alt', img.getAttribute('alt') || '');
      const p = document.createElement('p');
      p.append(out);
      hero.replaceWith(p);
    });
    return;
  }
  if (hookName !== 'beforeTransform') return;

  desktopHero(document);

  DROP.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => el.setAttribute('data-excat-drop', ''));
  });
}
