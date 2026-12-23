/**
 * static-links — perspective link list (live link-list v3, green left border): a heading over a
 * bulleted list of links. Off-site links open in a new window with the external-link icon; the
 * link to the current page is marked aria-current.
 * Authored: a heading and one or more lists (any other node is kept in order).
 * Contract: design/components/static-links.json
 */
const SOURCE_HOST = 'www.deloitte.com';

function decorateLink(a) {
  let url;
  try {
    url = new URL(a.href, window.location.href);
  } catch {
    return;
  }
  if (url.hostname === window.location.hostname || url.hostname === SOURCE_HOST) {
    if (url.pathname.replace(/\.html$/, '') === window.location.pathname.replace(/\.html$/, '')) {
      a.setAttribute('aria-current', 'page');
    }
    return;
  }
  if (!url.protocol.startsWith('http') || a.querySelector('.icon-external-link')) return;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-describedby', 'static-links-new-window');
  const i = document.createElement('i');
  i.className = 'icon-external-link';
  i.setAttribute('aria-hidden', 'true');
  a.append(' ', i);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .static-links-body')) return;
  const body = document.createElement('div');
  body.className = 'static-links-body';
  block.querySelectorAll(':scope > div > div').forEach((cell) => body.append(...cell.childNodes));
  body.querySelectorAll('a[href]').forEach(decorateLink);
  if (!document.getElementById('static-links-new-window')) {
    const note = document.createElement('span');
    note.id = 'static-links-new-window';
    note.hidden = true;
    note.textContent = 'opens in new window';
    body.append(note);
  }
  block.replaceChildren(body);
}
