/**
 * program-text — a run of the 700 px text column (headings, paragraphs, lists).
 * Variants: intro (page title, subtitle, lede), why (section head + lede), commit (subhead +
 * lede), fine (small print). Authored: one cell (or several) of default-style content.
 * Contract: design/components/program-text.json
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .program-text-body')) return;
  const body = document.createElement('div');
  body.className = 'program-text-body';
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    body.append(...cell.childNodes);
  });
  block.replaceChildren(body);
}
