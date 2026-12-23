/**
 * Hero title: legal title band (heading, optional "Last updated" line, optional pill CTA).
 * All cells merge into one `.hero-title-content` div; paragraphs are tagged so the
 * CTA (a lone link, or plain text that is not a "last updated"/date line) can sit
 * in the right-hand column on desktop.
 * @param {Element} block
 */
export default function decorate(block) {
  const content = document.createElement('div');
  content.className = 'hero-title-content';
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      if (cell.textContent.trim()) content.append(...cell.childNodes);
    });
  });

  content.querySelectorAll(':scope > p').forEach((p) => {
    const text = p.textContent.trim();
    const link = p.querySelector('a');
    const loneLink = link && link.textContent.trim() === text;
    const isUpdated = !loneLink && (/updated/i.test(text) || /\b\d{4}\b/.test(text));
    p.classList.add(isUpdated ? 'hero-title-updated' : 'hero-title-cta');
  });

  block.replaceChildren(content);
}
