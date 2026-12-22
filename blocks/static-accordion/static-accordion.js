/**
 * static-accordion — legal-page accordion (live cmp-accordion, color-surface items): grey rounded
 * heads with a plus icon over collapsed panels, in the 900 content column.
 * Authored: one row per item — first cell the heading, second cell the panel content (any rich
 * text). A single-cell row is an item without panel content.
 * Contract: design/components/static-accordion.json
 */
let seq = 0;

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function toggle(item, head, panel) {
  const open = head.getAttribute('aria-expanded') !== 'true';
  head.setAttribute('aria-expanded', String(open));
  item.classList.toggle('static-accordion-open', open);
  panel.hidden = !open;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .static-accordion-list')) return;
  const list = div('static-accordion-list');
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const cells = [...row.querySelectorAll(':scope > div')];
    if (!cells.length) return;
    seq += 1;
    const id = `static-accordion-${seq}`;
    const title = div('static-accordion-title', ...cells[0].childNodes);
    const icon = document.createElement('span');
    icon.className = 'static-accordion-icon';
    icon.setAttribute('aria-hidden', 'true');
    const head = div('static-accordion-head', title, icon);
    head.setAttribute('role', 'button');
    head.tabIndex = 0;
    head.setAttribute('aria-expanded', 'false');
    head.setAttribute('aria-controls', `${id}-panel`);
    const panel = div('static-accordion-panel');
    panel.id = `${id}-panel`;
    panel.setAttribute('role', 'region');
    cells.slice(1).forEach((c) => panel.append(...c.childNodes));
    panel.hidden = true;
    const item = div('static-accordion-item', head, panel);
    head.addEventListener('click', () => toggle(item, head, panel));
    head.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      toggle(item, head, panel);
    });
    list.append(item);
  });
  block.replaceChildren(list);
}
