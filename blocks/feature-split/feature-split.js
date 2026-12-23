/**
 * feature-split — picture beside a heading, text and CTA (careers band).
 * Variants: `panel` (black cta panel), `structure` (large image beside a text column),
 *   `news` (mint band, text left, video right — the picture is the poster).
 * @ew-exempt <p> video source link — configuration, rendered as the <video> source
 * Contract: design/components/feature-split.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector('.feature-split-media')) return;
  const els = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => els.push(...cell.children));
  const isPic = (e) => e.matches('picture, img') || e.querySelector('picture, img');
  // a paragraph holding only a link to an .mp4 is the media's video (about news band); the
  // picture is its poster
  const isVideo = (e) => e.matches('p') && e.children.length === 1
    && /\.(mp4|webm)(\?|#|$)/i.test(e.querySelector('a')?.getAttribute('href') || '');
  const videoP = els.find(isVideo);
  const pics = els.filter(isPic);
  const media = div('feature-split-media');
  pics.forEach((p, i) => {
    media.append(div(i === 0 ? 'feature-split-image-lg' : 'feature-split-image-sm', p));
  });
  if (pics.length === 1) media.classList.add('feature-split-media-single');
  if (videoP) {
    const video = document.createElement('video');
    video.controls = true;
    video.preload = 'none';
    video.playsInline = true;
    video.src = videoP.querySelector('a').getAttribute('href');
    const poster = media.querySelector('img');
    if (poster) video.poster = poster.currentSrc || poster.src;
    media.classList.add('feature-split-media-video');
    media.append(div('feature-split-video', video), div('feature-split-source', videoP));
  }
  const text = div('feature-split-text');
  els.filter((e) => !isPic(e) && e !== videoP).forEach((e) => {
    if (e.matches('h1, h2, h3, h4, h5, h6')) text.append(div('feature-split-title', e));
    else if (e.querySelector('a')) text.append(div('feature-split-action', e));
    else text.append(div('feature-split-body', e));
  });
  // two or more CTAs sit in one row (AU home careers band); a single CTA keeps its own wrapper
  const actions = [...text.querySelectorAll(':scope > .feature-split-action')];
  if (actions.length > 1) {
    const row = div('feature-split-actions');
    actions[0].before(row);
    row.append(...actions);
  }
  block.replaceChildren(div('feature-split-inner', media, text));
}
