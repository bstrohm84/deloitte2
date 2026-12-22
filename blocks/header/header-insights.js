import { loadCSS } from '../../scripts/aem.js';

/*
 * Deloitte Insights (DI) header — the dark DI bar (burger drawer, logo, SPOTLIGHT/TOPICS/MORE,
 * search, For You). Rendered instead of the default header when <body> carries `insights`.
 * Nav fragment sections, by role: 1 brand logo link, 2 primary nav (nested lists),
 * 3 burger drawer (intro, h2 + list per group, logo link), 4 tools (Search, For You),
 * 5 For You panel content (h3 groups, image + h4 link + meta promos, h5 + list topics).
 */

const SEARCH_ACTION = 'https://www.deloitte.com/us/en/insights/searchresults.html';

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else if (v === true) node.setAttribute(k, '');
    else if (v !== false && v !== undefined) node.setAttribute(k, v);
  });
  node.append(...children);
  return node;
}

const icon = (name) => el('i', { class: `di-icon di-icon-${name}`, 'aria-hidden': 'true' });

/** the authored link of a list item (`<li><a>`, `<li><p><a>`, optionally inside strong) */
const linkOf = (li) => li.querySelector(
  ':scope > a, :scope > p > a, :scope > strong > a, :scope > p > strong > a',
);

/** moves the label nodes of a list item (text or a <p>) into target, leaving nested lists */
function moveLabel(li, target) {
  const p = li.querySelector(':scope > p');
  if (p) {
    target.append(...p.childNodes);
    p.remove();
    return;
  }
  [...li.childNodes]
    .filter((n) => !(n.nodeType === Node.ELEMENT_NODE && n.matches('ul, ol')))
    .forEach((n) => target.append(n));
}

/** unwraps the authored link so it is a direct child of the item; returns it */
function hoistLink(li) {
  const a = linkOf(li);
  if (!a) return null;
  const wrapper = a.parentElement;
  li.prepend(a);
  if (wrapper !== li) {
    const outer = wrapper.parentElement === li ? wrapper : wrapper.parentElement;
    if (!outer.textContent.trim() && !outer.querySelector('img, picture')) outer.remove();
  }
  return a;
}

const isBold = (li) => !!li.querySelector(':scope > strong > a, :scope > p > strong > a');

const external = (a) => {
  try {
    const { hostname } = new URL(a.href, window.location.href);
    return !/(^|\.)deloitte\.com$/.test(hostname) || hostname === 'my.deloitte.com';
  } catch {
    return false;
  }
};

/** content wrapper of a fragment section (default content) */
const contentOf = (section) => (section
  ? section.querySelector(':scope > .default-content-wrapper') || section
  : null);

function decorateSubList(ul, itemClass, boldClass) {
  [...ul.children].forEach((li) => {
    const bold = isBold(li);
    const a = hoistLink(li);
    if (itemClass) li.classList.add(itemClass);
    if (bold && boldClass) {
      if (boldClass.startsWith('li:')) li.classList.add(boldClass.slice(3));
      else if (a) a.classList.add(boldClass);
    }
  });
}

/* ---------- brand ---------- */
function buildBrand(wrap) {
  const title = el('div', { class: 'di-header-title' });
  if (!wrap) return title;
  const a = wrap.querySelector('a');
  const pic = wrap.querySelector('picture, img');
  if (a && a.contains(pic)) title.append(a);
  else if (pic) title.append(pic);
  return title;
}

/* ---------- primary nav ---------- */
function buildNav(wrap) {
  const nav = el('div', { class: 'di-nav', role: 'navigation', 'aria-label': 'Primary menu' });
  const ul = wrap && wrap.querySelector(':scope > ul');
  if (!ul) return nav;
  ul.className = 'di-nav-list';
  [...ul.children].forEach((li, i) => {
    li.className = 'di-nav-item';
    const sub = li.querySelector(':scope > ul');
    if (!sub) {
      const a = hoistLink(li);
      if (a) a.className = 'di-nav-link';
      return;
    }
    const id = `di-submenu-${i}`;
    const btn = el('button', {
      class: 'di-nav-link', type: 'button', 'aria-expanded': 'false', 'aria-controls': id,
    });
    moveLabel(li, btn);
    btn.append(icon('chevron-down'));
    decorateSubList(sub, 'di-nav-sub-item', 'li:di-nav-sub-green');
    const panel = el('div', {
      class: 'di-nav-sub', id, role: 'region', hidden: true,
    }, sub);
    li.replaceChildren(btn, panel);
    btn.id = `${id}-btn`;
    panel.setAttribute('aria-labelledby', btn.id);
  });
  nav.append(ul);
  return nav;
}

