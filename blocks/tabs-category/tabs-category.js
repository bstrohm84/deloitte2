import { createOptimizedPicture } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

let instance = 0;

function fragmentPath(cell) {
  const links = cell.querySelectorAll('a');
  if (links.length !== 1) return null;
  if (cell.textContent.trim() !== links[0].textContent.trim()) return null;
  const url = new URL(links[0].href, window.location.href);
  if (url.origin !== window.location.origin || !url.pathname.includes('/fragments/')) return null;
  return url.pathname.replace(/\.(plain\.)?html$/, '');
}

async function fetchFragment(path) {
  const fragment = await loadFragment(path);
  if (fragment) return fragment;
  // local preview serves imported content under /content; authored links omit that root
  const { pathname } = window.location;
  if (pathname.startsWith('/content/') && !path.startsWith('/content/')) {
    return loadFragment(`/content${path}`);
  }
  return null;
}

async function fillPanel(panel, cell) {
  const path = cell ? fragmentPath(cell) : null;
  if (path) {
    const fragment = await fetchFragment(path);
    if (fragment) {
      panel.append(...fragment.childNodes);
      return;
    }
  }
  if (cell) panel.append(...cell.childNodes);
}

export default async function decorate(block) {
  instance += 1;
  const id = `tabs-category-${instance}`;
  const rows = [...block.children];

  const tablist = document.createElement('div');
  tablist.className = 'tabs-category-list';
  tablist.setAttribute('role', 'tablist');

  const panels = document.createElement('div');
  panels.className = 'tabs-category-panels';

  const tabs = [];
  const fills = [];

  rows.forEach((row, i) => {
    const [labelCell, contentCell] = row.children;
    const labelLink = labelCell?.querySelector('a');

    // a row with only a link label and no panel is a navigation tab
    if (!contentCell && labelLink) {
      const tab = document.createElement('a');
      tab.href = labelLink.href;
      tab.className = 'tabs-category-tab';
      tab.textContent = labelLink.textContent.trim();
      const { pathname } = new URL(labelLink.href, window.location.href);
      if (pathname === window.location.pathname) tab.setAttribute('aria-current', 'page');
      tablist.append(tab);
      row.remove();
      return;
    }

    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'tabs-category-tab';
    tab.id = `${id}-tab-${i}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `${id}-panel-${i}`);
    tab.textContent = labelCell ? labelCell.textContent.trim() : '';

    const panel = document.createElement('div');
    panel.className = 'tabs-category-panel';
    panel.id = `${id}-panel-${i}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    fills.push(fillPanel(panel, contentCell));

    tablist.append(tab);
    panels.append(panel);
    tabs.push({ tab, panel });
    row.remove();
  });

  const select = (idx) => {
    tabs.forEach(({ tab, panel }, j) => {
      const active = j === idx;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panel.hidden = !active;
    });
  };

  tabs.forEach(({ tab }, idx) => {
    tab.addEventListener('click', () => select(idx));
    tab.addEventListener('keydown', (e) => {
      const keys = block.classList.contains('vertical') ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
      const dir = { [keys[0]]: -1, [keys[1]]: 1 }[e.key];
      if (!dir) return;
      e.preventDefault();
      const nextIdx = (idx + dir + tabs.length) % tabs.length;
      select(nextIdx);
      tabs[nextIdx].tab.focus();
    });
  });

  block.append(tablist);
  if (tabs.length) {
    block.append(panels);
    select(0);
  } else {
    block.classList.add('tabs-category-nav');
  }

  await Promise.all(fills);

  // vertical: the panel's text reads as a description under its tab (media stays in the panel)
  if (block.classList.contains('vertical')) {
    tabs.forEach(({ tab, panel }) => {
      const texts = [...panel.children].filter((el) => el.tagName === 'P'
        && !el.querySelector('picture, img, video, iframe, a, button, input, select, textarea'));
      if (!texts.length) return;
      const label = document.createElement('span');
      label.className = 'tabs-category-label';
      label.id = `${tab.id}-label`;
      label.textContent = tab.textContent;
      const desc = document.createElement('span');
      desc.className = 'tabs-category-desc';
      desc.id = `${tab.id}-desc`;
      texts.forEach((p) => {
        const line = document.createElement('span');
        line.append(...p.childNodes);
        desc.append(line);
        p.remove();
      });
      tab.replaceChildren(label, desc);
      tab.setAttribute('aria-labelledby', label.id);
      tab.setAttribute('aria-describedby', desc.id);
    });
  }

  block.querySelectorAll('.tabs-category-panel picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
