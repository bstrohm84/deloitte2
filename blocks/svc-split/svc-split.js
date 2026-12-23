/**
 * svc-split — two-column intro: a heading on the left half, text on the right (live container
 * row, title 6/12 + text 5/12 offset by one column); stacked on narrow screens.
 * Contract: design/components/svc-split.json
 *
 * Authoring: headings go to the left column, every other element to the right column, in
 * order; cells and rows may be added or omitted.
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector('.svc-split-inner')) return;
  const title = div('svc-split-title');
  const text = div('svc-split-text');
  block.querySelectorAll(':scope > div > div > *').forEach((el) => {
    if (el.matches('h1, h2, h3, h4, h5, h6')) title.append(el);
    else text.append(el);
  });
  block.replaceChildren(div('svc-split-inner', title, text));
}
