'use client';
import { contact as c, nav } from '@/data/site';
import { emit } from './events';
import { Social } from './Icons';

const legal = [
  { key: 'shipping', label: 'Shipping & Returns' },
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms of Service' },
  { key: 'training', label: 'Teacher Trainings Terms & Conditions' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <a href="#top" aria-label="FlyHighYoga — back to top" style={{ color: 'inherit' }}><span className="logo" /></a>
        <nav aria-label="Footer">
          <a href="#belt">The Belt</a>
          {nav.filter((n) => n.id !== 'contact').map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </nav>
        <div className="socials">
          {c.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`FlyHighYoga on ${s.label}`}><Social name={s.label} /></a>
          ))}
        </div>
      </div>
      <div className="footer__base">
        <span>Copyright © 2026 FlyHighYoga ®</span>
        <div className="footer__legal">
          {legal.map((l) => <button key={l.key} onClick={() => emit('legal', l.key)}>{l.label}</button>)}
        </div>
      </div>
    </footer>
  );
}
