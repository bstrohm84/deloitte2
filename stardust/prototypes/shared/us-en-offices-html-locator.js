/* Global office locations — page behaviours (owned by the us-en-offices-html archetype).
   Back to top: lifted from the scroll-to-top clientlib (active while scrollY >= innerHeight and the viewport
   bottom is more than 500 px above the body end). Region filter: the filter-v2 bar's dropdown (< 1024) and tabs. */
(() => {
  const btt = document.querySelector('.back-to-top');
  if (btt) {
    let queued = false;
    const update = () => {
      const on = window.scrollY >= window.innerHeight
        && window.scrollY + window.innerHeight < document.body.offsetHeight - 500;
      btt.classList.toggle('back-to-top--active', on);
    };
    window.addEventListener('scroll', () => {
      if (!queued) { queued = true; requestAnimationFrame(() => { update(); queued = false; }); }
    }, { passive: true });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const first = document.querySelector('a[href], button:not([disabled])');
      if (first) first.focus({ preventScroll: true });
    });
  }

  const nav = document.querySelector('.ol-filter__nav');
  if (nav) {
    const toggle = nav.querySelector('.ol-filter__toggle');
    const label = nav.querySelector('.ol-filter__label');
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    // region tabs (observed on live: the clicked tab takes .active and only that region's countries render)
    const tabs = [...nav.querySelectorAll('[role="tab"][data-filter]')];
    const regions = [...document.querySelectorAll('.ol-region[data-region]')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
      });
      const f = tab.dataset.filter;
      regions.forEach((r) => { r.hidden = f !== 'all' && r.dataset.region !== f; });
      label.textContent = tab.textContent.trim();
      toggle.setAttribute('aria-label', label.textContent);
      setOpen(false);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', (e) => { e.preventDefault(); select(t); });
      t.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const n = tabs[(i + d + tabs.length) % tabs.length];
        n.focus();
        select(n);
      });
    });
  }

  // filter bar: .sticky once the locator reaches the fixed 48 px header (live adds it on scroll; position: sticky; top: 48px)
  const bar = document.querySelector('.ol-filter');
  const locator = document.querySelector('.ol-locator');
  if (bar && locator) {
    const stick = () => bar.classList.toggle('sticky', locator.getBoundingClientRect().top <= 48);
    window.addEventListener('scroll', stick, { passive: true });
    stick();
  }
})();
