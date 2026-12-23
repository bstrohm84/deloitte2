/**
 * ev-learn — "Learn more about" horizontal link list; under 768px the links fold into a
 * dropdown opened by a chevron toggle (live link-list v3).
 * Authored: one cell — a heading or paragraph title, then a list of links (several lists
 * and loose link paragraphs are merged in order). Title or links may be omitted; without a
 * title the links stay inline on mobile (`ev-learn-untitled`, live untitled link list).
 * Contract: design/components/ev-learn.json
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
  a.append(icon('external-link'));
}

/* presentational clones must not carry editor instrumentation (EW4) */
function stripInstrumentation(el) {
  [el, ...el.querySelectorAll('*')].forEach((n) => {
    [...n.attributes].forEach((attr) => {
      if (/^data-(aue|richtext|da|ue)/.test(attr.name) || attr.name === 'contenteditable') {
        n.removeAttribute(attr.name);
      }
    });
  });
  return el;
}

export default function decorate(block) {
  if (block.querySelector('.ev-learn-inner')) return;
  const els = [...block.querySelectorAll(':scope > div > div > *')];
  const lists = els.filter((e) => e.matches('ul, ol'));
  const looseLinks = els.filter((e) => !e.matches('ul, ol') && e.querySelector('a[href]'));
  const titles = els.filter((e) => !lists.includes(e) && !looseLinks.includes(e));

  const inner = div('ev-learn-inner');
  if (titles.length) inner.append(div('ev-learn-title', ...titles));
  // live: an untitled list stays inline under 768px (no dropdown)
  else block.classList.add('ev-learn-untitled');

  const list = div('ev-learn-list');
  lists.forEach((ul) => list.append(ul));
  looseLinks.forEach((p) => list.append(div('ev-learn-loose', p)));
  list.querySelectorAll('a[href]').forEach(markExternal);

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'ev-learn-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', titles.length ? titles[0].textContent : 'More links');
  const arrow = icon('chevron-down');
  toggle.append(arrow);
  const menu = document.createElement('ul');
  menu.className = 'ev-learn-menu';
  const more = div('ev-learn-more', toggle, menu);

  const setOpen = (open) => {
    if (open && !menu.children.length) {
      list.querySelectorAll('a[href]').forEach((a) => {
        const li = document.createElement('li');
        li.append(stripInstrumentation(a.cloneNode(true)));
        menu.append(li);
      });
    }
    menu.classList.toggle('ev-learn-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    arrow.className = open ? 'icon-chevron-up' : 'icon-chevron-down';
  };
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', (e) => {
    if (!block.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  inner.append(list, more);
  if (!list.querySelector('a[href]')) more.hidden = true;
  block.replaceChildren(inner);
}
