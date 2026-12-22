/**
 * static-title — perspective page head in the 7/12 content column: content-type tag, page title,
 * optional intro and the share bar (print + five social links).
 * Authored: paragraphs before the heading are the tag ("Perspective"); the first heading is the
 * title; anything after it is the intro. Any part may be omitted.
 * @ew-exempt "Print" / "Share" share-bar labels, social link labels — generated chrome
 * Contract: design/components/static-title.json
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

/**
 * legal variant — grey title band of the legal pages: row 1 the title (heading, then an optional
 * "Last updated" line), row 2 an optional outlined pill (a link, or plain text); no share bar.
 */
function decorateLegal(block) {
  if (block.querySelector(':scope > .static-title-band')) return;
  const rows = [...block.querySelectorAll(':scope > div')];
  const nodes = rows.slice(0, 1).flatMap((r) => [...r.querySelectorAll(':scope > div > *')]);
  const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  const title = div('static-title-heading');
  if (heading) title.append(heading);
  const updated = div('static-title-updated', ...nodes.filter((n) => n !== heading));
  const main = div('static-title-main', title, updated);
  const band = div('static-title-band', main);
  const ctaNodes = rows.slice(1).flatMap((r) => [...r.querySelectorAll(':scope > div')])
    .flatMap((c) => [...c.childNodes])
    .filter((n) => n.nodeType === 1 || n.textContent.trim());
  if (ctaNodes.length) band.append(div('static-title-cta', div('static-title-pill', ...ctaNodes)));
  block.replaceChildren(band);
}

export default function decorate(block) {
  if (block.classList.contains('legal')) {
    decorateLegal(block);
    return;
  }
  if (block.querySelector(':scope > .static-title-head')) return;
  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  const at = heading ? nodes.indexOf(heading) : nodes.length;
  const tag = div('static-title-tag', ...nodes.slice(0, at));
  const title = div('static-title-heading');
  if (heading) title.append(heading);
  const intro = div('static-title-intro', ...nodes.slice(at + 1));
  const head = div('static-title-head', tag, title, intro);
  block.replaceChildren(head, div('static-title-share', shareBar()));
}
