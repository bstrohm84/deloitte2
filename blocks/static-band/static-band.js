/**
 * static-band — the page-end band of perspective pages (live dcom-theme5-11 related band with an
 * empty title): white space for the empty promo + content slots, then the pale green band.
 * Authored: optional content (a heading or links) rendered inside the band; empty is valid.
 * promos variant — one row per promo card (first cell the linked title + description, second
 * cell an optional image); live shows the cards below desktop only.
 * Contract: design/components/static-band.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function card(row) {
  const cells = [...row.querySelectorAll(':scope > div')];
  const body = div('static-band-card-body', ...(cells[0] ? cells[0].childNodes : []));
  const media = cells.slice(1).flatMap((c) => [...c.childNodes]);
  const parts = [body];
  if (media.some((n) => n.nodeType === 1)) parts.push(div('static-band-card-image', ...media));
  const inner = body.querySelector('a[href]');
  if (!inner) return div('static-band-card', ...parts);
  // card-as-link: the whole card is the link; the authored anchor is unwrapped after reading href
  const link = document.createElement('a');
  link.className = 'static-band-card';
  link.href = inner.href;
  link.target = '_blank';
  link.rel = 'noopener';
  inner.replaceWith(...inner.childNodes);
  const i = document.createElement('i');
  i.className = 'icon-external-link';
  i.setAttribute('aria-hidden', 'true');
  link.append(...parts, i);
  return link;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .static-band-inner')) return;
  const inner = document.createElement('div');
  inner.className = 'static-band-inner';
  const content = document.createElement('div');
  content.className = 'static-band-content';
  if (block.classList.contains('promos')) {
    const rows = [...block.querySelectorAll(':scope > div')]
      .filter((r) => r.textContent.trim() || r.querySelector('img, picture'));
    content.append(div('static-band-cards', ...rows.map(card)));
  } else {
    block.querySelectorAll(':scope > div > div').forEach((cell) => content.append(...cell.childNodes));
  }
  inner.append(content);
  block.replaceChildren(inner);
}
