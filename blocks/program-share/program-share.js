/**
 * program-share — print + share bar of the text column, its sticky copy that slides in once the
 * bar has scrolled out of view (live sticky-bar--top .is-sticky, .5 s), and the back-to-top button
 * (active past the first screen). Authored: one row — the Print label, the Share label, and
 * optionally a CTA link paragraph, which rides in the sticky bar (live sticky-bar clone button).
 * @ew-exempt sticky bar — presentational copy of the bar (EW4), stripped of instrumentation
 * Contract: design/components/program-share.json
 */
const NETWORKS = [
  ['linkedin', 'linkedin', (u, t) => `https://www.linkedin.com/shareArticle?mini=true&url=${u}&title=${t}`],
  ['twitter', 'twitter', (u, t) => `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
  ['facebook', 'facebook', (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`],
  ['pinterest', 'pinterest', (u, t) => `https://pinterest.com/pin/create/button/?url=${u}&description=${t}`],
  ['email', 'Email', (u, t) => `mailto:?subject=${t}&body=${u}`],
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

function stripInstrumentation(root) {
  [root, ...root.querySelectorAll('*')].forEach((el) => {
    [...el.attributes].forEach((attr) => {
      if (/^data-(aue|richtext|prose|image|block|rt)/.test(attr.name)) el.removeAttribute(attr.name);
    });
    if (el.id) el.removeAttribute('id');
  });
  return root;
}

function buildBar(labels) {
  const [printLabel, shareLabel] = labels;
  const print = document.createElement('a');
  print.className = 'program-share-print';
  print.href = '#';
  print.title = 'Print';
  print.setAttribute('aria-label', 'Print');
  print.setAttribute('role', 'button');
  print.append(icon('print-o'));
  if (printLabel) print.append(printLabel);
  print.addEventListener('click', (e) => {
    e.preventDefault();
    window.print();
  });

  const native = document.createElement('a');
  native.className = 'program-share-native-link';
  native.href = '#';
  native.title = 'Share';
  native.setAttribute('aria-label', 'Share');
  native.append(icon('share-alt-o'));
  if (shareLabel) native.append(shareLabel);
  native.addEventListener('click', (e) => {
    e.preventDefault();
    if (navigator.share) navigator.share({ title: document.title, url: window.location.href });
  });

  const list = document.createElement('ul');
  list.className = 'program-share-list';
  list.setAttribute('role', 'list');
  const u = encodeURIComponent(window.location.href);
  const t = encodeURIComponent(document.title);
  NETWORKS.forEach(([key, label, url]) => {
    const a = document.createElement('a');
    a.className = `program-share-btn program-share-${key} icon-${key}`;
    a.href = url(u, t);
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', `Share on ${label} Open in new window`);
    const li = document.createElement('li');
    li.append(a);
    list.append(li);
  });

  return div(
    'program-share-bar',
    div('program-share-printwrap', print),
    div('program-share-native', native),
    list,
  );
}

export default function decorate(block) {
  if (block.querySelector('.program-share-bar')) return;
  const paras = [...block.querySelectorAll('p')];
  const ctas = paras.filter((p) => p.querySelector('a'));
  const labels = paras.filter((p) => !ctas.includes(p));
  const bar = buildBar(labels);

  const stickyBar = stripInstrumentation(bar.cloneNode(true));
  stickyBar.classList.add('program-share-bar-sticky');
  const stickyPrint = stickyBar.querySelector('.program-share-print');
  stickyPrint.addEventListener('click', (e) => {
    e.preventDefault();
    window.print();
  });
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'program-share-more';
  more.setAttribute('aria-label', 'More');
  more.append(icon('chevron-down'));
  const sticky = div(
    'program-share-sticky',
    div(
      'program-share-sticky-inner',
      div('program-share-quicklinks', div('program-share-group'), more),
      stickyBar,
    ),
  );

  const top = document.createElement('button');
  top.type = 'button';
  top.className = 'program-share-top';
  top.title = 'Click here to go back to top';
  top.setAttribute('aria-label', 'Click here to go back to top');
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  sticky.querySelector('.program-share-group').append(...ctas);
  block.replaceChildren(bar, sticky, top);

  const update = () => {
    sticky.classList.toggle('is-sticky', bar.getBoundingClientRect().bottom < 0);
    top.classList.toggle('is-active', window.scrollY > window.innerHeight);
  };
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  update();
}
