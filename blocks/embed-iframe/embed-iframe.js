/**
 * Embed iframe: optional heading/intro, then an iframe built from the first
 * authored link (an embedded interactive table, chart or page). Without a
 * link, the authored content (for example a table) renders as-is.
 * @param {Element} block
 */
export default function decorate(block) {
  const header = document.createElement('div');
  header.className = 'embed-iframe-header';
  const frame = document.createElement('div');
  frame.className = 'embed-iframe-frame';

  let src;
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((el) => {
        const link = el.tagName === 'A' ? el : el.querySelector('a');
        const linkOnly = link && el.textContent.trim() === link.textContent.trim();
        if (!src && linkOnly && el.tagName !== 'TABLE' && !el.querySelector('table')) {
          src = link.href;
          return;
        }
        if (/^H[1-6]$/.test(el.tagName) || (el.tagName === 'P' && !frame.children.length && !src)) header.append(el);
        else frame.append(el);
      });
    });
  });

  block.replaceChildren();
  if (header.children.length) block.append(header);
  if (src) {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.loading = 'lazy';
    iframe.title = header.querySelector('h1, h2, h3, h4, h5, h6')?.textContent.trim() || 'Embedded content';
    iframe.setAttribute('allowfullscreen', '');
    frame.prepend(iframe);
    block.classList.add('embed-iframe-loaded');
  }
  if (frame.children.length) block.append(frame);
}
