/**
 * hero-fixed — full-viewport campaign hero, fixed behind the following sections.
 * Contract: design/components/hero-fixed.json
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

/* entrance (live cta.js): background fades in over 600 ms after 1 s, then the text rises;
   past 2 s after navigation it is immediate. */
function entrance(block, media, parts) {
  const finish = () => {
    parts.forEach((p) => p.classList.add('anim-end'));
    media.classList.add('anim-end');
  };
  const start = () => {
    if (performance.now() > 2000) {
      finish();
      return;
    }
    setTimeout(() => {
      let done = false;
      const end = () => {
        if (!done) {
          done = true;
          finish();
        }
      };
      media.style.transition = 'opacity 600ms';
      media.style.opacity = '1';
      media.addEventListener('transitionend', end, { once: true });
      setTimeout(end, 650);
    }, 1000);
  };
  const img = [...media.querySelectorAll('img')].find((i) => i.offsetParent !== null)
    || media.querySelector('img');
  if (!img || img.complete) start();
  else {
    img.addEventListener('load', start, { once: true });
    img.addEventListener('error', start, { once: true });
  }
}

export default function decorate(block) {
  if (block.querySelector('.hero-fixed-media')) return;
  const pictures = [...block.querySelectorAll('picture')];
  const heading = block.querySelector('h1, h2');
  // a further heading under the title is its subtitle (AU home: h1 + h2)
  const subtitles = [...block.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter((h) => h !== heading);
  const paras = [...block.querySelectorAll('p')].filter((p) => !p.querySelector('picture'));
  const ctas = paras.filter((p) => p.querySelector('a'));
  const lede = paras.filter((p) => !p.querySelector('a'));

  const bg = div('hero-fixed-bg');
  pictures.forEach((pic, i) => {
    bg.append(wrapNode(pic, i === 0 ? 'hero-fixed-image-lg' : 'hero-fixed-image-sm'));
    const img = pic.querySelector('img');
    if (img) {
      img.loading = 'eager';
      if (i === 0) img.fetchPriority = 'high';
    }
  });
  if (pictures.length === 1) bg.classList.add('hero-fixed-bg-single');

  const text = div('hero-fixed-text');
  if (heading) text.append(wrapNode(heading, 'hero-fixed-title'));
  subtitles.forEach((h) => text.append(wrapNode(h, 'hero-fixed-subtitle')));
  lede.forEach((p) => text.append(wrapNode(p, 'hero-fixed-lede')));
  if (ctas.length) text.append(div('hero-fixed-actions', ...ctas));

  const media = div(
    'hero-fixed-media',
    bg,
    div('hero-fixed-gradient'),
    div('hero-fixed-content', text),
  );
  block.replaceChildren(media);

  entrance(block, media, [...text.children]);
  const onScroll = () => requestAnimationFrame(() => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    block.classList.toggle('non-visible', y > block.offsetTop + block.offsetHeight);
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pageshow', onScroll);
  onScroll();
}
