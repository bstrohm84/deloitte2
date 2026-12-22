/**
 * video-hero — full-viewport looping video behind a centred statement and three CTAs.
 * Contract: design/components/video-hero.json
 * @ew-exempt <p> video source link (row 1) — configuration, rendered as the <video> source
 */
function div(className, ...children) {
  const d = document.createElement('div');
  d.className = className;
  d.append(...children);
  return d;
}

function aos(node) {
  node.dataset.aos = 'slide-up';
  node.dataset.aosEasing = 'linear';
  node.dataset.aosDuration = '400';
  return node;
}

function startAos(nodes) {
  const top = (el) => {
    let y = 0;
    for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
    return y;
  };
  const check = () => nodes.forEach((el) => {
    if (el.hasAttribute('data-aos-at-load')) return;
    el.classList.toggle('aos-animate', window.scrollY + window.innerHeight > top(el) + 120);
  });
  nodes.forEach((el) => {
    el.classList.add('aos-init');
    if (el.hasAttribute('data-aos-at-load')) el.classList.add('aos-animate');
  });
  window.addEventListener('scroll', () => requestAnimationFrame(check), { passive: true });
  if (document.readyState === 'complete') check();
  else window.addEventListener('load', check, { once: true });
}

export default function decorate(block) {
  if (block.querySelector('.video-hero-player')) return;
  const links = [...block.querySelectorAll('a[href]')];
  const source = links.find((a) => /\.(mp4|webm)(\?|#|$)/i.test(a.getAttribute('href')));
  const heading = block.querySelector('h1, h2, h3');
  const paras = [...block.querySelectorAll('p')]
    .filter((p) => !(source && p.contains(source)));
  const ctas = paras.filter((p) => p.querySelector('a'));
  const lede = paras.filter((p) => !p.querySelector('a') && p.textContent.trim());

  const player = div('video-hero-player');
  player.setAttribute('aria-label', 'Video Player');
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
    video.src = source.getAttribute('href');
    player.append(video);
    // the live player (video.js) starts playback from script, even off-screen
    const play = () => {
      const p = video.play();
      if (p) p.catch(() => {});
    };
    if (video.readyState >= 2) play();
    else video.addEventListener('canplay', play, { once: true });
    play();
  }

  const text = div('video-hero-text');
  const animated = [];
  if (heading) {
    const w = aos(div('video-hero-title', heading));
    text.append(w);
    animated.push(w);
  }
  lede.forEach((p) => {
    const w = aos(div('video-hero-lede', p));
    text.append(w);
    animated.push(w);
  });
  if (ctas.length) {
    const row = aos(div('video-hero-cta', ...ctas));
    row.setAttribute('data-aos-at-load', '');
    text.append(row);
    animated.push(row);
  }
  block.replaceChildren(player, div('video-hero-overlay', text));
  startAos(animated);
}
