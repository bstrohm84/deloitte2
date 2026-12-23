/**
 * landing-text — a run of landing-page text (live title / text / cta-standard components).
 * Authored: one or more cells of default-style content (headings, paragraphs, lists, a picture,
 * blockquotes). Cells are read in order; in the `split` variant headings go to the left column
 * and everything else to the right. A paragraph holding only a link is a CTA: the CTAs of a run
 * sit in one row (the first is the filled button, a plain link becomes an arrow link).
 * Variants: `split` (heading left, text right), `center` (centred column: picture, gradient
 *   title, text, link — about intro / careers prompt), `cta` (heading, text, CTA row),
 *   `quote` (full-width small print with a bold lead).
 * Contract: design/components/landing-text.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

const isCta = (e) => e.matches('p') && e.querySelector('a')
  && e.textContent.trim() === e.querySelector('a').textContent.trim();

export default function decorate(block) {
  if (block.querySelector('.landing-text-inner')) return;
  const els = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => els.push(...cell.children));
  const split = block.classList.contains('split');
  const left = div('landing-text-head');
  const right = div('landing-text-body');
  let row = null;
  els.forEach((e) => {
    if (isCta(e)) {
      if (!row) {
        row = div('landing-text-actions');
        right.append(row);
      }
      if (e.querySelector('a.button')) row.append(e);
      else row.append(div('landing-text-link', e));
      return;
    }
    row = null;
    if (e.matches('picture') || e.querySelector('picture')) {
      right.append(div('landing-text-media', e));
    } else if (e.matches('h1, h2, h3, h4, h5, h6')) {
      (split ? left : right).append(div(`landing-text-${e.tagName.toLowerCase()}`, e));
    } else right.append(e);
  });
  const inner = div('landing-text-inner');
  if (left.children.length) inner.append(left);
  inner.append(right);
  block.replaceChildren(inner);
}
