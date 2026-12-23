/**
 * footer — the deloitte.com footer: "Let's connect" link bands, social row, legal band.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const SOCIAL = {
  'x.com': 'twitter',
  'twitter.com': 'twitter',
  linkedin: 'linkedin',
  youtube: 'youtube',
  glassdoor: 'glassdoor',
  instagram: 'instagram',
};

function div(cls, ...children) {
  const d = document.createElement('div');
  d.className = cls;
  d.append(...children);
  return d;
}

function icon(name) {
  const i = document.createElement('i');
  i.className = `icon-${name}`;
  i.setAttribute('aria-hidden', 'true');
  return i;
}

function isExternal(a) {
  try {
    const { hostname, protocol } = new URL(a.href);
    if (!protocol.startsWith('http')) return false;
    return hostname !== window.location.hostname && !hostname.startsWith('www.deloitte.');
  } catch {
    return false;
  }
}

/* a section of link lists only (no heading, no loose paragraph): heading-less columns (AU) */
const listsOnly = (s) => !!s.querySelector('ul')
  && !s.querySelector('h1, h2, h3, h4, h5, h6')
  && [...s.querySelectorAll('p')].every((p) => p.closest('li'));

function classify(fragment) {
  const roles = { cols: [] };
  const sections = [...fragment.querySelectorAll(':scope > .section, :scope > div')];
  sections.forEach((s, i) => {
    const last = i === sections.length - 1;
    if (s.querySelector('a[href*="linkedin"], a[href*="instagram"]')) roles.social = s;
    else if (s.querySelector('h4') || (roles.top && !last && listsOnly(s))) roles.cols.push(s);
    else if (!roles.top && s.querySelector('h2, h3')) roles.top = s;
    else roles.legal = s;
  });
  return roles;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  if (document.body.classList.contains('insights')) {
    const { default: decorateInsights } = await import('./footer-insights.js');
    await decorateInsights(block, fragment);
    return;
  }

  const roles = classify(fragment);
  const links = div('site-footer-links');
  const topInner = div('site-footer-inner');
  if (roles.top) {
    const title = roles.top.querySelector('h2, h3');
    title.classList.add('site-footer-title');
    topInner.append(title);
    const primary = roles.top.querySelector('ul');
    if (primary) {
      primary.className = 'site-footer-primary';
      links.append(primary);
    }
  }
  roles.cols.forEach((s) => {
    if (!s.querySelector('h4')) {
      s.querySelectorAll('ul').forEach((ul) => links.append(div('site-footer-col', ul)));
      return;
    }
    s.querySelectorAll('h4').forEach((h) => {
      const list = h.nextElementSibling && h.nextElementSibling.matches('ul')
        ? h.nextElementSibling : null;
      const col = div('site-footer-col', h);
      if (list) col.append(list);
      links.append(col);
    });
  });
  const wrap = div('site-footer-wrap', links);
  if (roles.social) {
    const box = div('site-footer-social-box', ...roles.social.querySelector('.default-content-wrapper, div').children);
    box.querySelectorAll('a').forEach((a) => {
      const key = Object.keys(SOCIAL).find((k) => a.href.includes(k));
      // live: icon-only links named by aria-label (the authored text)
      a.setAttribute('aria-label', a.textContent.trim());
      a.replaceChildren(icon(key ? SOCIAL[key] : 'external-link'));
    });
    wrap.append(div('site-footer-social', box));
  }
  topInner.append(wrap);

  const legal = div('site-footer-legal');
  if (roles.legal) {
    const content = roles.legal.querySelector('.default-content-wrapper') || roles.legal;
    legal.append(...content.children);
    legal.querySelectorAll('a[href$="#cookie-settings"]').forEach((a) => {
      a.classList.add('optanon-show-settings');
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const ot = window.OneTrust;
        if (ot && ot.ToggleInfoDisplay) ot.ToggleInfoDisplay();
      });
    });
  }
  [links, legal].forEach((scope) => scope.querySelectorAll('li > a, li > em > a').forEach((a) => {
    // an external host, or an authored <em> link (opens in a new window on live)
    if (isExternal(a) || a.closest('em')) a.append(icon('external-link'));
  }));

  const footer = div(
    'site-footer',
    div('site-footer-top', topInner),
    div('site-footer-bottom', div('site-footer-inner', legal, div('site-footer-sponsor'))),
  );
  block.replaceChildren(footer);
}
