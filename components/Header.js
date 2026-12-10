'use client';
import { useEffect, useState } from 'react';
import { nav } from '@/data/site';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    const contact = document.getElementById('contact');
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean);
    const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 84;

    const onScroll = () => {
      const h = headerH();
      setSolid(hero ? hero.getBoundingClientRect().bottom <= h + 1 : true);
      // hide once contact reaches the header line (contact + footer own the last screen)
      setHidden(contact ? contact.getBoundingClientRect().top <= h - 1 : false);
      let cur = '';
      for (const s of sections) if (s.getBoundingClientRect().top <= h + 2) cur = s.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`header${solid ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
        <a href="#top" className="header__brand" aria-label="FlyHighYoga — back to top">
          <span className="logo" />
        </a>
        <nav className="header__nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
          <a href="#belt" className="btn btn--lime header__cta">Get the Belt</a>
        </nav>
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
          <span />
        </button>
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu__top">
          <span className="logo" style={{ height: 34 }} />
          <button className="close-btn" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>×</button>
        </div>
        <nav aria-label="Mobile">
          {[{ id: 'belt', label: 'The Belt' }, ...nav].map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{n.label}</a>
          ))}
        </nav>
        <a href="#belt" className="btn btn--lime" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Get the Belt</a>
      </div>
    </>
  );
}
