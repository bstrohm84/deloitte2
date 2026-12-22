/**
 * static-table — perspective data table (live cmp-table-black): optional title over a rounded,
 * row-striped table.
 * Authored: single-cell rows before the first multi-cell row are the title; every other row is
 * one table row, its cells the columns (cells may differ in count; empty cells stay empty).
 * Contract: design/components/static-table.json
 */
let seq = 0;

export default function decorate(block) {
  if (block.querySelector(':scope > .static-table-scroll')) return;
  const rows = [...block.querySelectorAll(':scope > div')];
  const firstData = rows.findIndex((r) => r.querySelectorAll(':scope > div').length > 1);
  const titleRows = firstData < 0 ? [] : rows.slice(0, firstData);
  const dataRows = firstData < 0 ? rows : rows.slice(firstData);

  const title = document.createElement('div');
  title.className = 'static-table-title';
  titleRows.forEach((r) => r.querySelectorAll(':scope > div').forEach((c) => {
    title.append(...c.childNodes);
  }));

  const table = document.createElement('table');
  // live: an empty header row precedes the body (it adds one border-spacing step)
  const thead = document.createElement('thead');
  thead.append(document.createElement('tr'));
  const tbody = document.createElement('tbody');
  dataRows.forEach((r, i) => {
    const tr = document.createElement('tr');
    tr.className = i % 2 ? 'static-table-even' : 'static-table-odd';
    const cells = [...r.querySelectorAll(':scope > div')];
    cells.forEach((c, j) => {
      const td = document.createElement('td');
      const edges = [];
      if (j === 0) edges.push('static-table-start');
      if (j === cells.length - 1) edges.push('static-table-end');
      td.className = edges.join(' ');
      td.append(...c.childNodes);
      tr.append(td);
    });
    tbody.append(tr);
  });
  table.append(thead, tbody);

  const parts = [];
  if (titleRows.length) {
    seq += 1;
    title.id = `static-table-title-${seq}`;
    table.setAttribute('aria-labelledby', title.id);
    parts.push(title);
  }
  const scroll = document.createElement('div');
  scroll.className = 'static-table-scroll';
  scroll.append(table);
  parts.push(scroll);
  block.replaceChildren(...parts);
}
