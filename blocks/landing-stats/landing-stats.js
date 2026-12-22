/**
 * landing-stats — statistics laid over a full-width picture (live expanding-img): translucent
 * white cards, each a big figure over its caption. Authored rows, classified by content:
 *   - a row with a picture = the background
 *   - every other row = a statistic: the figure (heading) then the caption (heading / paragraph)
 * Contract: design/components/landing-stats.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector('.landing-stats-list')) return;
  const bg = div('landing-stats-bg');
  const list = div('landing-stats-list');
  [...block.children].forEach((row) => {
    const pic = row.querySelector('picture');
    if (pic) {
      bg.append(pic);
      return;
    }
    const els = [];
    row.querySelectorAll(':scope > div').forEach((cell) => els.push(...cell.children));
    if (!els.length) return;
    const [figure, ...rest] = els;
    list.append(div('landing-stats-item', div('landing-stats-figure', figure), div('landing-stats-caption', ...rest)));
  });
  block.replaceChildren(bg, div('landing-stats-inner', list));
}
