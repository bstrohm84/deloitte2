/**
 * program-hero — full-width banner image (376 px tall, 200 px below 768 px).
 * Authored: one image per row; a second image is the mobile crop (art direction).
 * Variant `overlay` (careers / product / issue heroes): a further row of text (h1, subtitle,
 * lede, CTA) laid over the image; `split` keeps the image to the right of the text panel.
 * Contract: design/components/program-hero.json
 */
export default function decorate(block) {
  if (block.querySelector('.program-hero-media')) return;
  const textEls = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    [...cell.children].forEach((el) => {
      if (!el.matches('picture, img') && !el.querySelector('picture, img')) textEls.push(el);
    });
  });
  const pictures = [...block.querySelectorAll('picture, img')]
    .filter((el) => el.matches('picture') || !el.closest('picture'));
  const media = document.createElement('div');
  media.className = 'program-hero-media';
  pictures.forEach((pic, i) => {
    const w = document.createElement('div');
    w.className = i === 0 ? 'program-hero-image-lg' : 'program-hero-image-sm';
    w.append(pic);
    media.append(w);
    const img = pic.matches('img') ? pic : pic.querySelector('img');
    if (img) {
      img.loading = 'eager';
      if (i === 0) img.fetchPriority = 'high';
    }
  });
  if (pictures.length === 1) media.classList.add('program-hero-single');
  if (!textEls.length) {
    block.replaceChildren(media);
    return;
  }
  const text = document.createElement('div');
  text.className = 'program-hero-text';
  text.append(...textEls);
  const inner = document.createElement('div');
  inner.className = 'program-hero-inner';
  inner.append(text);
  block.replaceChildren(media, inner);
}
