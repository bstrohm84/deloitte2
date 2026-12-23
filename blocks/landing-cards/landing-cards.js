/**
 * landing-cards — linked text cards with a coloured left rule under an optional centred head
 * (live promo-container services cards: alliances "Sparking progress", "How else Deloitte can
 * help"). Each card is one link (card-as-link, EW6): title, description, the arrow link label.
 * Authored rows, classified by content:
 *   - a row without a link = the head: heading, then intro paragraphs
 *   - a row with a link = a card: cell 1 the title (heading or bold paragraph), description
 *     paragraph(s) and the paragraph holding the card link; cell 2 (optional) a colour word
 * @variants cell 2: lime | green | navy | blue | teal3 | teal5 | yellow-green
 *   (lime when omitted)
 * Block variants: `wide` (two cards per row, roomier card — how else we can help).
 * @ew-exempt metadata — the colour cell (cell 2) is never displayed
 * Contract: design/components/landing-cards.json
 */
const COLOURS = ['lime', 'green', 'navy', 'blue', 'teal3', 'teal5', 'yellow-green'];

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function buildCard(row) {
  const cells = [...row.querySelectorAll(':scope > div')];
  let colour = 'lime';
  const els = [];
  cells.forEach((cell, i) => {
    const word = cell.textContent.trim().toLowerCase();
    if (i > 0 && COLOURS.includes(word) && !cell.querySelector('a')) {
      colour = word;
      cell.classList.add('landing-cards-meta');
      return;
    }
    els.push(...cell.children);
  });
  const linkP = [...els].reverse().find((e) => e.querySelector('a'));
  const link = linkP.querySelector('a');
  const title = els.find((e) => e !== linkP);
  const li = document.createElement('li');
  li.className = `landing-card landing-card-${colour}`;
  const a = document.createElement('a');
  a.className = 'landing-card-link';
  a.href = link.href;
  if (title) {
    a.setAttribute('aria-label', title.textContent);
    a.append(div('landing-card-title', title));
  }
  const desc = div('landing-card-desc');
  els.filter((e) => e !== title && e !== linkP).forEach((e) => desc.append(e));
  a.append(desc);
  link.replaceWith(...link.childNodes);
  linkP.className = '';
  a.append(div('landing-card-more', linkP));
  li.append(a);
  return li;
}

export default function decorate(block) {
  if (block.querySelector('.landing-cards-list')) return;
  const head = div('landing-cards-head');
  const list = document.createElement('ul');
  list.className = 'landing-cards-list';
  [...block.children].forEach((row) => {
    if (row.querySelector('a')) list.append(buildCard(row));
    else {
      row.querySelectorAll(':scope > div').forEach((cell) => {
        [...cell.children].forEach((e) => {
          const heading = e.matches('h1, h2, h3, h4, h5, h6');
          head.append(div(heading ? 'landing-cards-title' : 'landing-cards-intro', e));
        });
      });
    }
  });
  const inner = div('landing-cards-inner');
  if (head.children.length) inner.append(head);
  inner.append(list);
  block.replaceChildren(inner);
}