/* ---------- burger drawer ---------- */
function buildDrawer(wrap) {
  const menu = el('div', {
    class: 'di-burger-menu',
    id: 'di-main-navigation',
    role: 'navigation',
    'aria-label': 'Main menu',
    hidden: true,
  });
  if (!wrap) return menu;
  let section = null;
  let subCount = 0;
  [...wrap.children].forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName)) {
      section = el('section', { class: 'di-burger-section' });
      node.className = 'di-burger-title';
      node.removeAttribute('id');
      section.append(node);
      menu.append(section);
    } else if (node.tagName === 'UL') {
      node.className = 'di-burger-list';
      let fyList = null;
      [...node.children].forEach((li) => {
        li.className = 'di-burger-item';
        const sub = li.querySelector(':scope > ul');
        if (sub) {
          subCount += 1;
          const id = `di-burger-sub-${subCount}`;
          const btn = el('button', {
            class: 'di-burger-trigger',
            type: 'button',
            id: `${id}-btn`,
            'aria-expanded': 'false',
            'aria-controls': id,
          });
          const label = el('span');
          moveLabel(li, label);
          btn.append(label, icon('chevron-down'));
          decorateSubList(sub, '', 'di-burger-home');
          li.replaceChildren(btn, el('div', {
            class: 'di-burger-sub', id, role: 'region', 'aria-labelledby': btn.id, hidden: true,
          }, sub));
        } else if (!hoistLink(li)) {
          // a text-only row opens the mobile For You dialog
          const btn = el('button', {
            class: 'di-burger-foryou',
            type: 'button',
            'aria-expanded': 'false',
            'aria-controls': 'di-for-you-mobile',
          });
          const label = el('span');
          moveLabel(li, label);
          btn.append(label, icon('chevron-right'));
          li.replaceChildren(btn);
          if (!fyList) fyList = el('ul', { class: 'di-burger-list di-burger-list-foryou' });
          fyList.append(li);
        }
      });
      (section || menu).append(node);
      if (fyList) (section || menu).append(fyList);
    } else if (node.querySelector('picture, img')) {
      const a = node.querySelector('a');
      if (a) {
        a.className = 'di-burger-logo';
        a.append(icon('arrow-right'));
        menu.append(a);
        node.remove();
      }
    } else if (node.tagName === 'P') {
      node.className = 'di-burger-intro';
      menu.append(node);
    }
  });
  return menu;
}

/* ---------- For You content ---------- */
function buildForYou(wrap, panel) {
  if (!wrap) return;
  let promo = null;
  let topics = null;
  let first = true;
  [...wrap.children].forEach((node) => {
    node.removeAttribute('id');
    const media = node.tagName === 'P' && node.querySelector('picture, img')
      && !node.textContent.trim();
    if (node.tagName === 'H3' || node.tagName === 'H2') {
      node.className = first ? 'di-fy-title di-fy-title-welcome' : 'di-fy-title di-fy-title-label';
      first = false;
      promo = null;
      topics = null;
      panel.append(node);
    } else if (media) {
      const img = el('div', { class: 'di-fy-promo-img' }, ...node.childNodes);
      node.remove();
      promo = { img, body: null, a: null };
    } else if (node.tagName === 'H4') {
      const a = node.querySelector('a');
      if (!promo || promo.body) promo = { img: null, body: null, a: null };
      node.className = 'di-fy-promo-title';
      const body = el('div', { class: 'di-fy-promo-body' });
      if (a) {
        a.replaceWith(...a.childNodes);
        a.className = promo.img ? 'di-fy-promo' : 'di-fy-promo di-fy-promo-text';
        if (external(a)) {
          a.target = '_blank';
          a.rel = 'noopener';
        }
        a.replaceChildren(...[promo.img, body].filter(Boolean));
        promo.a = a;
      }
      body.append(node);
      promo.body = body;
      panel.append(promo.a || el('div', { class: 'di-fy-promo' }, ...[promo.img, body]
        .filter(Boolean)));
    } else if (node.tagName === 'H5' || node.tagName === 'H6') {
      topics = el('aside', { class: 'di-fy-topics' }, node);
      promo = null;
      panel.append(topics);
    } else if (node.tagName === 'UL' && topics) {
      topics.append(node);
      topics = null;
    } else if (node.tagName === 'P' && promo && promo.body) {
      node.className = promo.img ? 'di-fy-promo-meta' : 'di-fy-promo-desc';
      promo.body.append(node);
    } else {
      if (node.tagName === 'P') node.className = 'di-fy-intro';
      panel.append(node);
    }
  });
}

