/**
 * program-cta — call to action with a large image on the left (live cta standard-img--large--left).
 * Authored: one image per row (a second image is the mobile crop), then a row with the heading,
 * the text and the link(s).
 * Contract: design/components/program-cta.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .program-cta-image')) return;
  const pictures = [...block.querySelectorAll('picture, img')]
    .filter((el) => el.matches('picture') || !el.closest('picture'));
  const image = div('program-cta-image');
  pictures.forEach((pic, i) => {
    image.append(div(i === 0 ? 'program-cta-image-lg' : 'program-cta-image-sm', pic));
  });
  if (pictures.length === 1) image.classList.add('program-cta-single');

  const text = div('program-cta-text');
  const actions = div('program-cta-actions');
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    [...cell.children].forEach((el) => {
      if (el.matches('picture, img') || el.querySelector('picture, img')) return;
      if (el.matches('p') && el.querySelector('a')) {
        const a = el.querySelector('a');
        const i = document.createElement('i');
        i.className = 'icon-external-link';
        i.setAttribute('aria-hidden', 'true');
        a.append(' ', i);
        actions.append(el);
      } else if (el.textContent.trim()) {
        text.append(el);
      }
    });
  });
  block.replaceChildren(image, text, actions);
}
