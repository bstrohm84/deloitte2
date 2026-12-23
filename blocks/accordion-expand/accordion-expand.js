/**
 * accordion-expand: each row is one item. Cell 1 = label, cell 2 = panel body.
 * A panel body that holds only a link to a /fragments/ path is loaded as a fragment.
 */
import { loadFragment } from '../fragment/fragment.js';

async function maybeLoadFragment(body) {
  const links = body.querySelectorAll('a');
  if (links.length !== 1 || body.textContent.trim() !== links[0].textContent.trim()) return;
  const { pathname } = new URL(links[0].href, window.location.href);
  if (!pathname.includes('/fragments/')) return;
  const fragment = await loadFragment(pathname);
  if (fragment) body.replaceChildren(...fragment.childNodes);
}

/**
 * Default look only (source data-aos="fade-up"): fade the block up once it scrolls into view.
 * cyan and endnotes have no reveal on the source.
 * Without IntersectionObserver, with reduced motion, or if this never runs, it stays visible.
 */
function revealOnScroll(block) {
  if (block.classList.contains('cyan') || block.classList.contains('endnotes')) return;
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  block.classList.add('accordion-expand-reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      io.unobserve(entry.target);
    });
  }, { threshold: 0 });
  io.observe(block);
}

export default async function decorate(block) {
  const pending = [];
  [...block.children].forEach((row, index) => {
    const [labelCell, bodyCell] = row.children;
    const details = document.createElement('details');
    details.className = 'accordion-expand-item';

    const summary = document.createElement('summary');
    summary.className = 'accordion-expand-item-label';
    if (labelCell) summary.append(...labelCell.childNodes);

    const body = document.createElement('div');
    body.className = 'accordion-expand-item-body';
    if (bodyCell) body.append(...bodyCell.childNodes);
    pending.push(maybeLoadFragment(body));

    details.append(summary, body);
    if (index === 0 && block.classList.contains('open-first')) details.open = true;
    // mirror the native open state as a class (source cmp-accordion__button--expanded)
    details.classList.toggle('is-open', details.open);
    details.addEventListener('toggle', () => details.classList.toggle('is-open', details.open));
    row.replaceWith(details);
  });
  await Promise.all(pending);
  revealOnScroll(block);
}
