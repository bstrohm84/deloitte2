/**
 * ev-banner — event-detail header banner: status badge, event type, date block, title, CTA.
 * Authored rows, classified by content (any may be omitted, extra rows are kept):
 *  - a row with the h1 → title; its link paragraphs → CTA
 *  - a row with another heading (h2–h6) → date block (heading + its paragraphs)
 *  - rows of plain paragraphs → with two or more such rows the first is the badge
 *    ("Past Event") and the next the type; a lone plain row is the type when it holds
 *    several paragraphs (kind, then sub-lines), else the badge
 *  - link paragraphs outside the date block → CTA
 * Contract: design/components/ev-banner.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function icon(name) {
  const i = document.createElement('i');
  i.className = `icon-${name}`;
  i.setAttribute('aria-hidden', 'true');
  return i;
}

function markExternal(a) {
  let external = false;
  try {
    external = new URL(a.href, window.location.href).hostname !== window.location.hostname;
  } catch {
    external = false;
  }
  if (!external || a.querySelector('.icon-external-link')) return;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', `${a.textContent} (opens in new window)`);
  a.append(' ', icon('external-link'));
}

function elementsOf(row) {
  const out = [];
  row.querySelectorAll(':scope > div').forEach((cell) => {
    [...cell.childNodes].forEach((n) => {
      if (n.nodeType === 1) out.push(n);
      else if (n.nodeType === 3 && n.textContent.trim()) {
        const p = document.createElement('p');
        n.replaceWith(p);
        p.append(n);
        out.push(p);
      }
    });
  });
  return out;
}

const isLink = (el) => el.matches('p, div') && !!el.querySelector('a[href]');

export default function decorate(block) {
  if (block.querySelector('.ev-banner-inner')) return;
  const rows = [...block.children].map(elementsOf).filter((els) => els.length);
  const title = [];
  const date = [];
  const ctas = [];
  const plain = [];
  rows.forEach((els) => {
    if (els.some((e) => e.matches('h1'))) {
      els.forEach((e) => (isLink(e) ? ctas : title).push(e));
    } else if (els.some((e) => e.matches('h2, h3, h4, h5, h6'))) {
      date.push(...els);
    } else {
      const links = els.filter(isLink);
      ctas.push(...links);
      const rest = els.filter((e) => !links.includes(e));
      if (rest.length) plain.push(rest);
    }
  });

  let badge = [];
  let type = [];
  const others = [];
  if (plain.length >= 2) {
    [badge, type] = plain;
    plain.slice(2).forEach((els) => others.push(...els));
  } else if (plain.length === 1) {
    if (plain[0].length > 1) [type] = plain;
    else [badge] = plain;
  }

  const inner = div('ev-banner-inner');
  if (badge.length) inner.append(div('ev-banner-badge', ...badge));
  const meta = div('ev-banner-meta');
  if (type.length) {
    const [kind, ...sub] = type;
    const typeBox = div('ev-banner-type', div('ev-banner-kind', kind));
    if (sub.length) typeBox.append(div('ev-banner-sub', ...sub));
    meta.append(div('ev-banner-col', typeBox));
  } else meta.append(div('ev-banner-col'));
  if (date.length) {
    const box = div('ev-banner-date');
    date.forEach((e) => {
      if (e.matches('h2, h3, h4, h5, h6')) {
        box.append(div('ev-banner-day', e), div('ev-banner-rule'));
      } else box.append(div('ev-banner-time', e));
    });
    meta.append(div('ev-banner-col', box));
  }
  inner.append(meta);
  if (title.length) inner.append(div('ev-banner-title', ...title));
  if (others.length) inner.append(div('ev-banner-text', ...others));
  if (ctas.length) {
    ctas.forEach((p) => p.querySelectorAll('a[href]').forEach(markExternal));
    inner.append(div('ev-banner-cta', ...ctas));
  }
  block.replaceChildren(inner);
}
