/**
 * svc-breadcrumb — breadcrumb trail laid over the top-left of the following hero
 * (desktop only, as the live page). Contract: design/components/svc-breadcrumb.json
 *
 * Authoring: one cell holding a list, one item per crumb (a crumb may be a link).
 */
export default function decorate(block) {
  if (block.querySelector('.svc-breadcrumb-nav')) return;
  const list = block.querySelector('ul, ol');
  const nav = document.createElement('nav');
  nav.className = 'svc-breadcrumb-nav';
  nav.setAttribute('aria-label', 'Breadcrumb');
  if (list) {
    nav.append(list);
    const items = [...list.querySelectorAll('li')];
    const last = items[items.length - 1];
    if (last) last.setAttribute('aria-current', 'page');
  }
  block.replaceChildren(nav);
}
