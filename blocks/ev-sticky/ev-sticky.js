/**
 * ev-sticky — event-detail sticky bar: title + date, share bar and the event CTA.
 * Parked above the viewport; slides in on scroll-down once past its offset top (250px on
 * mobile) and out on any scroll-up (live sticky-bar.js). Also hosts the page's back-to-top.
 * Authored: paragraphs — the first non-link paragraph is the title, the rest the date line;
 * a paragraph holding a link is the CTA. Any cell may be omitted.
 * @ew-exempt "Print" / "Share" share-bar labels, social link labels — generated chrome
 * Contract: design/components/ev-sticky.json
 */
const NETWORKS = [
  ['linkedin', 'https://www.linkedin.com/sharing/share-offsite/?url='],
  ['twitter', 'https://twitter.com/intent/tweet?url='],
  ['facebook', 'https://www.facebook.com/sharer/sharer.php?u='],
  ['pinterest', 'https://pinterest.com/pin/create/button/?url='],
  ['email', 'mailto:?body='],
];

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

function isExternal(a) {
  try {
    return new URL(a.href, window.location.href).hostname !== window.location.hostname;
  } catch {
    return false;
  }
}

function markExternal(a) {
  if (!isExternal(a) || a.querySelector('.icon-external-link')) return;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', `${a.textContent} (opens in new window)`);
  a.append(' ', icon('external-link'));
}

function shareBar() {
  const print = document.createElement('a');
  print.className = 'share-bar-print-link';
  print.href = '#';
  print.setAttribute('aria-label', 'Print');
  const printText = document.createElement('span');
  printText.className = 'share-bar-print-text';
  printText.textContent = 'Print';
  print.append(icon('print-o'), printText);
  print.addEventListener('click', (e) => {
    e.preventDefault();
    window.print();
  });
  const list = document.createElement('ul');
  list.className = 'share-bar-list';
  const url = encodeURIComponent(window.location.href);
  NETWORKS.forEach(([name, base]) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = `share-bar-link share-bar-link-${name} icon-${name}`;
    // live: href="#" and the share target opens from the click (socialshare clientlib)
    a.href = '#';
    const label = name === 'email' ? 'Email' : name;
    a.setAttribute('aria-label', `Share on ${label} Open in new window`);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (name === 'email') window.location.href = `${base}${url}`;
      else window.open(`${base}${url}`, '_blank', 'noopener');
    });
    li.append(a);
    list.append(li);
  });
  // live: the native-share entry ships hidden (display: none) beside the print link
  const native = document.createElement('a');
  native.className = 'share-bar-native-link';
  native.href = '#';
  native.setAttribute('aria-label', 'Share');
  const nativeText = document.createElement('span');
  nativeText.textContent = 'Share';
  native.append(icon('share-alt-o'), nativeText);
  native.addEventListener('click', (e) => {
    e.preventDefault();
    if (navigator.share) navigator.share({ title: document.title, url: window.location.href });
  });
  const nativeWrap = div('share-bar-native', native);
  nativeWrap.hidden = true;
  return div('share-bar', div('share-bar-print', print), nativeWrap, list);
}

function stickyBehaviour(block) {
  const desktop = window.matchMedia('(width >= 768px)');
  let last = window.scrollY;
  let state = 0;
  const onScroll = () => {
    if (last >= window.scrollY) {
      if (state !== -1) {
        state = -1;
        block.classList.remove('is-sticky');
      }
    } else {
      const top = !desktop.matches ? 250 : block.getBoundingClientRect().top + last;
      if (last > top && state !== 1) {
        state = 1;
        block.classList.add('is-sticky');
      }
    }
    last = window.scrollY;
  };
  window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
}

function backToTop() {
  if (document.querySelector('.ev-sticky-top')) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Click here to go back to top');
  btn.title = 'Click here to go back to top';
  const wrap = div('ev-sticky-top', btn);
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
  if (block.querySelector('.ev-sticky-inner')) return;
  const paras = [...block.querySelectorAll(':scope > div > div > *')];
  const ctas = paras.filter((p) => p.querySelector('a[href]'));
  const text = paras.filter((p) => !ctas.includes(p));
  const [title, ...date] = text;

  const info = div('ev-sticky-info');
  if (title) info.append(div('ev-sticky-title', title));
  if (date.length) info.append(div('ev-sticky-date', ...date));
  const share = div('ev-sticky-share', shareBar());
  const row = div('ev-sticky-row', info, share);
  if (ctas.length) {
    ctas.forEach((p) => p.querySelectorAll('a[href]').forEach(markExternal));
    row.append(div('ev-sticky-cta', ...ctas));
  }
  const inner = div('ev-sticky-inner', row);
  block.replaceChildren(inner);

  inner.addEventListener('focusin', () => block.classList.add('is-sticky'));
  inner.addEventListener('focusout', () => setTimeout(() => {
    if (!inner.contains(document.activeElement)) block.classList.remove('is-sticky');
  }, 10));
  stickyBehaviour(block);
  backToTop();
}
