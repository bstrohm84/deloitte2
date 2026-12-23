/**
 * static-fab — floating quick links (live in-page-nav: Contact Us / Submit RFP), fixed right.
 * From 1201px the round buttons sit at 40% height and expand their label on hover; at or below
 * 1200px a round toggle shows on scroll-down and expands them over a backdrop.
 * Authored: one link paragraph per quick link (any number); the icon follows the href
 * (rfp = submit-rfp-form, else contact-form). Rows or cells may be omitted or added.
 * @ew-exempt toggle button and backdrop — generated chrome with no authored text
 * Contract: design/components/static-fab.json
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

function quickLink(p) {
  const a = p.querySelector('a[href]');
  p.className = 'static-fab-item';
  if (!a) return p;
  a.classList.remove('button');
  a.classList.add('static-fab-button');
  if (!a.querySelector('.static-fab-label')) {
    const label = document.createElement('span');
    label.className = 'static-fab-label';
    label.append(...a.childNodes);
    a.append(label);
  }
  a.setAttribute('aria-label', a.title || a.textContent);
  a.append(icon(/rfp/i.test(a.getAttribute('href')) ? 'submit-rfp-form' : 'contact-form'));
  return p;
}

function behaviour(block, toggle, button, backdrop) {
  const mobile = window.matchMedia('(width < 768px)');
  const setOpen = (open) => {
    block.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-expanded', String(open));
    backdrop.classList.toggle('static-fab-backdrop-open', open);
  };
  button.addEventListener('click', () => setOpen(block.getAttribute('aria-expanded') !== 'true'));
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && block.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  let last = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const end = document.querySelector('.static-band') || document.querySelector('body > footer');
    const endIn = end && end.getBoundingClientRect().top < window.innerHeight;
    const show = y > last && last > (mobile.matches ? 250 : 48) && !endIn;
    if (show) {
      toggle.classList.add('static-fab-toggle-active');
      toggle.classList.remove('static-fab-toggle-hidden');
    } else if (toggle.classList.contains('static-fab-toggle-active')) {
      toggle.classList.remove('static-fab-toggle-active');
      toggle.classList.add('static-fab-toggle-hidden');
    }
    if (!show && endIn && block.getAttribute('aria-expanded') === 'true') setOpen(false);
    last = y;
  }, { passive: true });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .static-fab-panel')) return;
  const paras = [...block.querySelectorAll(':scope > div > div > *')];
  const buttons = div('static-fab-buttons', ...paras.map(quickLink));
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'static-fab-button';
  button.setAttribute('aria-label', 'in page navigation');
  button.setAttribute('aria-expanded', 'false');
  button.append(icon('plus'));
  const toggle = div('static-fab-toggle', button);
  const backdrop = div('static-fab-backdrop');
  const panel = div('static-fab-panel', buttons, toggle);
  panel.setAttribute('role', 'navigation');
  panel.setAttribute('aria-label', 'in page navigation');
  block.setAttribute('aria-expanded', 'false');
  block.replaceChildren(panel, backdrop);
  behaviour(block, toggle, button, backdrop);
}
