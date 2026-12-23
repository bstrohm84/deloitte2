import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * video-playlist — a main video player with a strip of selectable episode thumbnails,
 * plus an intro (heading and text) beside it.
 * Row with no video link = intro. Every other row = one episode:
 * thumbnail picture | title, optional duration (e.g. 2:30) and the video link.
 */

function optimizePictures(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '900' }]));
  });
}

function isStream(href) {
  return /\.mpd(\?|#|$)/i.test(href);
}

function embedUrl(href) {
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch (e) {
    return href;
  }
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'youtu.be') return `https://www.youtube.com/embed/${url.pathname.slice(1)}?autoplay=1&rel=0`;
  if (host.endsWith('youtube.com')) {
    const id = url.searchParams.get('v') || url.pathname.split('/').pop();
    return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  }
  if (host.endsWith('vimeo.com')) {
    return `https://player.vimeo.com/video/${url.pathname.split('/').filter(Boolean).pop()}?autoplay=1`;
  }
  return url.href;
}

function buildPlayer(href, title) {
  if (/\.(mp4|webm|m3u8)(\?|#|$)/i.test(href)) {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.src = href;
    video.setAttribute('aria-label', title);
    return video;
  }
  const iframe = document.createElement('iframe');
  iframe.src = embedUrl(href);
  iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  iframe.allowFullscreen = true;
  iframe.title = title;
  return iframe;
}

function parseEpisode(row) {
  const link = row.querySelector('a[href]');
  const picture = row.querySelector('picture');
  const href = link.getAttribute('href');
  const texts = [...row.querySelectorAll('h1, h2, h3, h4, h5, h6, p')]
    .filter((el) => !el.querySelector('picture') && el.textContent.trim());
  let duration = '';
  let title = '';
  texts.forEach((el) => {
    const t = el.textContent.trim();
    if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(t)) duration = t;
    else if (!title && !(el.contains(link) && t === href)) title = t;
  });
  if (!title) title = (picture && picture.querySelector('img')?.alt) || 'Video';
  return {
    href, picture, duration, title,
  };
}

export default function decorate(block) {
  if (block.querySelector('.video-playlist-player')) return;
  optimizePictures(block);

  const rows = [...block.children];
  const intro = document.createElement('div');
  intro.className = 'video-playlist-intro';
  const episodes = [];
  rows.forEach((row) => {
    // an episode row holds a video link plus a thumbnail (or at least no intro heading)
    const isEpisode = row.querySelector('a[href]')
      && (row.querySelector('picture') || !row.querySelector('h1, h2, h3'));
    if (isEpisode) {
      episodes.push(parseEpisode(row));
      return;
    }
    [...row.children].forEach((cell) => intro.append(...cell.childNodes));
  });

  const main = document.createElement('div');
  main.className = 'video-playlist-main';
  const player = document.createElement('div');
  player.className = 'video-playlist-player';
  main.append(player);

  const list = document.createElement('ul');
  list.className = 'video-playlist-list';

  const select = (index, autoplay) => {
    const ep = episodes[index];
    if (!ep) return;
    [...list.children].forEach((li, i) => {
      li.classList.toggle('is-active', i === index);
      li.querySelector('button').setAttribute('aria-current', i === index ? 'true' : 'false');
    });
    player.classList.remove('is-playing');
    const stream = isStream(ep.href);
    if ((autoplay || !ep.picture) && !stream) {
      player.replaceChildren(buildPlayer(ep.href, ep.title));
      player.classList.add('is-playing');
      return;
    }
    const poster = document.createElement('div');
    poster.className = 'video-playlist-poster';
    if (ep.picture) poster.append(ep.picture.cloneNode(true));
    let play;
    if (stream) {
      // Dynamic Media DASH stream: no in-page player, the play overlay opens the stream
      play = document.createElement('a');
      play.href = ep.href;
      play.target = '_blank';
      play.rel = 'noopener';
      play.title = `${ep.title} (opens in a new window)`;
    } else {
      play = document.createElement('button');
      play.type = 'button';
      play.title = ep.title;
      play.addEventListener('click', () => select(index, true));
    }
    play.className = 'video-playlist-play';
    play.setAttribute('aria-label', 'Play video');
    player.replaceChildren(poster, play);
  };

  episodes.forEach((ep, i) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-playlist-item';
    const thumb = document.createElement('span');
    thumb.className = 'video-playlist-thumb';
    if (ep.picture) thumb.append(ep.picture);
    if (ep.duration) {
      const d = document.createElement('span');
      d.className = 'video-playlist-duration';
      d.textContent = ep.duration;
      thumb.append(d);
    }
    const label = document.createElement('span');
    label.className = 'video-playlist-title';
    label.textContent = ep.title;
    button.append(thumb, label);
    button.addEventListener('click', () => select(i, true));
    li.append(button);
    list.append(li);
  });
  if (episodes.length > 1) main.append(list);

  block.replaceChildren(main);
  if (intro.textContent.trim()) block.append(intro);
  select(0, false);
}
