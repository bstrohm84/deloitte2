/**
 * program-columns — a row of columns (text beside an image or a video, icon features, contact
 * people). Authored: one row per band, one cell per column; a cell holding only a picture is a
 * media column. An optional first row
 * with a single cell is the band head (heading + intro) above the columns.
 * Variants: `media-right` (text, image right), `poster` (text, video poster right), `panel`
 * (background image, icon items on a panel), `image-left`, `labelled` (a label column first),
 * `icons` (icon features), `people` (contact people).
 * Contract: design/components/program-columns.json
 */
const SOCIAL = /linkedin\.com|twitter\.com|\/\/x\.com/;

// social icon links: the authored label moves into a screen-reader span (live sr-only text)
function decorateSocial(root, prefix) {
  root.querySelectorAll('a[href]').forEach((a) => {
    if (!SOCIAL.test(a.href) || a.querySelector(`.${prefix}-sr`)) return;
    const sr = document.createElement('span');
    sr.className = `${prefix}-sr`;
    sr.append(...a.childNodes);
    a.append(sr);
    a.classList.add(`${prefix}-social`);
  });
}

export default function decorate(block) {
  if (block.querySelector('.program-columns-row')) return;
  const rows = [...block.children];
  rows.forEach((row, ri) => {
    const cells = [...row.children];
    if (ri === 0 && cells.length === 1 && rows.length > 1 && !row.querySelector('picture, img')) {
      row.className = 'program-columns-head';
      return;
    }
    row.className = 'program-columns-row';
    row.classList.add(`program-columns-${cells.length}-cols`);
    cells.forEach((cell, ci) => {
      cell.className = 'program-columns-col';
      if (ci === 0) cell.classList.add('program-columns-first');
      if (ci === 1) cell.classList.add('program-columns-second');
      const content = [...cell.children];
      const onlyPic = content.length > 0 && content.every((el) => el.matches('picture, img')
        || (el.querySelector('picture, img') && !el.textContent.trim()));
      if (onlyPic) cell.classList.add('program-columns-media');
      else cell.classList.add('program-columns-text');
    });
  });
  decorateSocial(block, 'program-columns');
}
