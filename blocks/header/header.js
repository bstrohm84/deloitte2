/**
 * header — the deloitte.com chrome: mega menus, search, site selector, mobile drawer.
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const isDesktop = window.matchMedia('(width >= 1024px)');
const FEATURE_MAX_LINKS = 12;

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v);
  });
  node.append(...children);
  return node;
}

const icon = (name) => el('i', { class: `icon-${name}`, 'aria-hidden': 'true' });
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const ownLink = (li) => li.querySelector(':scope > a, :scope > p > a');
const ownList = (li) => li.querySelector(':scope > ul');

function isExternal(a) {
  try {
    const { hostname, protocol } = new URL(a.href);
    if (!protocol.startsWith('http')) return false;
    return hostname !== window.location.hostname && hostname !== 'www.deloitte.com';
  } catch {
    return false;
  }
}

function markExternal(scope) {
  scope.querySelectorAll('a[href]').forEach((a) => {
    if (isExternal(a) && !a.querySelector('.icon-external-link')) {
      a.append(' ', icon('external-link'));
    }
  });
}

/* unwrap the <p> the pipeline puts around a list item's link (#98) */
function normalizeList(ul) {
  ul.querySelectorAll('li > p').forEach((p) => {
    if (p.querySelector('a')) p.replaceWith(...p.childNodes);
  });
  return ul;
}

function classify(fragment) {
  const sections = [...fragment.querySelectorAll(':scope > .section, :scope > div')];
  const roles = {};
  sections.forEach((s) => {
    const lists = s.querySelectorAll('ul');
    if (!roles.tools && s.querySelector('a[href*="search-results"]')) roles.tools = s;
    else if (!roles.features && s.querySelector('h2, h3, h4')) roles.features = s;
    else if (!roles.nav && s.querySelector('ul li ul')) roles.nav = s;
    else if (!roles.selector && lists.length >= 2) roles.selector = s;
    else if (!roles.brand && s.querySelector('picture, img')) roles.brand = s;
  });
  return roles;
}

/* ---------- features: one mega card per top item (h3 = the item's label) ---------- */
function buildFeatures(section) {
  const cards = {};
  if (!section) return cards;
  section.querySelectorAll('h2, h3, h4').forEach((h) => {
    const nodes = [];
    let n = h.nextElementSibling;
    while (n && !n.matches('h2, h3, h4')) {
      nodes.push(n);
      n = n.nextElementSibling;
    }
    const pic = nodes.map((x) => x.querySelector('picture, img')).find(Boolean);
    const linkP = nodes.find((x) => x.querySelector('a'));
    const typeP = nodes.find((x) => x !== linkP && !x.querySelector('picture, img, a'));
    const a = linkP && linkP.querySelector('a');
    if (!a) return;
    const title = el('h3', { class: 'mega-card-title' }, el('span', {}, a.textContent));
    const body = el('div', { class: 'mega-card-body' }, title);
    if (typeP) body.append(el('p', { class: 'mega-card-type' }, ...typeP.childNodes));
    const link = el('a', { href: a.href, 'aria-label': a.textContent });
    if (pic) link.append(el('div', { class: 'mega-card-image' }, pic.closest('picture') || pic));
    link.append(body);
    cards[slug(h.textContent)] = el('div', { class: 'mega-feature' }, el('div', { class: 'mega-card' }, link));
  });
  return cards;
}

