'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
  Global motion system.
  - [data-reveal]: section parts rise 24px + fade, once, staggered 70ms (entrance → ease-out, 600ms marketing tier).
  - [data-hang]: the belt bar draws (scaleX) and capsules drop in with a soft overshoot (delight tier, rare).
  Reduced motion: everything visible, no travel. Failsafe class set in layout if this never runs.
*/
export default function Motion() {
  useEffect(() => {
    window.__fhyMotion = true;
    const root = document.documentElement;
    if (root.classList.contains('motion-fallback')) return; // failsafe already showed content
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 92%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07, overwrite: true }),
      });

      gsap.utils.toArray('[data-hang]').forEach((wrap) => {
        const bar = wrap.querySelector('.hang__bar path');
        const items = wrap.querySelectorAll('[data-hang-item]');
        const straps = wrap.querySelectorAll('.strap');
        const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'top 80%', once: true } });
        if (bar) {
          const len = bar.getTotalLength();
          gsap.set(bar, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(bar, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' });
        }
        if (straps.length) tl.from(straps, { scaleY: 0, duration: 0.4, ease: 'power2.out', stagger: Math.min(0.06, 0.3 / straps.length) }, '-=0.35');
        if (items.length) {
          // keep the whole group under ~0.9s: per-item stagger shrinks as the group grows
          const each = Math.min(0.12, 0.5 / items.length);
          tl.from(items, { y: -40, opacity: 0, duration: 0.7, ease: 'back.out(1.4)', stagger: each, clearProps: 'transform,opacity' }, '-=0.3');
        }
      });
    });

    // Safety: anything still hidden after load + 2.5s (e.g. a jump link past it) becomes visible.
    const t = setTimeout(() => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0 && getComputedStyle(el).opacity === '0') gsap.to(el, { opacity: 1, y: 0, duration: 0.3 });
      });
    }, 2500);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => { clearTimeout(t); mm.revert(); window.removeEventListener('load', refresh); };
  }, []);
  return null;
}
