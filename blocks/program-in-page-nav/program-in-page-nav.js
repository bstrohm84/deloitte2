/**
 * program-in-page-nav — fixed "Jump to" rail on the right: a dot per authored link, scroll-spy
 * marks the link and dot of the section in view (live in-page-navigation; colour .3 s).
 * Authored: one cell — the title paragraph and a list of #anchor links.
 * Contract: design/components/program-in-page-nav.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector('.program-in-page-nav-section')) return;
  const list = block.querySelector('ul, ol');
  const title = [...block.querySelectorAll('p')].find((p) => !p.closest('li'));
  const links = document.createElement('nav');
  links.className = 'program-in-page-nav-links';
  links.setAttribute('aria-label', 'Side');
  if (title) links.append(div('program-in-page-nav-title', title));
  if (list) links.append(list);

  const items = list ? [...list.querySelectorAll(':scope > li')] : [];
  const dotList = document.createElement('ul');
  const dots = items.map(() => {
    const li = document.createElement('li');
    li.append(document.createElement('i'));
    dotList.append(li);
    return li;
  });
  const dotRail = div('program-in-page-nav-dots', dotList);
  dotRail.setAttribute('aria-hidden', 'true');

  const section = div('program-in-page-nav-section', links, dotRail);
  section.setAttribute('role', 'navigation');
  section.setAttribute('aria-label', 'in page navigation');
  block.replaceChildren(section);

  const targetOf = (li) => {
    const a = li.querySelector('a[href*="#"]');
    if (!a) return null;
    const id = decodeURIComponent(a.hash.slice(1));
    return id ? document.getElementById(id) : null;
  };
  dots.forEach((d, i) => d.addEventListener('click', () => {
    const t = targetOf(items[i]);
    if (t) t.scrollIntoView({ behavior: 'smooth' });
  }));

  const update = () => {
    let k = -1;
    items.forEach((li, i) => {
      const t = targetOf(li);
      if (t && t.getBoundingClientRect().top < window.innerHeight * 0.4) k = i;
    });
    items.forEach((li, i) => li.classList.toggle('active', i === k));
    dots.forEach((d, i) => d.classList.toggle('active', i === k));
  };
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  update();
}
