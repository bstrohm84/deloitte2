export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;

  const table = document.createElement('table');
  table.className = 'table-data-table';
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');
  const noHeader = block.classList.contains('no-header');

  rows.forEach((row, i) => {
    const isHead = i === 0 && !noHeader;
    const tr = document.createElement('tr');
    [...row.children].forEach((cell) => {
      const el = document.createElement(isHead ? 'th' : 'td');
      if (isHead) el.scope = 'col';
      el.append(...cell.childNodes);
      tr.append(el);
    });
    (isHead ? thead : tbody).append(tr);
  });

  if (thead.children.length) table.append(thead);
  table.append(tbody);

  const wrapper = document.createElement('div');
  wrapper.className = 'table-data-scroll';
  wrapper.append(table);
  block.replaceChildren(wrapper);
}
