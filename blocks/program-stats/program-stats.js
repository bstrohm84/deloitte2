/**
 * program-stats — a row of statistic cards (big figure + description), 3 or 2 per row.
 * Authored: one row per card — cell 1 the figure, cell 2 the description.
 * Contract: design/components/program-stats.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .program-stats-card')) return;
  const cards = [];
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const cells = [...row.querySelectorAll(':scope > div')];
    if (!cells.length) return;
    const [numCell, ...rest] = cells;
    const num = div('program-stats-num', ...numCell.childNodes);
    const desc = div('program-stats-desc');
    rest.forEach((c) => desc.append(...c.childNodes));
    const extra = div('program-stats-extra');
    cards.push(div('program-stats-card', div('program-stats-inner', num, desc, extra)));
  });
  block.classList.add(`program-stats-${cards.length}`);
  block.replaceChildren(...cards);
}
