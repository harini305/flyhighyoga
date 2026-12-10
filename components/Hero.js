'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { hero } from '@/data/site';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // One zoom wrapper for every slide (no per-image scale = no shake).
        gsap.fromTo('.hero__frame', { scale: 1 }, { scale: 1.04, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1, force3D: true });
        // Opacity-only crossfade, 6s per slide.
        const imgs = gsap.utils.toArray('.hero__frame img');
        let i = 0;
        const next = () => {
          const cur = imgs[i];
          i = (i + 1) % imgs.length;
          gsap.set(imgs[i], { zIndex: 2 });
          gsap.set(cur, { zIndex: 1 });
          gsap.to(imgs[i], { opacity: 1, duration: 1.4, ease: 'sine.inOut', onComplete: () => gsap.set(cur, { opacity: 0 }) });
        };
        const timer = setInterval(next, 6000);
        // Headline entrance (first load only).
        gsap.from('.hero__content > *', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, delay: 0.15 });
        gsap.from('.hero__facts p', { y: 16, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07, delay: 0.5 });
        return () => clearInterval(timer);
      });
    },
    { scope: root }
  );

  return (
    <section id="top" className="hero" ref={root} aria-label="FlyHighYoga">
      <div className="hero__frame">
        {hero.slides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={i === 0 ? s.alt : ''}
            className={i === 0 ? 'is-first' : ''}
            fetchPriority={i === 0 ? 'high' : 'low'}
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            style={{ '--pos-m': s.posM }}
          />
        ))}
      </div>
      <div className="hero__scrim" />
      <div className="hero__content">
        <h1>{hero.title}</h1>
        <p className="hero__lead">{hero.lead}</p>
        <div className="hero__actions">
          <a href="#belt" className="btn btn--lime">Get the FlyHighYoga Belt</a>
          <a href="#trainings" className="btn btn--ghost">Join Trainings &amp; Workshops</a>
        </div>
      </div>
      <div className="hero__facts">
        {hero.facts.map((f) => <p key={f}>{f}</p>)}
      </div>
    </section>
  );
}
