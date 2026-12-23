/**
 * off-filter — office locator region filter bar: tabs at >= 1024 px, a dropdown button below.
 * Clicking a tab shows only the off-country blocks carrying that region variant ("All" shows
 * every country). The bar sticks under the fixed header while the countries scroll (live
 * filter-v2 `.sticky`). Also mounts the page's back-to-top button before the footer.
 * Contract: design/components/off-filter.json
 *
 * Authoring: one row, one cell holding a list — one item per tab label. The first item is
 * the "show all" tab; every other label filters on its lower-cased letters
 * ("North America" -> off-country (northamerica)).
 *
 * @ew-exempt derived — the dropdown button label is a presentational copy of the active tab
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

const keyOf = (text) => text.toLowerCase().replace(/[^a-z]/g, '');

function stripInstrumentation(el) {
  [el, ...el.querySelectorAll('*')].forEach((n) => {
    [...n.attributes].forEach((a) => {
      if (a.name.startsWith('data-')) n.removeAttribute(a.name);
    });
  });
  return el;
}

function backToTop() {
  if (document.querySelector('.off-filter-top')) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Click here to go back to top');
  btn.title = 'Click here to go back to top';
  const wrap = div('off-filter-top', btn);
  const footer = document.querySelector('body > footer');
  if (footer) footer.before(wrap);
  else document.body.append(wrap);
  let queued = false;
  const update = () => {
    const on = window.scrollY >= window.innerHeight
      && window.scrollY + window.innerHeight < document.body.offsetHeight - 500;
    btn.classList.toggle('back-to-top-active', on);
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const first = document.querySelector('a[href], button:not([disabled])');
    if (first) first.focus({ preventScroll: true });
  });
}

export default function decorate(block) {
  if (block.querySelector('.off-filter-nav')) return;
  const items = [...block.querySelectorAll('li')];
  const list = items[0] ? items[0].parentElement : document.createElement('ul');
  list.setAttribute('role', 'tablist');
  const tabs = items.map((li, i) => {
    li.setAttribute('role', 'presentation');
    const a = document.createElement('a');
    a.setAttribute('role', 'tab');
    // live tabs are javascript:void(0) links (the click is handled, never followed)
    // eslint-disable-next-line no-script-url
    a.setAttribute('href', 'javascript:void(0)');
    a.dataset.filter = i === 0 ? 'all' : keyOf(li.textContent);
    const span = document.createElement('span');
    span.append(...li.childNodes);
    a.append(span);
    li.append(a);
    return a;
  });

  const label = document.createElement('span');
  label.className = 'off-filter-label';
  const arrow = document.createElement('span');
  arrow.className = 'off-filter-arrow';
  arrow.innerHTML = '<i class="icon-angle-up" aria-hidden="true"></i>';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'off-filter-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.append(label, arrow);

  const nav = document.createElement('nav');
  nav.className = 'off-filter-nav';
  nav.setAttribute('aria-label', 'Filter offices by region');
  nav.append(toggle, div('off-filter-tabs', list));
  block.replaceChildren(div('off-filter-inner', nav));

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  const select = (tab, close = true) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    const f = tab.dataset.filter;
    document.querySelectorAll('main .off-country').forEach((c) => {
      const host = c.parentElement || c;
      host.hidden = f !== 'all' && !c.classList.contains(f);
    });
    const copy = stripInstrumentation(tab.firstElementChild.cloneNode(true));
    label.replaceChildren(...copy.childNodes);
    toggle.setAttribute('aria-label', label.textContent);
    if (close) setOpen(false);
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', (e) => {
      e.preventDefault();
      select(t);
    });
    t.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select(t);
        return;
      }
      const d = {
        ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1,
      }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus();
      select(n);
    });
  });
  if (tabs.length) select(tabs[0], false);
  backToTop();
}