/* ---------- behaviour ---------- */
function bindBehaviour(root, signal) {
  const panelOf = (btn) => root.querySelector(`#${btn.getAttribute('aria-controls')}`);
  const mobileForYou = root.querySelector('.di-foryou-m');
  const set = (btn, open) => {
    const panel = panelOf(btn);
    if (!panel) return;
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    const item = btn.closest('li');
    if (item && !btn.classList.contains('di-burger-trigger')) item.classList.toggle('active', open);
    if (btn.classList.contains('di-burger-btn')) {
      const i = btn.querySelector('i');
      if (i) i.className = `di-icon di-icon-${open ? 'remove' : 'navicon'}`;
      btn.setAttribute('aria-label', open ? 'Close main menu' : 'Open main menu');
      if (!open && mobileForYou) mobileForYou.hidden = true;
    }
    if (open && btn.classList.contains('di-search-btn')) {
      const input = panel.querySelector('input');
      if (input) input.focus();
    }
  };
  const topLevel = [...root.querySelectorAll(
    '.di-burger-btn, .di-nav-link[aria-controls], .di-foryou-btn, .di-search-btn',
  )];
  const closeAll = (except) => topLevel.forEach((b) => { if (b !== except) set(b, false); });
  const closeMobileForYou = () => {
    if (!mobileForYou) return;
    mobileForYou.hidden = true;
    const trig = root.querySelector('.di-burger-foryou');
    if (trig) {
      trig.setAttribute('aria-expanded', 'false');
      trig.focus();
    }
  };

  root.addEventListener('click', (e) => {
    const ctl = e.target.closest('button[aria-controls]');
    if (ctl && root.contains(ctl)) {
      if (ctl.classList.contains('di-burger-foryou')) {
        if (!mobileForYou) return;
        mobileForYou.hidden = false;
        ctl.setAttribute('aria-expanded', 'true');
        mobileForYou.querySelector('.di-foryou-close').focus();
        return;
      }
      const open = ctl.getAttribute('aria-expanded') !== 'true';
      if (topLevel.includes(ctl)) closeAll(ctl);
      set(ctl, open);
      return;
    }
    const close = e.target.closest('.di-foryou-close');
    if (close && mobileForYou && mobileForYou.contains(close)) {
      closeMobileForYou();
    } else if (close) {
      const fy = root.querySelector('.di-foryou-btn');
      set(fy, false);
      fy.focus();
    }
  }, { signal });

  root.querySelector('.di-skip').addEventListener('click', (e) => {
    const main = document.querySelector('main');
    if (!main) return;
    e.preventDefault();
    main.setAttribute('tabindex', '-1');
    main.focus();
  }, { signal });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (mobileForYou && !mobileForYou.hidden) {
      closeMobileForYou();
      return;
    }
    const open = topLevel.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (open) {
      closeAll();
      open.focus();
    }
  }, { signal });
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) closeAll();
  }, { signal });
}

