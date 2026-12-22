/**
 * static-feedback — "Did you find this useful?" fragment. Hidden on the live page (its thanks
 * and cookie-consent states included), so it is rendered hidden and reserves no space.
 * Authored: row 1 the question + the answers, row 2 the thanks state, row 3 the cookie consent;
 * further rows are kept as extra states.
 * @ew-exempt whole block — hidden on the source page; authors edit it in the document
 * Contract: design/components/static-feedback.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .static-feedback-panel')) return;
  const rows = [...block.querySelectorAll(':scope > div')];
  const names = ['query', 'thanks', 'consent'];
  const panel = div('static-feedback-panel');
  panel.hidden = true;
  rows.forEach((row, i) => {
    const part = div(`static-feedback-${names[i] || 'extra'}`);
    row.querySelectorAll(':scope > div').forEach((c) => part.append(...c.childNodes));
    panel.append(part);
  });
  block.replaceChildren(panel);
}
