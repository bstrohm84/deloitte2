/**
 * key-figures: a row of stat tiles (big figure + label).
 * Each row is one figure. Either two cells (figure | label) or one cell where the
 * first heading / strong / paragraph is the figure and the rest is the label.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!row.textContent.trim()) return;
    const li = document.createElement('li');
    li.className = 'key-figures-item';
    const value = document.createElement('p');
    value.className = 'key-figures-value';
    const label = document.createElement('div');
    label.className = 'key-figures-label';

    if (cells.length >= 2) {
      value.append(...cells[0].childNodes);
      cells.slice(1).forEach((c) => label.append(...c.childNodes));
    } else {
      const cell = cells[0];
      const first = cell.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6, :scope > p');
      if (first && cell.children.length > 1) {
        value.append(...first.childNodes);
        first.remove();
        label.append(...cell.childNodes);
      } else if (first) {
        // single paragraph: a leading <strong> is the figure
        const strong = first.querySelector(':scope > strong:first-child');
        if (strong) {
          value.append(...strong.childNodes);
          strong.remove();
        }
        label.append(...first.childNodes);
      } else {
        label.append(...cell.childNodes);
      }
    }
    // unwrap a lone wrapper element inside the value (e.g. <p><strong>95%</strong></p>)
    const wrapper = value.firstElementChild;
    if (value.children.length === 1 && /^(P|STRONG|B)$/.test(wrapper.tagName)
      && value.textContent.trim() === wrapper.textContent.trim()) {
      value.replaceChildren(...wrapper.childNodes);
    }
    if (value.textContent.trim()) li.append(value);
    if (label.textContent.trim()) li.append(label);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