/* ---------- desktop mega menu: tabs + panels from the authored tree ---------- */
function buildMega(topLi, topLabel, feature) {
  const tabs = el('ul');
  const panels = el('div', { class: 'mega-sections' });
  const children = ownList(topLi) ? [...ownList(topLi).children] : [];
  children.forEach((li) => {
    const a = ownLink(li);
    const sub = ownList(li);
    const label = a ? a.textContent.trim() : li.textContent.trim();
    const id = `mega-${slug(topLabel)}-${slug(label)}`;
    const tab = el('li');
    if (a) tab.append(a);
    if (a && sub) {
      a.dataset.href = a.getAttribute('href');
      a.setAttribute('href', '#');
      a.setAttribute('aria-controls', id);
      tab.append(icon('angle-right'));
    }
    tabs.append(tab);
    const nav = el('nav', { 'aria-label': label });
    if (sub) {
      sub.setAttribute('role', 'list');
      sub.querySelectorAll(':scope > li').forEach((x) => {
        const xa = ownLink(x);
        if (xa && ownList(x)) xa.classList.add('has-levels');
      });
      nav.append(sub);
    }
    const panel = el('section', { class: 'mega-section', id, role: 'tabpanel' }, nav);
    if (feature) {
      const f = feature.cloneNode(true);
      if (sub && sub.children.length > FEATURE_MAX_LINKS) f.hidden = true;
      panel.append(f);
    }
    panels.append(panel);
  });
  const mega = el('div', { class: feature ? 'mega mega-wide' : 'mega' });
  mega.append(el('div', { class: 'mega-inner' }, el('nav', { class: 'mega-tabs' }, tabs), panels));
  return mega;
}

/* ---------- mobile drawer: one level visible at a time (presentational copy) ---------- */
function buildLevel(items, backLabel, titleLink) {
  const level = el('ul', { class: 'drawer-level' });
  const back = el('a', { href: '#' }, icon('chevron-left'), ` ${backLabel}`);
  level.append(el('li', { class: 'drawer-back' }, back));
  if (titleLink) level.append(el('li', { class: 'drawer-title' }, titleLink));
  items.forEach((li) => level.append(li));
  return level;
}

function buildDrawerItem(li, parentLabel) {
  const a = ownLink(li);
  const sub = ownList(li);
  if (!a) return el('li', {}, li.textContent.trim());
  const label = a.textContent.trim();
  if (!sub) {
    const leaf = el('a', { href: a.href }, label);
    return el('li', {}, leaf);
  }
  const trigger = el('a', { class: 'has-levels', href: '#', 'aria-expanded': 'false' });
  trigger.append(`${label} `, icon('chevron-right'));
  const items = [...sub.children].map((x) => buildDrawerItem(x, label));
  const title = el('a', { href: a.dataset.href || a.href }, label);
  return el('li', {}, trigger, buildLevel(items, parentLabel, title));
}

/* ---------- tools: search, site selector, connect, My Deloitte, burger ---------- */
function buildSearch(tools) {
  const a = tools && tools.querySelector('a[href*="search-results"]');
  if (!a) return null;
  const placeholderP = [...tools.querySelectorAll('p')].find((p) => !p.querySelector('a'));
  const label = el('span', { class: 'site-header-search-label', title: a.textContent });
  label.textContent = a.textContent;
  const inner = el('span', { class: 'site-header-search-inner' }, icon('search'), label);
  const btn = el('button', { type: 'button', 'aria-label': 'Search' }, inner);
  const input = el('input', {
    class: 'site-search-input', type: 'text', name: 'qr', autocomplete: 'off',
  });
  if (placeholderP) input.placeholder = placeholderP.textContent.trim();
  const url = new URL(a.href);
  const form = el('form', {
    class: 'site-search-form', action: url.pathname, method: 'get', role: 'search',
  }, icon('search'), input);
  const close = el('button', { class: 'site-search-close', type: 'button' });
  close.append(el('span', {}, 'Close'), icon('remove'));
  const panel = el('div', { class: 'site-search' }, form, close);
  return el('li', { class: 'site-header-action site-header-search' }, btn, panel);
}

