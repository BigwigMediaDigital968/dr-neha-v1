'use client';
import { useEffect } from 'react';

/* Entrance for the parts of each section: every [data-reveal] child of a
   [data-reveal-group] rises in turn as the group enters. Content is visible
   without script: the hidden state only applies under html.js.
   A MutationObserver also picks up elements added later (hot reload,
   client-rendered parts), so nothing is left hidden. */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const show = (el) => el.classList.add('in');
    let io = null;
    if (!reduce && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const group = el.closest('[data-reveal-group]');
            const peers = group ? [...group.querySelectorAll('[data-reveal]')] : [el];
            const i = Math.max(0, peers.indexOf(el));
            el.style.setProperty('--delay', `${Math.min(i, 6) * 80}ms`);
            show(el);
            io.unobserve(el);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
      );
    }

    const track = (scope) => {
      const els = scope.matches?.('[data-reveal]') ? [scope] : [];
      els.push(...(scope.querySelectorAll?.('[data-reveal]:not(.in)') ?? []));
      els.forEach((el) => (io ? io.observe(el) : show(el)));
    };
    track(document);

    const mo = new MutationObserver((muts) =>
      muts.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && track(n)))
    );
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io?.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
