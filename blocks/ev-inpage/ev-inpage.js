/**
 * ev-inpage — event-detail in-page navigation ("Jump to:" + anchor links).
 * Authored: one cell with the title paragraph and, optionally, a list of #anchor links.
 * With no links the panel stays hidden, as on the live page (no anchors to jump to).
 * Contract: design/components/ev-inpage.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector('.ev-inpage-section')) return;
  const els = [...block.querySelectorAll(':scope > div > div > *')];
  const lists = els.filter((e) => e.matches('ul, ol'));
  const rest = els.filter((e) => !e.matches('ul, ol'));

  const nav = document.createElement('nav');
  nav.className = 'ev-inpage-links';
  nav.setAttribute('aria-label', 'Side');
  if (rest.length) nav.append(div('ev-inpage-title', ...rest));
  if (lists.length) nav.append(div('ev-inpage-list', ...lists));
  else {
    const empty = document.createElement('ul');
    nav.append(div('ev-inpage-list', empty));
  }

  const section = div('ev-inpage-section', nav);
  section.setAttribute('role', 'navigation');
  section.setAttribute('aria-label', 'in page navigation');
  const hasLinks = !!nav.querySelector('a[href]');
  section.hidden = true;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'ev-inpage-button';
  toggle.setAttribute('aria-label', 'in page navigation');
  toggle.setAttribute('aria-expanded', 'false');
  const icon = document.createElement('i');
  icon.className = 'icon-plus';
  icon.setAttribute('aria-hidden', 'true');
  toggle.append(icon);
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    section.hidden = !open;
  });
  const toggleWrap = div('ev-inpage-toggle', toggle);
  if (hasLinks) block.classList.add('ev-inpage-has-links');

  block.replaceChildren(section, toggleWrap);
}