function buildSelector(section) {
  if (!section) return null;
  const ps = [...section.querySelectorAll('p')].filter((p) => !p.closest('li'));
  const lists = [...section.querySelectorAll('ul')].map(normalizeList);
  const [labelP, titleP, infoP] = ps;
  const current = lists.length > 1 ? lists[0] : null;
  const list = lists[lists.length - 1];
  const labelText = labelP ? labelP.textContent.trim() : '';
  const trigger = el('button', {
    type: 'button',
    'aria-label': 'site selector',
    'aria-expanded': 'false',
    'aria-controls': 'site-selector',
  }, icon('global'), el('span', {}, labelText), icon('chevron-down'));
  const back = el('a', { class: 'site-selector-back', href: '#', 'aria-label': 'Main Menu' });
  back.append(icon('chevron-left'), ' Main Menu');
  const close = el('button', { class: 'site-selector-close', type: 'button', 'aria-label': 'Close' });
  close.append(icon('remove'));
  const fixed = el('div', { class: 'site-selector-fixed' }, el('div', { class: 'site-selector-top' }, back, close));
  if (titleP) {
    titleP.className = 'site-selector-title';
    titleP.id = 'site-selector-title';
    fixed.append(titleP);
  }
  if (infoP) {
    infoP.className = 'site-selector-info';
    fixed.append(infoP);
  }
  const input = el('input', {
    class: 'site-selector-input',
    'aria-label': 'search_location',
    title: 'search_location',
    placeholder: 'Type location',
  });
  const clear = el('button', { class: 'site-selector-clear', type: 'button' }, 'Clear');
  fixed.append(el('div', { class: 'site-selector-search' }, icon('search'), input, clear));
  if (current) {
    current.className = 'site-selector-current';
    current.querySelectorAll('li').forEach((li) => li.classList.add('is-selected'));
    fixed.append(current);
  }
  const scroll = el('div', { class: 'site-selector-scroll' });
  scroll.append(el('p', { class: 'site-selector-empty' }, 'No results found'));
  if (list) {
    list.className = 'site-selector-list';
    scroll.append(list);
  }
  const dialog = el('div', {
    class: 'site-selector',
    id: 'site-selector',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': 'site-selector-title',
  }, fixed, scroll);
  const li = el('li', { class: 'site-header-action site-header-locale' }, trigger, dialog);
  li.append(el('div', { class: 'site-selector-overlay' }));
  return { li, labelText };
}

function iconLink(a, cls, glyph) {
  const label = a.textContent.trim();
  a.className = 'site-header-icon-link';
  a.setAttribute('aria-label', label);
  a.title = label;
  a.replaceChildren(icon(glyph));
  return el('li', { class: `site-header-action ${cls}` }, a);
}

