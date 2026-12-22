/**
 * program-feedback — "Did you find this useful?" banner. Hidden on the live page (its thanks and
 * cookie-fallback states included), so it is rendered hidden and only reserves its bottom margin.
 * Authored: row 1 the question + the answers, row 2 the thanks state, row 3 the cookie fallback.
 * @ew-exempt whole block — hidden on the source page; authors edit it in the document
 * Contract: design/components/program-feedback.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .program-feedback-banner')) return;
  const rows = [...block.querySelectorAll(':scope > div')];
  const names = ['query', 'thanks', 'cookie'];
  const banner = div('program-feedback-banner');
  banner.hidden = true;
  rows.forEach((row, i) => {
    const part = div(`program-feedback-${names[i] || 'extra'}`);
    row.querySelectorAll(':scope > div').forEach((c) => part.append(...c.childNodes));
    banner.append(part);
  });
  block.replaceChildren(banner);
}
