import { loadCSS } from '../../scripts/aem.js';

/*
 * Deloitte Insights (DI) footer — dark DI footer bands plus the fixed "My Deloitte" subscribe
 * banner. Footer fragment sections, by role: about (first: text + social links), link columns
 * (heading + list), Deloitte column (logo link + paragraphs), legal list, subscribe banner
 * (heading, subtitle, then text / link paragraph pairs).
 */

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

const linkOf = (li) => li.querySelector(
  ':scope > a, :scope > p > a, :scope > strong > a, :scope > p > strong > a',
);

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

const contentOf = (section) => section.querySelector(':scope > .default-content-wrapper')
  || section;

const SOCIAL = [
  [/facebook\.com$/, 'facebook'],
  [/linkedin\.com$/, 'linkedin'],
  [/(^|\.)(x|twitter)\.com$/, 'twitter'],
  [/youtube\.com$/, 'youtube'],
  [/instagram\.com$/, 'instagram'],
];

function socialIcon(a) {
  try {
    const { hostname } = new URL(a.href);
    const hit = SOCIAL.find(([re]) => re.test(hostname));
    return hit ? hit[1] : 'arrow-right';
  } catch {
    return 'arrow-right';
  }
}

function classify(wrap, index) {
  const has = (sel) => !!wrap.querySelector(`:scope > ${sel}`);
  if (index === 0) return 'about';
  if (wrap.querySelector('picture, img')) return 'deloitte';
  const heading = has('h1') || has('h2') || has('h3') || has('h4') || has('h5') || has('h6');
  if (heading && has('ul')) return 'col';
  if (has('ul')) return 'legal';
  if (heading) return 'subscribe';
  return 'deloitte';
}

function buildAbout(wrap) {
  const col = el('div', { class: 'di-footer-col di-footer-col-about' });
  [...wrap.children].forEach((node) => {
    if (node.tagName === 'UL') {
      node.className = 'di-footer-social';
      [...node.children].forEach((li) => {
        const a = hoistLink(li);
        if (!a) return;
        const label = el('span', { class: 'di-audible' }, ...a.childNodes);
        a.append(icon(socialIcon(a)), label);
        a.target = '_blank';
        a.rel = 'noopener';
      });
    }
    col.append(node);
  });
  return col;
}

function buildCol(wrap) {
  const col = el('div', { class: 'di-footer-col' });
  [...wrap.children].forEach((node) => {
    if (node.tagName === 'UL') [...node.children].forEach(hoistLink);
    col.append(node);
  });
  return col;
}

function buildDeloitte(wrap) {
  const col = el('div', { class: 'di-footer-col di-footer-col-deloitte' });
  [...wrap.children].forEach((node) => {
    const pic = node.querySelector('picture, img');
    if (pic && !node.textContent.trim()) {
      const a = node.querySelector('a');
      const logo = el('div', { class: 'di-footer-logo' });
      if (a) {
        a.target = '_blank';
        a.rel = 'noopener';
        a.append(icon('arrow-right'));
        logo.append(a);
      } else {
        logo.append(pic);
      }
      node.remove();
      col.append(logo);
    } else {
      col.append(node);
    }
  });
  return col;
}

function buildLegal(wrap) {
  const ul = wrap.querySelector(':scope > ul') || el('ul');
  ul.className = 'di-footer-legal';
  [...ul.children].forEach((li) => {
    if (hoistLink(li)) return;
    // a text-only item opens the cookie preference centre
    const a = el('a', { class: 'optanon-show-settings', href: '#' });
    const p = li.querySelector(':scope > p');
    a.append(...(p || li).childNodes);
    if (p) p.remove();
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.OneTrust && window.OneTrust.ToggleInfoDisplay) window.OneTrust.ToggleInfoDisplay();
    });
    li.append(a);
  });
  return ul;
}

