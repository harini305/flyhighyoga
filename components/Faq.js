'use client';
import { useState } from 'react';
import { faq } from '@/data/site';
import { WhatsApp } from './Icons';
import { emit } from './events';

export default function Faq() {
  const [group, setGroup] = useState(faq.groups[0].id);
  const [open, setOpen] = useState(0);
  const g = faq.groups.find((x) => x.id === group);
  const cur = g.items[open] ?? null;

  const onTabKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + faq.groups.length) % faq.groups.length;
    setGroup(faq.groups[n].id); setOpen(0);
    document.getElementById(`ftab-${faq.groups[n].id}`)?.focus();
  };

  return (
    <section id="faq" className="section section--white fit" aria-labelledby="faq-title">
      <div className="faq__grid fit__body">
        <aside className="faq__panel" data-reveal>
          <h2 id="faq-title">{faq.title}</h2>
          <p>{faq.lead}</p>
          <div className="shot">
            <img src="/img/faq.webp" alt="A practitioner standing in her FlyHighYoga belt against a blue sky" loading="lazy" />
          </div>
          <a href="#contact" className="btn btn--lime" onClick={() => emit('prefill', { topic: 'General question', message: '' })}>
            <WhatsApp /> Ask us on WhatsApp
          </a>
        </aside>

        <div className="faq__right">
          <div className="tabs" role="tablist" aria-label="FAQ topics" data-reveal>
            {faq.groups.map((x, i) => (
              <button key={x.id} id={`ftab-${x.id}`} role="tab" className="tab" aria-selected={group === x.id} aria-controls="faq-panel"
                tabIndex={group === x.id ? 0 : -1} onClick={() => { setGroup(x.id); setOpen(0); }} onKeyDown={(e) => onTabKey(e, i)}>
                {x.label}
              </button>
            ))}
          </div>
          <div className="qa" id="faq-panel" role="tabpanel" aria-labelledby={`ftab-${group}`} data-reveal>
            <div className="qa__list">
              {g.items.map((it, i) => (
                <div key={it.q}>
                  <button className="qa__q" aria-expanded={open === i} aria-controls={`qa-a-${group}-${i}`} id={`qa-q-${group}-${i}`}
                    onClick={() => setOpen(open === i ? (typeof window !== 'undefined' && window.innerWidth >= 900 ? i : -1) : i)}>
                    {it.q}
                  </button>
                  {open === i && <p className="qa__inline" id={`qa-a-${group}-${i}`}>{it.a}</p>}
                </div>
              ))}
            </div>
            <div className="qa__a qa__a--side" aria-live="polite">
              {cur && (
                <>
                  <h3>{cur.q}</h3>
                  <p>{cur.a}</p>
                  <div className="qa__pic"><img src={g.pic} alt="" loading="lazy" style={{ objectPosition: g.pos }} /></div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
