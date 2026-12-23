/**
 * svc-hero — listing page hero: image band with a dark left-to-right gradient and the
 * page title plus lede on its left half (stacked under the image on narrow screens).
 * Contract: design/components/svc-hero.json
 *
 * Authoring rows: 1. wide image (desktop) 2. narrow image (mobile, optional)
 *   3. h1 + lede paragraphs.
 * Variants: padded (extra space round the text below 1024px, events hub).
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function wrapNode(node, className) {
  return div(className, node);
}

export default function decorate(block) {
  if (block.querySelector('.svc-hero-media')) return;
  const pictures = [...block.querySelectorAll('picture')];
  const heading = block.querySelector('h1, h2');
  const paras = [...block.querySelectorAll('p')].filter((p) => !p.querySelector('picture, img'));

  const bg = div('svc-hero-bg');
  pictures.forEach((pic, i) => {
    bg.append(wrapNode(pic, i === 0 ? 'svc-hero-image-lg' : 'svc-hero-image-sm'));
    const img = pic.querySelector('img');
    if (img) {
      img.loading = 'eager';
      if (i === 0) img.fetchPriority = 'high';
    }
  });
  if (pictures.length === 1) bg.classList.add('svc-hero-bg-single');

  const col = div('svc-hero-col');
  if (heading) col.append(wrapNode(heading, 'svc-hero-title'));
  if (paras.length) {
    col.append(div('svc-hero-text', ...paras.map((p) => wrapNode(p, 'svc-hero-para'))));
  }

  block.replaceChildren(div(
    'svc-hero-media',
    bg,
    div('svc-hero-overlay'),
    div('svc-hero-inner', div('svc-hero-row', col)),
  ));
}
