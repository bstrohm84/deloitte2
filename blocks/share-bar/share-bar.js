/**
 * share-bar — a Print action followed by round social share icons.
 * Each authored link becomes one action. A link whose text is "Print" (or whose href is
 * #print) prints the page. Links to a known network are rewritten to share the current page.
 */

const NETWORKS = [
  { id: 'linkedin', test: /linkedin\.com/i, share: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  { id: 'x', test: /(twitter\.com|(^|\/\/|\.)x\.com)/i, share: (u, t) => `https://x.com/intent/post?url=${u}&text=${t}` },
  { id: 'facebook', test: /facebook\.com/i, share: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  { id: 'pinterest', test: /pinterest\./i, share: (u, t) => `https://pinterest.com/pin/create/button/?url=${u}&description=${t}` },
  { id: 'email', test: /^mailto:/i, share: (u, t) => `mailto:?subject=${t}&body=${u}` },
];

function detect(a) {
  const href = a.getAttribute('href') || '';
  const label = a.textContent.trim().toLowerCase();
  if (label === 'print' || href === '#print') return { id: 'print' };
  return NETWORKS.find((n) => n.test.test(href) || label === n.id
    || (n.id === 'email' && label === 'email')) || null;
}

export default function decorate(block) {
  if (block.querySelector('.share-bar-list')) return;
  const links = [...block.querySelectorAll('a[href]')];
  const pageUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent(document.title);

  const print = document.createElement('div');
  print.className = 'share-bar-print';
  const list = document.createElement('ul');
  list.className = 'share-bar-list';

  links.forEach((a) => {
    const net = detect(a);
    const label = a.textContent.trim() || a.getAttribute('title') || (net && net.id) || 'Share';
    if (net && net.id === 'print') {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'share-bar-print-button';
      const text = document.createElement('span');
      text.className = 'share-bar-print-label';
      text.textContent = label;
      button.append(text);
      button.addEventListener('click', () => window.print());
      print.append(button);
      return;
    }
    const link = document.createElement('a');
    link.className = `share-bar-link${net ? ` share-bar-${net.id}` : ''}`;
    link.href = net ? net.share(pageUrl, pageTitle) : a.href;
    link.title = label;
    const newWindow = !net || net.id !== 'email';
    link.setAttribute('aria-label', `Share on ${label}${newWindow ? ' Open in new window' : ''}`);
    if (newWindow) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    const icon = a.querySelector('img, .icon');
    if (icon) link.append(icon);
    else {
      const text = document.createElement('span');
      text.className = 'share-bar-label';
      text.textContent = label;
      link.append(text);
    }
    const li = document.createElement('li');
    li.append(link);
    list.append(li);
  });

  block.replaceChildren();
  if (print.children.length) block.append(print);
  if (list.children.length) block.append(list);
}
