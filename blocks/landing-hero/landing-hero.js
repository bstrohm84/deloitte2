/**
 * landing-hero — landing page banner (live premium-initiatives hero / cta bg-img hero): a looping
 * background video or a background image, the page title, subtitle, lede and CTAs on the left.
 * Authored rows, classified by content (any may be omitted):
 *   - a paragraph holding only a link to an .mp4 = the background video (muted autoplay loop)
 *   - picture(s) = the background image (a second picture is the narrow-screen crop)
 *   - the text: the first heading is the title, further headings the subtitle, paragraphs the
 *     lede, paragraphs holding a link the CTAs
 * Variants: `gradient` (dark left-to-right gradient over the image, alliances).
 * @ew-exempt <p> video source link — configuration, rendered as the <video> source
 * Contract: design/components/landing-hero.json
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

export default function decorate(block) {
  if (block.querySelector('.landing-hero-media')) return;
  const links = [...block.querySelectorAll('a[href]')];
  const source = links.find((a) => /\.(mp4|webm)(\?|#|$)/i.test(a.getAttribute('href')));
  const sourceP = source ? source.closest('p') : null;
  const pictures = [...block.querySelectorAll('picture')];
  const headings = [...block.querySelectorAll('h1, h2, h3, h4, h5, h6')];
  const paras = [...block.querySelectorAll('p')]
    .filter((p) => p !== sourceP && !p.querySelector('picture'));

  const media = div('landing-hero-media');
  pictures.forEach((pic, i) => {
    media.append(div(i === 0 ? 'landing-hero-image-lg' : 'landing-hero-image-sm', pic));
    const img = pic.querySelector('img');
    if (img) {
      img.loading = 'eager';
      if (i === 0) img.fetchPriority = 'high';
    }
  });
  if (pictures.length === 1) media.classList.add('landing-hero-media-single');
  if (source) {
    const video = document.createElement('video');
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('aria-hidden', 'true');
    video.src = source.getAttribute('href');
    media.append(video);
    const play = () => {
      const p = video.play();
      if (p) p.catch(() => {});
    };
    if (video.readyState >= 2) play();
    else video.addEventListener('canplay', play, { once: true });
    play();
  }

  const text = div('landing-hero-text');
  headings.forEach((h, i) => text.append(div(i === 0 ? 'landing-hero-title' : 'landing-hero-subtitle', h)));
  const ctas = paras.filter((p) => p.querySelector('a'));
  paras.filter((p) => !p.querySelector('a') && p.textContent.trim())
    .forEach((p) => text.append(div('landing-hero-lede', p)));
  if (ctas.length) text.append(div('landing-hero-actions', ...ctas));

  const kept = sourceP ? [div('landing-hero-source', sourceP)] : [];
  block.replaceChildren(media, div('landing-hero-overlay'), div('landing-hero-content', text), ...kept);
}
