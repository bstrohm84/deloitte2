/**
 * promo-cards — curated article cards (title, description, type/read-time meta, image).
 * Contract: design/components/promo-cards.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function pictureOf(el) {
  return el.matches('picture, img') ? el.closest('picture') || el : el.querySelector('picture, img');
}

function flatten(row) {
  // every authored element of the row in document order, cells dissolved (DA flattening safe)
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

function buildCard(row) {
  const els = flatten(row);
  const hIdx = els.findIndex((e) => e.matches('h2, h3, h4, h5, h6'));
  if (hIdx < 0) return null;
  const heading = els[hIdx];
  const link = heading.querySelector('a') || els.slice(hIdx).map((e) => e.querySelector('a')).find(Boolean);
  const before = els.slice(0, hIdx);
  const after = els.slice(hIdx + 1);
  const firstPic = after.findIndex((e) => pictureOf(e));
  const textEls = firstPic < 0 ? after : after.slice(0, firstPic);
  const mediaEls = firstPic < 0 ? [] : after.slice(firstPic);

  const href = link ? link.href : null;
  const a = document.createElement('a');
  if (href) a.href = href;
  a.setAttribute('aria-label', heading.textContent.trim());
  if (link) link.replaceWith(...link.childNodes);

  before.forEach((e) => {
    if (pictureOf(e)) a.append(div('promo-card-brand', e));
  });
  a.append(div('promo-card-title', heading));
  const [desc, ...meta] = textEls;
  if (desc) a.append(div('promo-card-desc', desc));
  if (meta.length) {
    const m = div('promo-card-meta');
    meta.forEach((e, i) => {
      if (i > 0) {
        const divider = document.createElement('span');
        divider.className = 'promo-card-divider';
        m.append(divider);
      }
      m.append(div(i === 0 ? 'promo-card-type' : 'promo-card-info', e));
    });
    a.append(m);
  }
  if (mediaEls.length) {
    const image = div('promo-card-image');
    const pics = mediaEls.filter((e) => pictureOf(e));
    const main = pics[pics.length - 1];
    const tagEls = mediaEls.filter((e) => e !== main);
    if (tagEls.length) image.append(div('promo-card-tag', ...tagEls));
    image.append(div('promo-card-picture', main));
    a.append(image);
  }
  const li = document.createElement('li');
  li.className = 'promo-card';
  li.append(a);
  return li;
}

export default function decorate(block) {
  if (block.querySelector('.promo-cards-list')) return;
  const rows = [...block.children];
  const list = document.createElement('ul');
  list.className = 'promo-cards-list';
  const head = [];
  rows.forEach((row) => {
    const hasPic = row.querySelector('picture, img');
    const headings = row.querySelectorAll('h1, h2, h3, h4, h5, h6');
    // a head row: one heading, or a title + subtitle headings (sponsorships), no link/text
    const isHead = !hasPic && headings.length >= 1 && headings.length <= 2
      && !row.querySelector('a') && row.querySelectorAll('p').length === 0;
    if (isHead) {
      head.push(...row.querySelectorAll('h1, h2, h3, h4, h5, h6'));
      return;
    }
    const card = buildCard(row);
    if (card) list.append(card);
  });
  const body = div('promo-cards-body');
  if (head.length) body.append(div('promo-cards-title', head[0]));
  if (head.length > 1) body.append(div('promo-cards-subtitle', ...head.slice(1)));
  body.append(list);
  block.replaceChildren(body);
}
