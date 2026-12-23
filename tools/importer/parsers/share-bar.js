/* eslint-disable */
/* global WebImporter */

/**
 * share-bar parser (Deloitte div.socialshare.cmp-share-bar).
 *
 * Block contract (blocks/share-bar/share-bar.js): one cell holding links.
 * A link with text "Print" / href "#print" becomes the print button; links to
 * known networks (linkedin.com, x.com, facebook.com, pinterest, mailto:) are
 * rewritten by the block to share the current page.
 *
 * The source social links are icon-only with href="#" (the importer may strip
 * them as empty inline elements), so the network list is rebuilt from the
 * icon classes on the list items / links, falling back to the site's standard
 * five networks when the list is present but its links are gone.
 * The native "Share" (href="#") control has no authorable target and is dropped.
 */

const NETWORKS = [
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { key: 'twitter', label: 'X', href: 'https://x.com/' },
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { key: 'pinterest', label: 'Pinterest', href: 'https://www.pinterest.com/' },
  { key: 'email', label: 'Email', href: 'mailto:' },
];

function networkOf(el) {
  const cls = `${el.className || ''} ${[...el.querySelectorAll('[class]')].map((c) => c.className).join(' ')}`;
  return NETWORKS.find((n) => new RegExp(`icon-${n.key}\\b`).test(cls)
    || (n.key === 'twitter' && /icon-x\b/.test(cls))) || null;
}

export default function parse(element, { document, params }) {
  const links = [];
  const addLink = (text, href) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    p.append(a);
    links.push(p);
  };

  const hasPrint = element.querySelector('.cmp-share-bar__print, .cmp-share-bar__print-link, [class*="icons-print"]');
  if (hasPrint) addLink('Print', '#print');

  const seen = new Set();
  const items = [...element.querySelectorAll('.cmp-share-bar__item, .cmp-share-bar__list a')];
  items.forEach((item) => {
    const net = networkOf(item);
    if (!net || seen.has(net.key)) return;
    seen.add(net.key);
    addLink(net.label, net.href);
  });

  // List present but its icon-only links were stripped before parsing.
  if (!seen.size && element.querySelector('.cmp-share-bar__list')) {
    NETWORKS.forEach((n) => addLink(n.label, n.href));
  }

  if (!links.length) return;
  const cells = [[links]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'share-bar', cells });
  element.replaceWith(block);
}
