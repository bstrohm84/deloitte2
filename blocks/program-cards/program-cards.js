/**
 * program-cards — a grid of cards: image on top, title, description, an arrow link. A card
 * whose text holds a single link is a card-as-link (the whole card is the target). An optional
 * first row with one text cell and no picture is the band head.
 * Authored: one row per card — a picture cell (optional) and a text cell.
 * Variants: `boxed` (white box, shadow, green rule), `landing` (landing cards on grey),
 * `people` (contact card, green left rule).
 * Contract: design/components/program-cards.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

const SOCIAL = /linkedin\.com|twitter\.com|\/\/x\.com/;

// social icon links: the authored label moves into a screen-reader span (live sr-only text)
function decorateSocial(root, prefix) {
  root.querySelectorAll('a[href]').forEach((a) => {
    if (!SOCIAL.test(a.href) || a.querySelector(`.${prefix}-sr`)) return;
    const sr = document.createElement('span');
    sr.className = `${prefix}-sr`;
    sr.append(...a.childNodes);
    a.append(sr);
    a.classList.add(`${prefix}-social`);
  });
}

export default function decorate(block) {
  if (block.querySelector('.program-cards-list')) return;
  const rows = [...block.children];
  const list = document.createElement('ul');
  list.className = 'program-cards-list';
  const parts = [];
  rows.forEach((row, ri) => {
    const pic = row.querySelector('picture, img');
    if (ri === 0 && !pic && row.children.length === 1 && !row.querySelector('a')) {
      parts.push(div('program-cards-head', ...row.firstElementChild.childNodes));
      return;
    }
    const li = document.createElement('li');
    li.className = 'program-cards-card';
    const els = [];
    row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
    const media = els.filter((e) => e.matches('picture, img') || e.querySelector('picture, img'));
    const text = els.filter((e) => !media.includes(e));
    if (media.length) li.append(div('program-cards-image', ...media));
    const body = div('program-cards-body', ...text);
    li.append(body);
    const links = body.querySelectorAll('a[href]');
    if (links.length === 1 && block.classList.contains('link')) {
      const link = links[0];
      const a = document.createElement('a');
      a.className = 'program-cards-link';
      a.href = link.href;
      if (link.target) a.target = link.target;
      const holder = link.closest('p') || link;
      holder.classList.add('program-cards-cta');
      link.replaceWith(...link.childNodes);
      a.append(...li.childNodes);
      li.append(a);
    }
    list.append(li);
  });
  parts.push(list);
  block.replaceChildren(...parts);
  decorateSocial(block, 'program-cards');
}
