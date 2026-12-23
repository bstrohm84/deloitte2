/**
 * CTA banner: heading with a call-to-action button on the same line,
 * a divider, then a supporting text paragraph.
 * @param {Element} block
 */
export default function decorate(block) {
  const head = document.createElement('div');
  head.className = 'cta-banner-head';
  const title = document.createElement('div');
  title.className = 'cta-banner-title';
  const actions = document.createElement('div');
  actions.className = 'cta-banner-actions';
  const body = document.createElement('div');
  body.className = 'cta-banner-body';

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((el) => {
        const link = el.tagName === 'A' ? el : el.querySelector('a');
        const isLinkOnly = link && el.textContent.trim() === link.textContent.trim();
        if (/^H[1-6]$/.test(el.tagName)) title.append(el);
        else if (isLinkOnly) {
          link.classList.add('button');
          const p = document.createElement('p');
          p.className = 'button-container';
          p.append(link);
          actions.append(p);
        } else if (el.textContent.trim()) body.append(el);
      });
    });
  });

  head.append(title);
  if (actions.children.length) head.append(actions);
  block.replaceChildren(head);
  if (body.children.length) block.append(body);
}