/* ---------- tools ---------- */
function buildActions(wrap, fyPanel) {
  const actions = el('ul', { class: 'di-actions' });
  const items = wrap ? [...wrap.querySelectorAll(':scope > ul > li')] : [];
  const searchLi = items.find((li) => /search/i.test(li.textContent)) || items[0];
  const fyLi = items.find((li) => li !== searchLi);
  let fyLabel = null;

  if (searchLi) {
    const a = linkOf(searchLi);
    const label = el('span', { class: 'di-audible' });
    if (a) label.append(...a.childNodes);
    else moveLabel(searchLi, label);
    const btn = el('button', {
      class: 'di-search-btn',
      type: 'button',
      'aria-expanded': 'false',
      'aria-controls': 'di-search-page',
    }, icon('search'), label);
    const input = el('input', {
      type: 'search', name: 'qr', class: 'di-search-input', id: 'di-search-input',
    });
    const inputLabel = el('label', { class: 'di-audible', for: 'di-search-input' });
    inputLabel.append(...[...label.childNodes].map((n) => n.cloneNode(true)));
    const submit = el('button', { type: 'submit', class: 'di-search-submit' }, icon('search'));
    submit.append(el('span', { class: 'di-audible' }, ...[...label.childNodes]
      .map((n) => n.cloneNode(true))));
    const form = el('form', {
      class: 'di-search-form', action: a ? a.href : SEARCH_ACTION, method: 'get', role: 'search',
    }, inputLabel, input, submit);
    const page = el('div', { class: 'di-search-page', id: 'di-search-page', hidden: true }, form);
    actions.append(el('li', { class: 'di-actions-item di-actions-search' }, btn, page));
  }

  if (fyLi) {
    fyLabel = el('span');
    moveLabel(fyLi, fyLabel);
    const btn = el('button', {
      class: 'di-foryou-btn',
      type: 'button',
      'aria-expanded': 'false',
      'aria-controls': 'di-for-you-menu',
    }, el('span', { class: 'di-foryou-label' }, fyLabel, icon('chevron-down')));
    fyPanel.append(el('button', {
      class: 'di-foryou-close', type: 'button', 'aria-label': 'Close menu',
    }, icon('remove')));
    actions.append(el('li', { class: 'di-actions-item di-actions-foryou' }, btn, fyPanel));
  }
  return { actions, fyLabel };
}

/**
 * Decorates the DI header.
 * @param {Element} block the header block
 * @param {Element} fragment the loaded nav fragment (<main> of decorated sections)
 */
export default async function decorate(block, fragment) {
  await loadCSS(`${window.hlx.codeBasePath}/blocks/header/header-insights.css`);
  if (block.diAbort) block.diAbort.abort();
  const controller = new AbortController();
  block.diAbort = controller;
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')].map(contentOf);
  const [brandWrap, navWrap, drawerWrap, toolsWrap, fyWrap] = sections;
  fragment.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((h) => h.removeAttribute('id'));

  const fyPanel = el('div', { class: 'di-foryou-panel', id: 'di-for-you-menu', hidden: true });
  buildForYou(fyWrap, fyPanel);
  const fyContent = [...fyPanel.children].map((n) => n.cloneNode(true));
  const { actions, fyLabel } = buildActions(toolsWrap, fyPanel);

  const burgerBtn = el('button', {
    class: 'di-burger-btn',
    type: 'button',
    'aria-label': 'Open main menu',
    'aria-expanded': 'false',
    'aria-controls': 'di-main-navigation',
  }, icon('navicon'));
  const burger = el('div', { class: 'di-burger' }, burgerBtn, buildDrawer(drawerWrap));

  if (fyContent.length) {
    const mTitle = el('h2', { class: 'di-foryou-m-title', id: 'di-for-you-title' });
    if (fyLabel) mTitle.append(...[...fyLabel.childNodes].map((n) => n.cloneNode(true)));
    const mContent = el('div', { class: 'di-foryou-m-content' }, ...fyContent);
    // mobile: groups of image promos use the plain title, text-only groups the label title
    mContent.querySelectorAll('.di-fy-title-label').forEach((h) => {
      const next = h.nextElementSibling;
      if (next && next.matches('.di-fy-promo:not(.di-fy-promo-text)')) {
        h.classList.remove('di-fy-title-label');
      }
    });
    burger.append(el('div', {
      class: 'di-foryou-m',
      id: 'di-for-you-mobile',
      role: 'dialog',
      'aria-labelledby': mTitle.id,
      hidden: true,
    }, mTitle, el('button', {
      class: 'di-foryou-close', type: 'button', 'aria-label': 'Close menu',
    }, icon('remove')), mContent));
  }

  const left = el('div', { class: 'di-header-left' }, burger, buildBrand(brandWrap));
  const wrap = el('div', {
    class: 'di-header-wrap', role: 'navigation', 'aria-label': 'Deloitte Insights',
  }, left, buildNav(navWrap), actions);
  const root = el(
    'div',
    { class: 'di-header' },
    el('a', { class: 'di-skip', href: '#main' }, 'Skip to main content'),
    el('div', { class: 'di-header-bar', id: 'di-header' }, el('div', {
      class: 'di-header-container',
    }, wrap)),
  );

  block.replaceChildren(root);
  bindBehaviour(root, controller.signal);
}
