/**
 * svc-list — listing of service cards under a centred title and intro, on a grey band.
 * Each card is one link (card-as-link): title, description, "Find out more" affordance.
 * Contract: design/components/svc-list.json
 *
 * Authoring rows: a head row (heading + intro paragraphs), then one row per card:
 *   cell 1: heading, description paragraph(s), a paragraph holding the card link
 *   cell 2 (optional): variant word.
 *
 * @variants cell 2: green | plain | accessible-green | teal5 | blue10 | teal3 | green2
 *   (default green) — plain drops the left bar; the colour words recolour it (industries hub)
 * Block variants: banded (head + intro on a mint band above the grey card band),
 *   three-up (three cards per row from 1024px)
 * @ew-exempt metadata — the variant cell (cell 2) is never displayed
 */
const BARS = ['accessible-green', 'teal5', 'blue10', 'teal3', 'green2'];
const VARIANTS = ['green', 'plain', ...BARS];

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function wrapNode(node, className) {
  return div(className, node);
}

const variantOf = (cell) => {
  const word = cell.textContent.trim().toLowerCase();
  return VARIANTS.includes(word) && !cell.querySelector('a, h1, h2, h3, h4, h5, h6, picture')
    ? word : null;
};

function isExternal(href) {
  try {
    const url = new URL(href, window.location.href);
    if (url.hostname === window.location.hostname) return false;
    return !/(^|\.)deloitte\.com$/.test(url.hostname);
  } catch {
    return false;
  }
}

function buildCard(row) {
  let variant = 'green';
  const els = [];
  [...row.children].forEach((cell) => {
    const v = variantOf(cell);
    if (v) {
      variant = v;
      cell.remove();
      return;
    }
    els.push(...cell.children);
  });
  const heading = els.find((e) => e.matches('h2, h3, h4, h5, h6'));
  const linkPara = els.find((e) => e !== heading && e.querySelector('a[href]'));
  const link = (linkPara || heading || row).querySelector('a[href]');
  const desc = els.filter((e) => e !== heading && e !== linkPara);

  const li = document.createElement('li');
  li.className = 'svc-card';
  if (variant === 'green') li.classList.add('svc-card-green');
  if (BARS.includes(variant)) li.classList.add('svc-card-green', `svc-card-${variant}`);
  const a = document.createElement('a');
  a.className = 'svc-card-link';
  if (link) {
    a.href = link.getAttribute('href');
    link.removeAttribute('title');
    link.replaceWith(...link.childNodes);
  }
  const label = heading ? heading.textContent.trim() : '';
  if (link && isExternal(a.href)) {
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', `${label} opens in new window`);
  } else if (label) {
    a.setAttribute('aria-label', label);
  }
  if (heading) a.append(wrapNode(heading, 'svc-card-title'));
  a.append(div('svc-card-desc', ...desc));
  if (linkPara) a.append(wrapNode(linkPara, 'svc-card-more'));
  li.append(a);
  return li;
}

export default function decorate(block) {
  if (block.querySelector('.svc-list-grid')) return;
  const head = div('svc-list-head');
  const intro = div('svc-list-intro');
  const grid = document.createElement('ul');
  grid.className = 'svc-list-grid';
  grid.setAttribute('role', 'list');

  [...block.children].forEach((row) => {
    if (row.querySelector('a[href]')) {
      grid.append(buildCard(row));
      return;
    }
    // head row (and any leftover content): headings to the head, the rest to the intro
    [...row.querySelectorAll(':scope > div > *')].forEach((el) => {
      if (el.matches('h1, h2, h3, h4, h5, h6')) head.append(el);
      else intro.append(el);
    });
  });

  const inner = div('svc-list-inner');
  if (head.children.length) inner.append(head);
  if (intro.children.length) inner.append(intro);
  inner.append(grid);
  block.replaceChildren(inner);
}
