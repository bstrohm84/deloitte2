/**
 * program-breadcrumb — trail of parent pages, laid over the top-left of the hero (>= 1024 px).
 * Authored: one cell with a list of links. The current page is the trailing empty crumb.
 * Contract: design/components/program-breadcrumb.json
 */
export default function decorate(block) {
  if (block.querySelector('nav.program-breadcrumb-nav')) return;
  const list = block.querySelector('ul, ol');
  const nav = document.createElement('nav');
  nav.className = 'program-breadcrumb-nav';
  nav.setAttribute('aria-label', 'Breadcrumb');
  if (list) {
    list.querySelectorAll('a').forEach((a) => {
      a.setAttribute('aria-label', a.textContent);
    });
    const current = document.createElement('li');
    current.setAttribute('aria-current', 'page');
    list.append(current);
    nav.append(list);
  }
  block.replaceChildren(nav);
}
