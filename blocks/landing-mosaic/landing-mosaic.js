/**
 * landing-mosaic — square linked tiles (live mosaic-grid, sponsorships roster): the image with a
 * black name band over its foot; on hover the band rises over the tile and shows the description
 * and the "Find out more" link. Each tile is one link (card-as-link, EW6).
 * Authored rows, classified by content:
 *   - a row without a picture = the head: title heading, then subtitle heading(s) / paragraphs
 *   - a row with a picture = a tile: the picture, the name (heading), the description
 *     paragraph(s) and a paragraph holding the tile link
 * Contract: design/components/landing-mosaic.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function buildTile(row) {
  const els = [];
  row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
  const isPic = (e) => e.matches('picture, img') || e.querySelector('picture, img');
  const pic = els.find(isPic);
  const heading = els.find((e) => e.matches('h1, h2, h3, h4, h5, h6'));
  const linkP = els.find((e) => !isPic(e) && e.querySelector('a'));
  const link = linkP ? linkP.querySelector('a') : null;
  const a = document.createElement('a');
  a.className = 'landing-mosaic-link';
  if (link) {
    a.href = link.href;
  }
  if (pic) a.append(div('landing-mosaic-media', pic));
  const panel = div('landing-mosaic-panel');
  if (heading) panel.append(div('landing-mosaic-name', heading));
  const body = div('landing-mosaic-body');
  const desc = div('landing-mosaic-desc');
  els.filter((e) => e !== pic && e !== heading && e !== linkP && !isPic(e))
    .forEach((e) => desc.append(e));
  body.append(desc);
  if (linkP) {
    link.replaceWith(...link.childNodes);
    body.append(div('landing-mosaic-more', linkP));
  }
  panel.append(body);
  a.append(panel);
  const li = document.createElement('li');
  li.className = 'landing-mosaic-tile';
  li.append(a);
  return li;
}

export default function decorate(block) {
  if (block.querySelector('.landing-mosaic-tiles')) return;
  const rows = [...block.children];
  const head = div('landing-mosaic-head');
  const list = document.createElement('ul');
  list.className = 'landing-mosaic-tiles';
  rows.forEach((row) => {
    if (row.querySelector('picture, img')) {
      list.append(buildTile(row));
      return;
    }
    row.querySelectorAll(':scope > div').forEach((cell) => {
      [...cell.children].forEach((e, i) => {
        const first = !head.children.length && i === 0;
        head.append(div(first ? 'landing-mosaic-title' : 'landing-mosaic-subtitle', e));
      });
    });
  });
  const inner = div('landing-mosaic-inner');
  if (head.children.length) inner.append(head);
  inner.append(list);
  block.replaceChildren(inner);
}
