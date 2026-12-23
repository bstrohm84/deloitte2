/**
 * landing-people — profile promos (live carousel-scrollbar profile-promo / promo-container
 * multiple-profile-people): photo, linked name, role, optional bio and a LinkedIn icon link.
 * Default layout: a scrollbar carousel showing three profiles (alliances leaders). Variant
 * `centered`: a centred row of large profiles under a centred head (about: US leaders).
 * Authored rows, classified by content:
 *   - a row without a picture = the head (eyebrow / title headings)
 *   - a row with a picture = a profile: the picture, then the name heading (linked to the
 *     profile page or plain), the role paragraph, bio paragraph(s), the LinkedIn link paragraph
 * Contract: design/components/landing-people.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function el(tag, attrs = {}, ...children) {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  n.append(...children);
  return n;
}

function buildProfile(row) {
  const els = [];
  row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
  const isPic = (e) => e.matches('picture, img') || e.querySelector('picture, img');
  const pic = els.find(isPic);
  const name = els.find((e) => e.matches('h1, h2, h3, h4, h5, h6'));
  const social = els.find((e) => !isPic(e) && e !== name
    && /linkedin\.com/i.test(e.querySelector('a')?.getAttribute('href') || ''));
  const paras = els.filter((e) => e !== pic && e !== name && e !== social);
  const card = div('landing-people-card');
  const nameLink = name ? name.querySelector('a') : null;
  if (pic && nameLink) {
    // the photo links to the profile too (live profile promo: image link labelled by its alt)
    const a = el('a', { href: nameLink.href, class: 'landing-people-photo-link' }, pic);
    card.append(div('landing-people-photo', a));
  } else if (pic) card.append(div('landing-people-photo', pic));
  const body = div('landing-people-body');
  if (name) body.append(div('landing-people-name', name));
  paras.forEach((p, i) => body.append(div(i === 0 ? 'landing-people-role' : 'landing-people-bio', p)));
  if (social) {
    const a = social.querySelector('a');
    a.className = 'landing-people-linkedin icon-linkedin';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    // the authored label stays as the link's screen-reader text (live: aria-label)
    a.setAttribute('aria-label', a.textContent.trim());
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.append(...a.childNodes);
    a.append(sr);
    body.append(div('landing-people-social', social));
  }
  card.append(body);
  const li = el('li', { class: 'landing-people-item' }, card);
  return li;
}

function carousel(block, viewport, track, items) {
  const per = () => (window.innerWidth >= 1024 ? 3 : 1);
  const bar = div('landing-people-bar');
  const drag = div('landing-people-drag');
  bar.append(drag);
  const current = el('span', { class: 'landing-people-current' }, '1');
  const total = el('span', { class: 'landing-people-total' }, '1');
  const prev = el('button', { type: 'button', class: 'landing-people-prev', 'aria-label': 'Previous slide' }, el('i', { class: 'icon-chevron-left', 'aria-hidden': 'true' }));
  const next = el('button', { type: 'button', class: 'landing-people-next', 'aria-label': 'Next slide' }, el('i', { class: 'icon-chevron-right', 'aria-hidden': 'true' }));
  const controls = div(
    'landing-people-controls',
    bar,
    div('landing-people-nav', prev, div('landing-people-count', current, el('span', {}, ' / '), total), next),
  );
  block.querySelector('.landing-people-inner').append(controls);
  let page = 0;
  const render = () => {
    const n = per();
    const pages = Math.max(1, items.length - n + 1);
    page = Math.min(page, pages - 1);
    const step = items[0] ? items[0].getBoundingClientRect().width : 0;
    track.style.transform = `translateX(${-page * step}px)`;
    current.textContent = String(page + 1);
    total.textContent = String(pages);
    drag.style.width = `${Math.min(100, (n / items.length) * 100)}%`;
    drag.style.transform = `translateX(${(page * 100) / Math.max(1, n)}%)`;
    prev.disabled = page === 0;
    next.disabled = page >= pages - 1;
  };
  prev.addEventListener('click', () => {
    page = Math.max(0, page - 1);
    render();
  });
  next.addEventListener('click', () => {
    page += 1;
    render();
  });
  window.addEventListener('resize', render);
  render();
}

export default function decorate(block) {
  if (block.querySelector('.landing-people-list')) return;
  const head = div('landing-people-head');
  const list = el('ul', { class: 'landing-people-list' });
  [...block.children].forEach((row) => {
    if (row.querySelector('picture, img')) list.append(buildProfile(row));
    else {
      row.querySelectorAll(':scope > div').forEach((cell) => {
        const hs = [...cell.children];
        hs.forEach((e) => {
          const isLast = e === hs[hs.length - 1];
          head.append(div(isLast ? 'landing-people-title' : 'landing-people-eyebrow', e));
        });
      });
    }
  });
  const viewport = div('landing-people-viewport', list);
  const inner = div('landing-people-inner');
  if (head.children.length) inner.append(head);
  inner.append(viewport);
  block.replaceChildren(inner);
  if (!block.classList.contains('centered')) {
    carousel(block, viewport, list, [...list.children]);
  }
}