function buildSubscribe(wrap) {
  const title = wrap.querySelector(':scope > :is(h1, h2, h3, h4, h5, h6)');
  const paras = [...wrap.querySelectorAll(':scope > p')];
  const intro = el('div', { class: 'di-subscribe-col di-subscribe-col-intro' });
  const toggle = el('button', {
    type: 'button',
    'aria-label': 'Dropdown',
    'aria-expanded': 'true',
    'aria-controls': 'di-subscribe-more',
  }, icon('arrow-down'));
  intro.append(el('div', { class: 'di-subscribe-toggle' }, toggle));
  if (title) {
    title.className = 'di-subscribe-title';
    title.id = 'di-subscribe-title';
    title.replaceChildren(el('span', {}, ...title.childNodes));
    intro.append(title);
  }
  const more = el('div', { class: 'di-subscribe-more', id: 'di-subscribe-more' });
  const isLinkPara = (p) => {
    const a = p.querySelector('a');
    return a && p.textContent.trim() === a.textContent.trim();
  };
  let col = null;
  paras.forEach((p, i) => {
    if (i === 0 && !isLinkPara(p)) {
      p.className = 'di-subscribe-subtitle';
      intro.append(p);
      return;
    }
    if (!col) {
      const band = more.children.length ? '' : ' di-subscribe-col-band';
      col = el('div', { class: `di-subscribe-col${band}` });
      more.append(col);
    }
    if (isLinkPara(p)) {
      p.className = 'di-subscribe-link';
      p.querySelectorAll('a').forEach((a) => { a.className = ''; });
      col.append(p);
      col = null;
    } else {
      p.className = 'di-subscribe-text';
      col.append(p);
    }
  });
  const aside = el('aside', {
    class: 'di-subscribe is-active', 'aria-labelledby': title ? title.id : false,
  }, el('div', { class: 'di-subscribe-inner' }, intro, more));
  return { aside, toggle };
}

function bindSubscribe(aside, toggle, footer, signal) {
  const inView = (node) => {
    const r = node.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0 && r.left < window.innerWidth && r.right > 0;
  };
  const update = () => {
    const show = window.scrollY > window.innerHeight / 2 && !inView(footer);
    aside.classList.toggle('show', show);
  };
  toggle.addEventListener('click', () => {
    const active = aside.classList.toggle('is-active');
    toggle.setAttribute('aria-expanded', String(active));
  }, { signal });
  window.addEventListener('scroll', update, { passive: true, signal });
  update();
}

/**
 * Decorates the DI footer.
 * @param {Element} block the footer block
 * @param {Element} fragment the loaded footer fragment (<main> of decorated sections)
 */
export default async function decorate(block, fragment) {
  await loadCSS(`${window.hlx.codeBasePath}/blocks/footer/footer-insights.css`);
  if (block.diAbort) block.diAbort.abort();
  const controller = new AbortController();
  block.diAbort = controller;
  if (!fragment) return;
  fragment.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((h) => h.removeAttribute('id'));

  const cols = el('div', { class: 'di-footer-cols' });
  const bottom = el('div', { class: 'di-footer-bottom' });
  let subscribe = null;
  [...fragment.querySelectorAll(':scope > .section')].map(contentOf).forEach((wrap, i) => {
    const role = classify(wrap, i);
    if (role === 'about') cols.append(buildAbout(wrap));
    else if (role === 'col') cols.append(buildCol(wrap));
    else if (role === 'deloitte') cols.append(buildDeloitte(wrap));
    else if (role === 'legal') bottom.append(buildLegal(wrap));
    else if (role === 'subscribe' && !subscribe) subscribe = buildSubscribe(wrap);
  });

  const footer = el('div', { class: 'di-footer' }, el('div', { class: 'di-footer-top' }, cols));
  if (bottom.children.length) footer.append(bottom);
  const wrapper = el('div', { class: 'di-footer-wrap' }, footer);
  block.replaceChildren(wrapper);
  if (subscribe) {
    block.append(subscribe.aside);
    bindSubscribe(subscribe.aside, subscribe.toggle, wrapper, controller.signal);
  }
}
