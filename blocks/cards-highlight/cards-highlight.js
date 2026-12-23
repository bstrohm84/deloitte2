/**
 * cards-highlight: text-only highlight cards with an accent edge.
 * Each row is one card; all cells are merged into the card body (heading + text).
 * If the card contains exactly one link it becomes the card's click target.
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-highlight-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-highlight-card';
    const body = document.createElement('div');
    body.className = 'cards-highlight-body';
    [...row.children].forEach((cell) => body.append(...cell.childNodes));
    li.append(body);
    const links = body.querySelectorAll('a');
    if (links.length === 1) li.classList.add('cards-highlight-linked');
    ul.append(li);
  });
  block.replaceChildren(ul);
}
