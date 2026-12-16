(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');

  // Sticky header background after scroll
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    links.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Scroll reveal with sibling stagger
  const items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
        el.style.setProperty('--d', `${Math.max(0, siblings.indexOf(el)) * 80}ms`);
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // Hide the mobile bar while the hero CTAs or booking section are visible
  const bar = document.querySelector('.mobile-bar');
  const watch = [document.querySelector('.hero .btn-row'), document.getElementById('book')].filter(Boolean);
  if (bar && 'IntersectionObserver' in window) {
    const visible = new Set();
    const barIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      bar.classList.toggle('hide', visible.size > 0);
    });
    watch.forEach((el) => barIO.observe(el));
  }

  // Fit the giant wordmark to its container width
  const wm = document.querySelector('.wm-text');
  const fitWordmark = () => {
    if (!wm) return;
    wm.style.fontSize = '';
    const avail = wm.parentElement.clientWidth - parseFloat(getComputedStyle(wm.parentElement).paddingLeft) * 2;
    const ratio = avail / wm.scrollWidth;
    if (ratio < 1 || ratio > 1.02) wm.style.fontSize = `${parseFloat(getComputedStyle(wm).fontSize) * ratio * 0.99}px`;
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitWordmark);
  window.addEventListener('resize', fitWordmark);

  // Flag placeholder links in dev so they're easy to spot
  document.querySelectorAll('[data-placeholder]').forEach((a) => {
    a.title = `Placeholder: ${a.dataset.placeholder} to be added`;
  });
})();
