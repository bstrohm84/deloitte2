/**
 * static-text — perspective rich-text run (headings, paragraphs, lists, links) in the 7/12
 * content column. Authored: any default content in one or more cells; every node is kept in
 * order (extra rows and cells are concatenated, empty ones vanish).
 * Contract: design/components/static-text.json
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .static-text-body')) return;
  const body = document.createElement('div');
  body.className = 'static-text-body';
  block.querySelectorAll(':scope > div > div').forEach((cell) => body.append(...cell.childNodes));
  block.replaceChildren(body);
}
