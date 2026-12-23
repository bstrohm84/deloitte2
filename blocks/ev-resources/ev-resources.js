/**
 * ev-resources — event resources band: the icon link list ("View future Dbriefs",
 * "Recent On-demand Dbriefs", FAQs) between top and bottom rules.
 * Authored rows, one per item: an image and a label paragraph (a link makes the whole item
 * a link). Items are classified by content: a row without a picture or a label is still
 * rendered with what it has. Rows with a heading become the band's heading.
 * Sibling compositions (classified by content, the archetype's rows never match them):
 *  - a row with a heading and text but no picture → speaker text above the list (live
 *    "Host: / Panelists:" text); without icon rows the empty ruled list still renders
 *  - a row with a picture and a heading → a "Get in touch" profile card (photo, name link,
 *    location, bio); the cards form a paged slider, the heading-only row is its title
 * Variants: `flush` — no empty accordion spacer above the list (live pages without the empty
 * accordion); `banded` — an empty grey band (live empty theme2-13 CTA) opens the band;
 * `three-up` — three profile cards per view above 1200px (live data-desktop-slides="3").
 * @ew-exempt slider pager "n / total" — generated chrome
 * Contract: design/components/ev-resources.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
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

function buildItem(els) {
  const li = document.createElement('li');
  li.className = 'ev-resources-item';
  const pictures = [];
  const labels = [];
  els.forEach((el) => {
    const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
    if (pic && !el.textContent.trim()) pictures.push(pic);
    else labels.push(el);
  });
  const link = els.map((e) => (e.matches('a') ? e : e.querySelector('a[href]'))).find(Boolean);
  let host = li;
  if (link) {
    const a = document.createElement('a');
    a.href = link.href;
    if (link.title) a.title = link.title;
    link.replaceWith(...link.childNodes);
    li.append(a);
    host = a;
  } else li.classList.add('ev-resources-item-static');
  pictures.forEach((pic) => host.append(div('ev-resources-icon', pic)));
  if (labels.length) host.append(div('ev-resources-label', ...labels));
  return li;
}

const HEADING = 'h1, h2, h3, h4, h5, h6';
const hasPicture = (e) => e.matches('picture, img') || !!e.querySelector('picture, img');

function icon(name) {
  const i = document.createElement('i');
  i.className = `icon-${name}`;
  i.setAttribute('aria-hidden', 'true');
  return i;
}

// profile card: photo | name heading, then the first paragraph (location) and the bio
function buildPerson(els) {
  const pictures = els.filter((e) => hasPicture(e) && !e.textContent.trim());
  const rest = els.filter((e) => !pictures.includes(e));
  const name = rest.filter((e) => e.matches(HEADING));
  const text = rest.filter((e) => !name.includes(e));
  const body = div('ev-resources-person-body', div('ev-resources-person-name', ...name));
  if (text.length) body.append(div('ev-resources-person-title', text[0]));
  if (text.length > 1) body.append(div('ev-resources-person-bio', ...text.slice(1)));
  const image = div('ev-resources-person-image');
  // live: the photo links to the profile too (the name link's href)
  const nameLink = body.querySelector('a[href]');
  let host = image;
  if (nameLink) {
    host = document.createElement('a');
    host.href = nameLink.href;
    image.append(host);
  }
  pictures.forEach((p) => host.append(p.matches('picture, img') ? p : p.querySelector('picture, img')));
  return div('ev-resources-person', image, body);
}

// live swiper: one card per view under 768px, two above; prev / "n / total" / next + scrollbar
function slider(people, threeUp) {
  const track = div('ev-resources-people-track', ...people);
  const viewport = div('ev-resources-people-viewport', track);
  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'ev-resources-people-prev';
  prev.setAttribute('aria-label', 'Previous slide');
  prev.append(icon('chevron-left'));
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'ev-resources-people-next';
  next.setAttribute('aria-label', 'Next slide');
  next.append(icon('chevron-right'));
  const current = document.createElement('span');
  const total = document.createElement('span');
  const fraction = document.createElement('span');
  fraction.className = 'ev-resources-people-fraction';
  fraction.append(current, ' / ', total);
  const thumb = div('ev-resources-people-thumb');
  const bar = div('ev-resources-people-bar', thumb);
  const nav = div('ev-resources-people-nav', bar, div('ev-resources-people-pager', prev, fraction, next));
  const wide = window.matchMedia('(width >= 768px)');
  const desktop = window.matchMedia('(width > 1200px)');
  const perView = () => {
    if (!wide.matches) return 1;
    return threeUp && desktop.matches ? 3 : 2;
  };
  let index = 0;
  const render = () => {
    const pages = Math.max(1, people.length - perView() + 1);
    index = Math.min(index, pages - 1);
    const offset = people[index] ? people[index].offsetLeft - people[0].offsetLeft : 0;
    track.style.transform = `translateX(${-offset}px)`;
    current.textContent = String(index + 1);
    total.textContent = String(pages);
    prev.disabled = index === 0;
    next.disabled = index === pages - 1;
    thumb.style.width = `${100 / pages}%`;
    thumb.style.marginLeft = `${(100 / pages) * index}%`;
    nav.hidden = pages < 2;
  };
  prev.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    render();
  });
  next.addEventListener('click', () => {
    index += 1;
    render();
  });
  wide.addEventListener('change', render);
  if (threeUp) desktop.addEventListener('change', render);
  requestAnimationFrame(render);
  return [viewport, nav, render];
}

export default function decorate(block) {
  if (block.querySelector('.ev-resources-list')) return;
  const head = [];
  const text = [];
  const people = [];
  const list = document.createElement('ul');
  list.className = 'ev-resources-list';
  [...block.children].forEach((row) => {
    const els = elementsOf(row);
    if (!els.length) return;
    if (els.every((e) => e.matches(HEADING))) {
      head.push(...els);
      return;
    }
    const pictured = els.some(hasPicture);
    const headed = els.some((e) => e.matches(HEADING));
    if (pictured && headed) {
      people.push(buildPerson(els));
      return;
    }
    if (!pictured && headed) {
      text.push(...els);
      return;
    }
    list.append(buildItem(els));
  });
  const parts = [];
  if (text.length) parts.push(div('ev-resources-text', ...text));
  else if (!block.classList.contains('flush')) parts.push(div('ev-resources-accordion'));
  if (people.length) {
    const promo = div('ev-resources-promo', div('ev-resources-people-head', ...head));
    const [viewport, nav, render] = slider(people, block.classList.contains('three-up'));
    promo.append(viewport, nav);
    promo.classList.add('ev-resources-people');
    parts.push(promo);
    block.classList.add('ev-resources-has-people');
    render();
  } else {
    parts.push(div('ev-resources-promo'));
    if (head.length) parts.push(div('ev-resources-title', ...head));
  }
  if (list.children.length || text.length) {
    const icons = div('ev-resources-icons', div('ev-resources-wrap', list));
    if (!list.children.length) icons.classList.add('ev-resources-icons-empty');
    parts.push(icons);
  }
  block.replaceChildren(...parts);
}
