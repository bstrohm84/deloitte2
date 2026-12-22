/**
 * program-accordion — expandable panels (live accordion-v3, accessible green, first open).
 * Authored: one row per item — cell 1 the title (heading), cell 2 the panel content.
 * Head toggles the panel (opacity .35 s, head colour .1 s); aria-expanded mirrors it.
 * Contract: design/components/program-accordion.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

let seq = 0;

export default function decorate(block) {
  if (block.querySelector(':scope > .program-accordion-item')) return;
  const items = [];
  [...block.querySelectorAll(':scope > div')].forEach((row, i) => {
    const [titleCell, ...bodyCells] = [...row.querySelectorAll(':scope > div')];
    if (!titleCell) return;
    seq += 1;
    const btnId = `program-accordion-btn-${seq}`;
    const panelId = `program-accordion-panel-${seq}`;
    const open = i === 0;

    const button = div(
      'program-accordion-button',
      div('program-accordion-icon'),
      div('program-accordion-icon'),
      div('program-accordion-title', ...titleCell.childNodes),
    );
    button.id = btnId;
    button.setAttribute('role', 'button');
    button.tabIndex = 0;
    button.setAttribute('aria-controls', panelId);

    const body = div('program-accordion-body');
    bodyCells.forEach((c) => body.append(...c.childNodes));
    const panel = div('program-accordion-panel', body);
    panel.id = panelId;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', btnId);

    const set = (state) => {
      button.setAttribute('aria-expanded', String(state));
      button.classList.toggle('is-expanded', state);
      panel.classList.toggle('is-hidden', !state);
    };
    set(open);
    const toggle = () => set(button.getAttribute('aria-expanded') !== 'true');
    button.addEventListener('click', toggle);
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
    items.push(div('program-accordion-item', div('program-accordion-head', button), panel));
  });
  block.replaceChildren(...items);
}