/* ---------- behaviour (header contract: click mega, tabs, search, selector, drawer) ---------- */
function wire(header) {
  const root = document.documentElement;
  const reflow = (n) => (n ? n.offsetWidth : 0);
  const items = [...header.querySelectorAll('.site-header-nav-item')];
  const trigger = (li) => li.querySelector('.site-header-nav-link');
  const closeMega = () => {
    items.forEach((li) => {
      li.classList.remove('active');
      trigger(li).setAttribute('aria-expanded', 'false');
    });
    header.classList.remove('menu-open');
  };
  items.forEach((li) => {
    const link = trigger(li);
    const mega = li.querySelector('.mega');
    const tabs = [...li.querySelectorAll('.mega-tabs li')];
    const panels = [...li.querySelectorAll('.mega-section')];
    const show = (k) => {
      tabs.forEach((t, j) => t.classList.toggle('active', j === k));
      panels.forEach((s, j) => s.classList.toggle('show-content', j === k));
    };
    tabs.forEach((t, k) => {
      const a = t.querySelector('a');
      if (!a || !a.hasAttribute('aria-controls')) return;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        show(k);
      });
      a.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab' || e.shiftKey || !t.classList.contains('active')) return;
        const first = panels[k] && panels[k].querySelector('a[href]');
        if (first) {
          e.preventDefault();
          first.focus();
        }
      });
    });
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const open = !li.classList.contains('active');
      closeMega();
      if (!open) return;
      li.classList.add('active');
      link.setAttribute('aria-expanded', 'true');
      header.classList.add('menu-open');
      reflow(mega);
      show(0);
    });
  });

  const searchLi = header.querySelector('.site-header-search');
  const searchPanel = searchLi && searchLi.querySelector('.site-search');
  const closeSearch = () => {
    if (searchPanel) searchPanel.classList.remove('is-shown', 'is-in');
  };
  if (searchPanel) {
    searchLi.querySelector(':scope > button').addEventListener('click', () => {
      closeMega();
      searchPanel.classList.add('is-shown');
      reflow(searchPanel);
      searchPanel.classList.add('is-in');
      searchPanel.querySelector('input').focus();
    });
    searchPanel.querySelector('.site-search-close').addEventListener('click', closeSearch);
  }

  const selector = header.querySelector('.site-selector');
  const overlay = header.querySelector('.site-selector-overlay');
  const selTrigger = header.querySelector('.site-header-locale > button');
  const selectorOpen = () => !!selector && selector.classList.contains('is-shown');
  const closeSelector = () => {
    if (!selectorOpen()) return false;
    [selector, overlay].forEach((n) => n && n.classList.remove('is-shown', 'is-in'));
    selTrigger.setAttribute('aria-expanded', 'false');
    return true;
  };
  const openSelector = () => {
    if (closeSelector()) return;
    closeMega();
    [selector, overlay].forEach((n) => n && n.classList.add('is-shown'));
    reflow(selector);
    [selector, overlay].forEach((n) => n && n.classList.add('is-in'));
    selTrigger.setAttribute('aria-expanded', 'true');
  };
  if (selector && selTrigger) {
    selTrigger.addEventListener('click', openSelector);
    header.querySelectorAll('.drawer-locale').forEach((b) => b.addEventListener('click', openSelector));
    selector.querySelector('.site-selector-close').addEventListener('click', () => {
      closeSelector();
      selTrigger.focus();
    });
    selector.querySelector('.site-selector-back').addEventListener('click', (e) => {
      e.preventDefault();
      closeSelector();
    });
    if (overlay) overlay.addEventListener('click', closeSelector);
    const field = selector.querySelector('.site-selector-input');
    const rows = [...selector.querySelectorAll('.site-selector-list li')];
    field.addEventListener('input', () => {
      const q = field.value.trim().toLowerCase();
      let shown = 0;
      rows.forEach((r) => {
        const hit = !q || r.textContent.toLowerCase().includes(q);
        r.classList.toggle('is-hidden', !hit);
        shown += hit ? 1 : 0;
      });
      selector.classList.toggle('is-empty', shown === 0);
    });
    selector.querySelector('.site-selector-clear').addEventListener('click', () => {
      field.value = '';
      field.dispatchEvent(new Event('input'));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const li = items.find((x) => x.classList.contains('active'));
    if (li) {
      closeMega();
      trigger(li).focus();
    }
    if (closeSelector()) selTrigger.focus();
    closeSearch();
  });
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) closeMega();
  });

  const burger = header.querySelector('.site-header-menu-btn');
  const nav = header.querySelector('.site-header-nav');
  const closeDrawer = () => {
    header.classList.remove('is-drawer-open', 'is-drawer-in');
    root.classList.remove('has-drawer-open');
    header.querySelectorAll('.site-header-drawer li.is-open').forEach((li) => {
      li.classList.remove('is-open');
      li.firstElementChild.setAttribute('aria-expanded', 'false');
    });
    burger.setAttribute('aria-expanded', 'false');
  };
  if (burger && nav) {
    burger.addEventListener('click', () => {
      if (header.classList.contains('is-drawer-open')) {
        closeDrawer();
        return;
      }
      header.classList.add('is-drawer-open');
      root.classList.add('has-drawer-open');
      reflow(nav);
      header.classList.add('is-drawer-in');
      burger.setAttribute('aria-expanded', 'true');
      const first = nav.querySelector('.site-header-drawer > li > a');
      if (first) first.focus();
    });
    isDesktop.addEventListener('change', () => closeDrawer());
  }
  header.querySelectorAll('.site-header-drawer a.has-levels').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      a.parentElement.classList.add('is-open');
      a.setAttribute('aria-expanded', 'true');
    });
  });
  header.querySelectorAll('.site-header-drawer .drawer-back a').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const li = a.closest('li.is-open');
      if (li) {
        li.classList.remove('is-open');
        li.firstElementChild.setAttribute('aria-expanded', 'false');
        li.firstElementChild.focus();
      }
    });
  });
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  if (document.body.classList.contains('insights')) {
    const { default: decorateInsights } = await import('./header-insights.js');
    await decorateInsights(block, fragment);
    return;
  }

  const roles = classify(fragment);
  const header = el('div', { class: 'site-header', id: 'header' });
  const bar = el('div', { class: 'site-header-bar' });
  const left = el('div', { class: 'site-header-left' });

  const brandLink = roles.brand && roles.brand.querySelector('a');
  if (brandLink) {
    brandLink.className = 'site-header-logo';
    brandLink.setAttribute('aria-label', 'Deloitte');
    const img = brandLink.querySelector('img');
    if (img) {
      img.alt = '';
      img.title = 'Deloitte';
      img.loading = 'eager';
    }
    left.append(brandLink);
  }

  const nav = el('nav', { class: 'site-header-nav', id: 'nav', 'aria-label': 'header navigation' });
  const desktop = el('ul', { class: 'site-header-menu-desktop' });
  const drawer = el('ul', { class: 'site-header-drawer' });
  const features = buildFeatures(roles.features);
  const tree = roles.nav && normalizeList(roles.nav.querySelector('ul'));
  if (tree) {
    [...tree.children].forEach((li) => {
      const a = ownLink(li);
      if (!a) return;
      const label = a.textContent.trim();
      // the drawer is a presentational copy of the authored tree (EW4: no editor indices)
      drawer.append(buildDrawerItem(li.cloneNode(true), 'Main menu'));
      a.dataset.href = a.getAttribute('href');
      a.className = 'site-header-nav-link';
      a.setAttribute('href', '#');
      a.setAttribute('aria-expanded', 'false');
      a.append(' ', icon('chevron-down'));
      const item = el('li', { class: 'site-header-nav-item' }, a);
      item.append(buildMega(li, label, features[slug(label)]));
      desktop.append(item);
    });
  }
  drawer.querySelectorAll('[data-prose-index]').forEach((n) => n.removeAttribute('data-prose-index'));
  nav.append(desktop, drawer);

  const actions = el('ul', { class: 'site-header-actions' });
  const search = buildSearch(roles.tools);
  if (search) actions.append(search);
  const selector = buildSelector(roles.selector);
  if (selector) actions.append(selector.li);
  const toolLinks = roles.tools ? [...roles.tools.querySelectorAll('p > a, p > strong > a')] : [];
  const connect = toolLinks.find((a) => /contact/.test(a.href));
  const login = toolLinks.find((a) => /my\.deloitte/.test(a.href));
  const drawerActions = el('ul', { class: 'site-header-drawer-actions' });
  if (selector) {
    const b = el('button', { type: 'button', class: 'drawer-locale', 'aria-label': 'Language selector' });
    b.append(icon('global'), ' ', el('span', {}, selector.labelText));
    drawerActions.append(el('li', {}, b));
  }
  if (connect) {
    const label = connect.textContent.trim();
    const copy = el('a', { href: connect.href, 'aria-label': label });
    copy.append(icon('contact-form'), ' ', el('span', {}, label));
    drawerActions.append(el('li', {}, copy));
    actions.append(iconLink(connect, 'site-header-connect', 'contact-form'));
  }
  if (login) {
    const li = iconLink(login, 'site-header-login', 'profile-outline');
    const menu = roles.tools.querySelector('ul');
    if (menu) {
      menu.className = 'profile-menu';
      menu.setAttribute('role', 'menu');
      li.append(menu);
    }
    actions.append(li);
  }
  nav.append(drawerActions);
  const burger = el('button', {
    class: 'site-header-menu-btn', type: 'button', 'aria-label': 'menu', 'aria-expanded': 'false',
  }, icon('navicon'));
  actions.append(el('li', { class: 'site-header-action site-header-menu' }, burger));

  markExternal(nav);
  left.append(nav);
  bar.append(left, actions);
  header.append(bar);

  const main = document.querySelector('main');
  if (main && !main.id) main.id = 'main';
  const skip = el('a', { class: 'skip-link', href: '#main', 'aria-label': 'Skip to main content' });
  skip.textContent = 'Skip to main content';
  block.replaceChildren(skip, header);
  wire(header);
}
