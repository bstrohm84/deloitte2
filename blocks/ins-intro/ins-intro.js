/**
 * ins-intro — Deloitte Insights page intro: title and subtitle in an 8/12 column, a grey rule
 * under them (insights template).
 * Contract: design/components/ins-intro.json
 *
 * Authoring: one cell — the h1, then the subtitle (an h2 or paragraphs). Extra rows or cells
 * are read in order; anything after the h1 joins the subtitle.
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector('.ins-intro-inner')) return;
  const els = [...block.querySelectorAll(':scope > div > div > *')];
  const title = div('ins-intro-title');
  const subtitle = div('ins-intro-subtitle');
  els.forEach((el) => {
    if (!title.children.length && el.matches('h1')) title.append(el);
    else subtitle.append(el);
  });

  const col = div('ins-intro-col', div('ins-intro-eyebrow'));
  if (title.children.length) col.append(title);
  if (subtitle.children.length) col.append(subtitle);
  const rule = div('ins-intro-divider', div('ins-intro-rule'));
  block.replaceChildren(div('ins-intro-inner', col, rule));
}
