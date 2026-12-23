/**
 * ev-related — grey related-content band holding one rounded white card (text column +
 * media column) and a title slot; on the live event pages the card ships empty, so an
 * empty block renders the same band. Authored content, when present, is classified by
 * content: pictures → media column, headings/paragraphs/links → text column.
 * Headings alone (live "Our thinking" band, card hidden) fill the title slot and the empty
 * card is not rendered (`ev-related-titled`).
 * Contract: design/components/ev-related.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector('.ev-related-inner')) return;
  const els = [...block.querySelectorAll(':scope > div > div > *')];
  const media = [];
  const text = [];
  els.forEach((el) => {
    const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
    if (pic && !el.textContent.trim()) media.push(pic);
    else text.push(el);
  });
  if (text.length && !media.length && text.every((e) => e.matches('h1, h2, h3, h4, h5, h6'))) {
    block.classList.add('ev-related-titled');
    block.replaceChildren(div('ev-related-inner', div('ev-related-title', ...text)));
    return;
  }
  const textCol = div('ev-related-col', div('ev-related-text', ...text));
  const mediaCol = div('ev-related-col ev-related-media', ...media);
  const card = div('ev-related-card', div('ev-related-row', textCol, mediaCol));
  const inner = div('ev-related-inner', card, div('ev-related-title'));
  if (text.length || media.length) block.classList.add('ev-related-filled');
  block.replaceChildren(inner);
}
