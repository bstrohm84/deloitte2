/**
 * svc-media — image + text rows: the blue magazine call to action (panel, live cta-v4
 * image-left) and the image list under a centred head (live list-image-v2).
 * Contract: design/components/svc-media.json
 *
 * Authoring rows, classified by content (cells may be omitted):
 *   - a row without a picture = the head: heading(s) then intro paragraphs (centred)
 *   - a row with a picture = an item: the picture cell, then a cell with the heading, the
 *     text paragraphs and link paragraph(s) (the last link paragraph(s) become buttons in
 *     the panel variant). In the list layout a linked heading also links the picture.
 * Variants: panel (blue rounded panel, large image left, outlined button).
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

const isPic = (e) => e.matches('picture, img') || !!e.querySelector('picture, img');

function buildItem(row, panel) {
  const els = [];
  row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
  const image = div('svc-media-image');
  const text = div('svc-media-text');
  const actions = div('svc-media-actions');
  els.forEach((el) => {
    if (isPic(el)) image.append(el);
    else if (el.matches('h1, h2, h3, h4, h5, h6')) text.append(div('svc-media-title', el));
    else if (panel && el.matches('p') && el.querySelector('a')
      && el.textContent.trim() === el.querySelector('a').textContent.trim()) {
      el.querySelector('a').classList.add('svc-media-button');
      actions.append(el);
    } else text.append(div('svc-media-body', el));
  });
  const li = document.createElement('li');
  li.className = 'svc-media-item';
  const headLink = text.querySelector('.svc-media-title a[href]');
  if (!panel && headLink && image.children.length) {
    const a = document.createElement('a');
    a.href = headLink.getAttribute('href');
    a.setAttribute('aria-label', headLink.textContent.trim());
    a.className = 'svc-media-image-link';
    a.append(...image.childNodes);
    image.append(a);
  }
  if (image.children.length) li.append(image);
  const col = div('svc-media-col', text);
  if (actions.children.length) col.append(actions);
  li.append(col);
  return li;
}

export default function decorate(block) {
  if (block.querySelector('.svc-media-list')) return;
  const panel = block.classList.contains('panel');
  const head = div('svc-media-head');
  const list = document.createElement('ul');
  list.className = 'svc-media-list';
  list.setAttribute('role', 'list');
  [...block.children].forEach((row) => {
    if (row.querySelector('picture, img')) {
      list.append(buildItem(row, panel));
      return;
    }
    row.querySelectorAll(':scope > div > *').forEach((el) => {
      head.append(div(el.matches('h1, h2, h3, h4, h5, h6') ? 'svc-media-heading' : 'svc-media-intro', el));
    });
  });
  const inner = div('svc-media-inner');
  if (head.children.length) inner.append(head);
  inner.append(list);
  block.replaceChildren(inner);
}
