/**
 * landing-collage — photo collage (live photo-collage layout-3a): one large picture beside two
 * narrow ones, all the same height. Authored: the pictures, in order, in any rows / cells.
 * Contract: design/components/landing-collage.json
 */
export default function decorate(block) {
  if (block.querySelector('.landing-collage-grid')) return;
  const grid = document.createElement('div');
  grid.className = 'landing-collage-grid';
  block.querySelectorAll('picture').forEach((pic, i) => {
    const d = document.createElement('div');
    d.className = `landing-collage-item landing-collage-item-${i + 1}`;
    d.append(pic);
    grid.append(d);
  });
  block.replaceChildren(grid);
}
