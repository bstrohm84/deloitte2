/**
 * ev-body — event-detail body column (700px): intro lede, share bar, then the event copy
 * (host, presenters, CPE line, takeaways). Body links get the new-window glyph.
 * Authored rows: with two or more rows the first is the intro and the rest the copy; a
 * single row is copy only. Any element type is kept in order.
 * Variant `aside` (event pages whose copy sits beside a grey CTA card): with three or more
 * rows the last row is the card (heading + CTA paragraph) beside the copy column.
 * @ew-exempt "Print" / "Share" share-bar labels, social link labels — generated chrome
 * Contract: design/components/ev-body.json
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

function contentOf(row) {
  const out = [];
  row.querySelectorAll(':scope > div').forEach((cell) => {
    [...cell.childNodes].forEach((n) => {
      if (n.nodeType === 1) out.push(n);
      else if (n.nodeType === 3 && n.textContent.trim()) {
        const p = document.createElement('p');
        n.replaceWith(p);
        p.append(n);
        out.push(p);
      }
    });
  });
  return out;
}

export default function decorate(block) {
  if (block.querySelector('.ev-body-text')) return;
  const rows = [...block.children].map(contentOf).filter((els) => els.length);
  const aside = block.classList.contains('aside') && rows.length >= 3 ? rows.pop() : null;
  const intro = rows.length >= 2 ? rows.shift() : [];
  const copy = rows.flat();

  const parts = [];
  if (intro.length) parts.push(div('ev-body-intro', ...intro));
  parts.push(div('ev-body-share', shareBar()));
  const text = div('ev-body-text', ...copy);
  text.querySelectorAll('a[href]').forEach((a) => {
    a.target = '_blank';
    a.rel = 'noopener';
  });
  if (aside) parts.push(div('ev-body-cols', text, div('ev-body-aside', ...aside)));
  else parts.push(text);
  block.replaceChildren(...parts);
}
