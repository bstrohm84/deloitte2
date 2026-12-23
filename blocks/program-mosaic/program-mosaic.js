/**
 * program-mosaic — square story tiles (live mosaic-grid); a click opens the tile (panel slides up,
 * .4 s) and its story dialog (live modal-v2). Authored: row 1 the title; then one row per story —
 * cell 1 image, cell 2 name (heading) + role, cell 3 the story + "Read the full story" link.
 * @ew-exempt "Find out more" tile label and the dialog title — presentational (label is UI copy,
 *   the title is a stripped copy of the authored name, EW4)
 * Contract: design/components/program-mosaic.json
 */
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
    el.removeAttribute('id');
  });
  return root;
}

let seq = 0;

function buildTile(row) {
  const cells = [...row.querySelectorAll(':scope > div')];
  const picCell = cells.find((c) => c.querySelector('picture, img'));
  const textCells = cells.filter((c) => c !== picCell);
  const [infoCell, ...storyCells] = textCells;
  if (!infoCell) return null;
  const heading = infoCell.querySelector('h2, h3, h4, h5, h6');
  seq += 1;
  const dialogId = `program-mosaic-story-${seq}`;

  const media = div('program-mosaic-media');
  if (picCell) media.append(...picCell.childNodes);

  const head = div('program-mosaic-head');
  if (heading) head.append(heading);
  head.append(div('program-mosaic-arrow', icon('plus')));
  const more = document.createElement('span');
  more.className = 'program-mosaic-more';
  more.append('Find out more ', icon('plus'));
  const body = div('program-mosaic-body', ...infoCell.childNodes, more);
  const panel = div('program-mosaic-panel', div('program-mosaic-inner', head, body));

  const link = document.createElement('a');
  link.className = 'program-mosaic-link';
  link.href = '#';
  link.append(media, panel);
  link.setAttribute('aria-haspopup', 'dialog');
  link.setAttribute('aria-controls', dialogId);
  link.setAttribute('aria-label', `${link.textContent.replace(/\s+/g, ' ')}`.trim());

  const dialog = document.createElement('dialog');
  dialog.className = 'program-mosaic-dialog';
  dialog.id = dialogId;
  const title = document.createElement('p');
  title.className = 'program-mosaic-dialog-title';
  if (heading) title.append(...stripInstrumentation(heading.cloneNode(true)).childNodes);
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'program-mosaic-close';
  close.setAttribute('aria-label', 'Close');
  close.append(icon('remove'));
  const dbody = div('program-mosaic-dialog-body');
  storyCells.forEach((c) => dbody.append(...c.childNodes));
  dialog.append(div('program-mosaic-dialog-content', div('program-mosaic-dialog-header', title, close), dbody));
  dialog.setAttribute('aria-label', title.textContent);

  const open = (e) => {
    if (e) e.preventDefault();
    link.classList.add('is-open');
    dialog.showModal();
  };
  link.addEventListener('click', open);
  link.addEventListener('keydown', (e) => {
    if (e.key === ' ') open(e);
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    link.classList.remove('is-open');
    link.focus();
  });
  return div('program-mosaic-tile', link, dialog);
}

export default function decorate(block) {
  if (block.querySelector('.program-mosaic-tiles')) return;
  const rows = [...block.querySelectorAll(':scope > div')];
  const titleWrap = div('program-mosaic-title');
  const tiles = div('program-mosaic-tiles');
  rows.forEach((row) => {
    const hasPic = row.querySelector('picture, img');
    if (!hasPic && !tiles.children.length) {
      row.querySelectorAll(':scope > div').forEach((c) => titleWrap.append(...c.childNodes));
      return;
    }
    const tile = buildTile(row);
    if (tile) tiles.append(tile);
  });
  block.replaceChildren(titleWrap, tiles);
}
