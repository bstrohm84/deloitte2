/**
 * static-sticky — perspective sticky page bar: small title (type + title), share bar (Print on
 * desktop, social links on mobile) and the page progress bar. Parked above the viewport; slides
 * in on scroll-down once past its offset top (250px on mobile) and out on any scroll-up (live
 * sticky-bar.js). Also hosts the page's back-to-top button and drives the progress bar.
 * Authored: paragraphs — with two or more, the first is the type label ("Perspective:") and the
 * rest the title; a single paragraph is the title. Any cell may be omitted.
 * @ew-exempt "Print" / "Share" share-bar labels, social link labels — generated chrome
 * Contract: design/components/static-sticky.json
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
  if (document.querySelector('.static-sticky-top')) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Click here to go back to top');
  btn.title = 'Click here to go back to top';
  const wrap = div('static-sticky-top', btn);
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

function progress(bar) {
  let queued = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    bar.style.width = `${pct}%`;
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
}

export default function decorate(block) {
  if (block.querySelector('.static-sticky-inner')) return;
  const paras = [...block.querySelectorAll(':scope > div > div > *')];
  const type = paras.length > 1 ? paras[0] : null;
  const text = paras.filter((p) => p !== type);

  const title = div('static-sticky-title');
  if (type) title.append(div('static-sticky-type', type));
  title.append(div('static-sticky-text', ...text));
  const info = div('static-sticky-info', title);
  const share = div('static-sticky-share', shareBar());
  const row = div('static-sticky-row', info, share);
  const bar = div('static-sticky-progress-bar');
  const inner = div('static-sticky-inner', row, div('static-sticky-progress', bar));
  block.replaceChildren(inner);

  inner.addEventListener('focusin', () => block.classList.add('is-sticky'));
  inner.addEventListener('focusout', () => setTimeout(() => {
    if (!inner.contains(document.activeElement)) block.classList.remove('is-sticky');
  }, 10));
  stickyBehaviour(block);
  backToTop();
  progress(bar);
}
