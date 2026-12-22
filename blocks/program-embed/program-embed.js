/**
 * program-embed — a third-party player or chart (YouTube, Infogram) from one authored link,
 * loaded when it nears the viewport. Authored: one cell — optional heading / text, the link.
 * Variants: `chart` (Infogram height), `beside` (the text column left, the player right).
 * Contract: design/components/program-embed.json
 */
const PROVIDERS = [
  [/youtube\.com|youtu\.be/, 'youtube'],
  [/infogram\.com/, 'infogram'],
];

function embedSrc(href) {
  const u = new URL(href, window.location.href);
  if (/youtu\.be$/.test(u.hostname)) return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
  if (/youtube\.com$/.test(u.hostname)) {
    if (u.pathname.startsWith('/embed/')) return u.href;
    const list = u.searchParams.get('list');
    const v = u.searchParams.get('v');
    if (v) return `https://www.youtube.com/embed/${v}`;
    if (list) return `https://www.youtube.com/embed/videoseries?list=${list}`;
  }
  if (/infogram\.com$/.test(u.hostname) && !u.pathname.startsWith('/_/')) {
    return `https://e.infogram.com/${u.pathname.replace(/^\//, '')}?src=embed`;
  }
  return u.href;
}

function buildEmbed(link) {
  const provider = PROVIDERS.find(([re]) => re.test(link.href));
  const frame = document.createElement('div');
  frame.className = `program-embed-frame program-embed-${provider ? provider[1] : 'other'}`;
  const load = () => {
    if (frame.querySelector('iframe')) return;
    const iframe = document.createElement('iframe');
    iframe.src = embedSrc(link.href);
    iframe.title = link.textContent.trim() || 'Embedded content';
    iframe.loading = 'lazy';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.setAttribute('allowfullscreen', '');
    frame.append(iframe);
  };
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      load();
    }
  }, { rootMargin: '300px' });
  io.observe(frame);
  return frame;
}

export default function decorate(block) {
  if (block.querySelector('.program-embed-frame')) return;
  const link = [...block.querySelectorAll('a[href]')].reverse()
    .find((a) => PROVIDERS.some(([re]) => re.test(a.href)));
  if (!link) return;
  const holder = link.closest('p') || link;
  const frame = buildEmbed(link);
  // the authored link stays in the DOM (EW1/EW3) as the frame's caption, visually hidden
  holder.classList.add('program-embed-source');
  const text = document.createElement('div');
  text.className = 'program-embed-text';
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    [...cell.children].forEach((el) => { if (el !== holder) text.append(el); });
  });
  frame.append(holder);
  const inner = document.createElement('div');
  inner.className = 'program-embed-inner';
  if (text.children.length) inner.append(text);
  inner.append(frame);
  block.replaceChildren(inner);
}
