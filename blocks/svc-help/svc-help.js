/**
 * svc-help — "How else we can help": centred title over a row of arrow link cards on mint.
 * Contract: design/components/svc-help.json
 *
 * Authoring rows: a title row (heading), then one row per card: a heading holding the link.
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function buildCard(row) {
  const link = row.querySelector('a[href]');
  const heading = link.closest('h1, h2, h3, h4, h5, h6, p') || link;
  const li = document.createElement('li');
  li.className = 'svc-help-card';
  const a = document.createElement('a');
  a.href = link.getAttribute('href');
  a.setAttribute('aria-label', heading.textContent.trim());
  link.removeAttribute('title');
  link.replaceWith(...link.childNodes);
  a.append(div('svc-help-card-title', heading));
  li.append(a);
  return li;
}

export default function decorate(block) {
  if (block.querySelector('.svc-help-cards')) return;
  const title = div('svc-help-title');
  const cards = document.createElement('ul');
  cards.className = 'svc-help-cards';
  cards.setAttribute('role', 'list');
  [...block.children].forEach((row) => {
    if (row.querySelector('a[href]')) cards.append(buildCard(row));
    else title.append(...row.querySelectorAll(':scope > div > *'));
  });
  const inner = div('svc-help-inner');
  if (title.children.length) inner.append(title);
  inner.append(cards);
  block.replaceChildren(inner);
}
