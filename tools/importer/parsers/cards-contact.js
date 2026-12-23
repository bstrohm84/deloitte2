/* eslint-disable */
/* global WebImporter */

/**
 * cards-contact parser (Deloitte profile promo cards).
 *
 * Handles every claimed element form:
 *   - div.profilepromo (single profile card),
 *   - div.promocontainerv2.cmp-carousel-scrollbar__profile-promo (carousel with
 *     optional intro title),
 *   - div.swiper-wrapper (slides only, title stays outside as default content),
 *   - a layout wrapper (responsivegrid / container) holding the promo container,
 *     optionally with a title column beside it.
 *
 * Output (blocks/cards-contact/cards-contact.js):
 *   optional row 1: [title] (text only)
 *   one row per person: [photo] [name heading, role, bio, mailto, tel, social links]
 *
 * Variants:
 *   - carousel: title column beside the promo container (two-column layout row).
 *   - slider:   promo carousel holding more people than it shows at once.
 *   - otherwise plain.
 */

const SOCIAL_NETWORKS = [
  ['linkedin', 'LinkedIn'],
  ['twitter', 'X'],
  ['x.com', 'X'],
  ['facebook', 'Facebook'],
  ['instagram', 'Instagram'],
  ['youtube', 'YouTube'],
];

function text(el) {
  return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
}

function bestSrcFromSrcset(srcset) {
  if (!srcset) return '';
  const candidates = srcset.split(',').map((c) => c.trim().split(/\s+/)).filter((c) => c[0]);
  if (!candidates.length) return '';
  // Prefer a rendition close to the rendered headshot size (~200-480px).
  const withWidth = candidates.map(([url, w]) => ({ url, w: parseInt(w, 10) || 0 }));
  const pick = withWidth.find((c) => c.w >= 480) || withWidth[withWidth.length - 1];
  return pick.url;
}

function buildImage(document, card) {
  const img = card.querySelector('.cmp-profile-promo__image img, img');
  if (!img) return '';
  const out = document.createElement('img');
  let src = img.getAttribute('src') || '';
  if (!src || src.startsWith('data:')) {
    src = bestSrcFromSrcset(img.getAttribute('srcset') || img.getAttribute('data-srcset'))
      || img.getAttribute('data-src') || src;
  }
  if (!src || src.startsWith('data:')) return '';
  out.setAttribute('src', src);
  out.setAttribute('alt', img.getAttribute('alt') || '');
  return out;
}

function socialLabel(a) {
  const href = a.getAttribute('href') || '';
  const cls = a.className || '';
  const hit = SOCIAL_NETWORKS.find(([key]) => href.includes(key) || cls.includes(key));
  return hit ? hit[1] : (a.getAttribute('aria-label') || href);
}

function makeLink(document, href, label) {
  const a = document.createElement('a');
  a.setAttribute('href', href);
  a.textContent = label;
  return a;
}

function buildBody(document, card) {
  const body = [];

  const nameEl = card.querySelector('.cmp-profile-promo__name');
  if (nameEl && text(nameEl)) {
    const h = document.createElement('h4');
    const nameLink = nameEl.querySelector('a[href]');
    if (nameLink) h.append(makeLink(document, nameLink.getAttribute('href'), text(nameLink)));
    else h.textContent = text(nameEl);
    body.push(h);
  }

  const role = card.querySelector('.cmp-profile-promo__title');
  if (role && text(role)) {
    const p = document.createElement('p');
    p.textContent = text(role);
    body.push(p);
  }

  const bio = card.querySelector('.cmp-profile-promo__bio');
  if (bio && text(bio)) {
    const paras = [...bio.querySelectorAll('p')].filter((p) => text(p));
    if (paras.length) paras.forEach((p) => body.push(p));
    else {
      const p = document.createElement('p');
      p.textContent = text(bio);
      body.push(p);
    }
  }

  card.querySelectorAll('.cmp-profile-promo__email a[href^="mailto:"]').forEach((a) => {
    const p = document.createElement('p');
    p.append(makeLink(document, a.getAttribute('href'), text(a) || a.getAttribute('href').replace(/^mailto:/, '')));
    body.push(p);
  });

  card.querySelectorAll('.cmp-profile-promo__phone a[href^="tel:"]').forEach((a) => {
    const label = text(a) || a.getAttribute('aria-label')
      || decodeURIComponent(a.getAttribute('href').replace(/^tel:/, ''));
    const p = document.createElement('p');
    p.append(makeLink(document, a.getAttribute('href'), label));
    body.push(p);
  });

  const social = [...card.querySelectorAll('.cmp-profile-promo__connections a[href]')]
    .filter((a) => /^https?:/i.test(a.getAttribute('href')));
  if (social.length) {
    const p = document.createElement('p');
    social.forEach((a, i) => {
      if (i) p.append(' ');
      p.append(makeLink(document, a.getAttribute('href').trim(), socialLabel(a)));
    });
    body.push(p);
  }

  return body;
}

export default function parse(element, { document, params }) {
  // Person cards, in document order.
  let cards = [...element.querySelectorAll('.cmp-profile-promo__container')];
  if (!cards.length && element.matches('.cmp-profile-promo__container')) cards = [element];

  // Block title: a heading outside every person card.
  const titleHeading = [...element.querySelectorAll('h1, h2, h3, h4, h5, h6')]
    .find((h) => !h.closest('.cmp-profile-promo') && text(h));

  const promo = element.matches('.promocontainerv2')
    ? element : element.querySelector('.promocontainerv2');
  const titleBeside = !!(titleHeading && promo && promo !== element && !promo.contains(titleHeading));

  let variant = '';
  if (titleBeside) {
    variant = 'carousel';
  } else if (promo && promo === element) {
    const wrapper = element.querySelector('.swiper-wrapper');
    const visible = parseInt((wrapper && wrapper.getAttribute('data-desktop-slides')) || '3', 10) || 3;
    if (cards.length > visible) variant = 'slider';
  }

  const cells = [];
  if (titleHeading) {
    const h = document.createElement(titleHeading.tagName.toLowerCase());
    h.textContent = text(titleHeading);
    cells.push([h]);
  }

  cards.forEach((card) => {
    const image = buildImage(document, card);
    const body = buildBody(document, card);
    if (!image && !body.length) return;
    cells.push([image, body]);
  });

  const name = variant ? `cards-contact (${variant})` : 'cards-contact';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
