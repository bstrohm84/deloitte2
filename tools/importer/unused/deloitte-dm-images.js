/* eslint-disable */
/* global WebImporter */

/**
 * Deloitte (www.deloitte.com) Dynamic Media / Scene7 image transformer.
 *
 * afterTransform only (parsers need the <img> nodes before then). Rewrites
 * each <img> whose src is a Dynamic Media image URL (media.deloitte.com
 * /is/image/... Scene7, or DM Open API delivery URLs) into an anchor that
 * survives markdown, so the DM URL and its parameters stay as-is:
 *   - unlinked image: <a href="DM-URL" title="alt">DM-URL</a> (no title when
 *     alt is empty); DA content import turns it into a DA link-image.
 *   - linked image (the image is the sole meaningful descendant of a link):
 *     keep the link href, set title to the DM URL, link text = alt (or
 *     "Image without alt text" when alt is empty).
 *   - an image inside an anchor that also has other content is left as-is
 *     (mixed-content anchor) and a warning is logged.
 */

const EMPTY_ALT_SENTINEL = 'Image without alt text';

function detectDynamicMediaUrl(urlStr) {
  if (typeof urlStr !== 'string') return false;
  if (!/^(https?:\/\/|\/\/)/i.test(urlStr)) return false;
  let u;
  try {
    u = new URL(urlStr, 'https://x/');
  } catch (e) {
    return false;
  }
  if (u.pathname.startsWith('/is/image/')) return 'scene7';
  if (/^delivery-p\d+-e\d+\.adobeaemcloud\.com$/.test(u.hostname)
      && u.pathname.startsWith('/adobe/assets/urn:')) {
    return 'dm-openapi';
  }
  return false;
}

function isDynamicMediaImageUrl(urlStr) {
  const family = detectDynamicMediaUrl(urlStr);
  if (family !== 'dm-openapi') return family === 'scene7';
  const { pathname } = new URL(urlStr, 'https://x/');
  return /^\/adobe\/assets\/urn:[^/]+\/(original\/)?as\/[^/]+$/.test(pathname)
    && !/\.(mp4|m4v|mov|webm|m3u8|mpd)$/i.test(pathname);
}

const INLINE_WRAPPERS = new Set(['PICTURE']);
const WRAPPER_SIBLINGS = new Set(['SOURCE']);

// Anchor carrying the image as its sole meaningful descendant (through
// <picture> wrappers), or null.
function findLinkedCarrier(img) {
  let node = img;
  let parent = img.parentElement;
  while (parent && INLINE_WRAPPERS.has(parent.tagName)) {
    for (const child of parent.children) {
      if (child !== node && !WRAPPER_SIBLINGS.has(child.tagName)) return null;
    }
    node = parent;
    parent = parent.parentElement;
  }
  if (!parent || parent.tagName !== 'A') return null;
  if (parent.children.length !== 1 || parent.children[0] !== node) return null;
  if (parent.textContent.trim() !== '') return null;
  return parent;
}

// Image source as written in the page (absolute), falling back to the
// first srcset candidate.
function dmSourceOf(img) {
  const src = (img.getAttribute('src') || '').trim();
  if (src) return src.startsWith('//') ? `https:${src}` : src;
  const srcset = (img.getAttribute('srcset') || '').trim();
  if (!srcset) return '';
  const first = srcset.split(',')[0].trim().split(/\s+/)[0] || '';
  return first.startsWith('//') ? `https:${first}` : first;
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'afterTransform') return;
  if (!element) return;
  const document = element.ownerDocument;
  if (!document) return;

  const imgs = [...element.querySelectorAll('img')];
  imgs.forEach((img) => {
    if (!img.isConnected) return;
    const dmUrl = dmSourceOf(img);
    if (!isDynamicMediaImageUrl(dmUrl)) return;
    const alt = (img.getAttribute('alt') || '').trim();

    const linked = findLinkedCarrier(img);
    if (linked) {
      linked.setAttribute('title', dmUrl);
      linked.textContent = alt || EMPTY_ALT_SENTINEL;
      return;
    }

    if (img.closest('a')) {
      // Mixed-content anchor: replacing the image would nest links.
      // eslint-disable-next-line no-console
      console.warn(`[deloitte-dm-images] skipped DM image inside mixed-content link: ${dmUrl}`);
      return;
    }

    const a = document.createElement('a');
    a.setAttribute('href', dmUrl);
    if (alt) a.setAttribute('title', alt);
    a.textContent = dmUrl;

    // Replace the whole <picture> when the image is its only real content.
    const picture = img.parentElement && img.parentElement.tagName === 'PICTURE'
      ? img.parentElement : null;
    const target = picture
      && [...picture.children].every((c) => c === img || c.tagName === 'SOURCE')
      ? picture : img;
    target.replaceWith(a);
  });
}
