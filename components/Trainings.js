'use client';
import { useState } from 'react';
import { trainings as t } from '@/data/site';
import { emit, PrefillLink } from './events';

const TABS = [
  { id: 'teacher', label: 'Teacher trainings' },
  { id: 'online', label: 'Online classes' },
  { id: 'studios', label: 'Certified studios' },
];

export default function Trainings() {
  const [tab, setTab] = useState('teacher');
  const [course, setCourse] = useState('level1');
  const [voice, setVoice] = useState(0);

  const onKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[n].id);
    document.getElementById(`ttab-${TABS[n].id}`)?.focus();
  };

  return (
    <section id="trainings" className="section section--deep fit" aria-labelledby="trn-title">
      <div className="trn__head">
        <h2 id="trn-title" data-reveal>{t.title}</h2>
        <p data-reveal>{t.intro}</p>
      </div>
      <div className="tabs trn__tabs" role="tablist" aria-label="Training options" data-reveal>
        {TABS.map((x, i) => (
          <button key={x.id} id={`ttab-${x.id}`} role="tab" className="tab" aria-selected={tab === x.id} aria-controls={`tpanel-${x.id}`}
            tabIndex={tab === x.id ? 0 : -1} onClick={() => setTab(x.id)} onKeyDown={(e) => onKey(e, i)}>
            {x.label}
          </button>
        ))}
      </div>

      <div className="trn__panels fit__body" data-reveal>
        {/* Teacher trainings: hover / focus a row → the shared photo swaps */}
        <div id="tpanel-teacher" role="tabpanel" aria-labelledby="ttab-teacher" className={`trn__panel${tab === 'teacher' ? ' is-on' : ''}`} inert={tab !== 'teacher' ? true : undefined}>
          <div className="trn__col">
            <div className="rows">
              {t.courses.map((c) => (
                <button key={c.id} className={`row${course === c.id ? ' is-active' : ''}`} aria-expanded={course === c.id}
                  onMouseEnter={() => setCourse(c.id)} onFocus={() => setCourse(c.id)} onClick={() => setCourse(c.id)}>
                  <span className="row__title">{c.name}</span>
                  <span className="row__text"><span><span className="row__p">{c.text}</span></span></span>
                </button>
              ))}
            </div>
            <div className="trn__note">
              <div>
                <p>{t.upcoming}</p>
                <p className="trn__daily">{t.daily}</p>
              </div>
              <PrefillLink topic="Training" message={`Hi FlyHighYoga, please keep me posted about the ${t.courses.find((c) => c.id === course).name} (Bali 2027).`}>
                Register interest
              </PrefillLink>
            </div>
            <div className="voices">
              <div className="voices__who" role="group" aria-label="What people are saying">
                {t.testimonials.map((v, i) => (
                  <button key={v.by} aria-pressed={voice === i} onClick={() => setVoice(i)}>{v.by}</button>
                ))}
              </div>
              <div className="voices__stack">
                {t.testimonials.map((v, i) => (
                  <figure className="voice" key={v.by} aria-hidden={voice !== i}>
                    <blockquote style={{ margin: 0 }}>“{v.text}”</blockquote>
                    <cite style={{ fontStyle: 'normal', fontWeight: 700 }}>{v.by}</cite>
                  </figure>
                ))}
              </div>
            </div>
          </div>
          <div className="shot">
            {t.courses.map((c) => (
              <img key={c.id} src={c.img} alt={course === c.id ? c.alt : ''} className={course === c.id ? 'is-on' : ''} style={{ objectPosition: c.pos }} loading="lazy" decoding="async" />
            ))}
          </div>
        </div>

        {/* Online classes + free tutorials */}
        <div id="tpanel-online" role="tabpanel" aria-labelledby="ttab-online" className={`trn__panel${tab === 'online' ? ' is-on' : ''}`} inert={tab !== 'online' ? true : undefined}>
          <div className="trn__col trn__col--center">
            <p style={{ fontSize: 'var(--fs-h3)', fontFamily: 'var(--font-display)', fontWeight: 600, lineHeight: 1.25 }}>{t.online.lead}</p>
            <p>{t.online.need}</p>
            <div className="courses">
              {t.online.courses.map((c) => (
                <div className="course" key={c.name}>
                  <div>
                    <h3 style={{ fontSize: 19 }}>{c.name}</h3>
                    <p>{c.note}</p>
                  </div>
                  <PrefillLink topic="Online course" message={`Hi FlyHighYoga, I would like to enrol in the online course: ${c.name}.`} className="btn btn--ink">
                    Enrol
                  </PrefillLink>
                </div>
              ))}
            </div>
          </div>
          <div className="trn__col">
            <div className="shot" style={{ flex: '1 1 0', height: 'auto' }}>
              <img src={t.online.img} alt={t.online.alt} className="is-on" loading="lazy" />
            </div>
            <div className="tuts" style={{ flex: '0 0 auto', height: 'clamp(110px, 19svh, 190px)' }}>
              {t.online.tutorials.map((v) => (
                <button key={v.id} className="tut" onClick={() => emit('lightbox', { type: 'video', id: v.id, title: `Tutorial: ${v.title}` })}>
                  <span className="tut__img"><img src={v.poster} alt="" style={{ objectPosition: v.pos }} loading="lazy" /></span>
                  <span>Tutorial: {v.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Certified studios */}
        <div id="tpanel-studios" role="tabpanel" aria-labelledby="ttab-studios" className={`trn__panel${tab === 'studios' ? ' is-on' : ''}`} inert={tab !== 'studios' ? true : undefined}>
          <div className="trn__col">
            <p>{t.studios.requirement}</p>
            <div className="plans">
              {t.studios.plans.map((p) => (
                <div key={p.name} className={`plan${p.featured ? ' plan--featured' : ''}`}>
                  <h3>{p.name}</h3>
                  <p className="plan__price">{p.price}<small>Special sale price (normally {p.was})</small></p>
                  <ul>{t.studios.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <PrefillLink topic="Certified studio" message={`Hi FlyHighYoga, I would like to apply for the ${p.name} (${p.price}).`} className={`btn ${p.featured ? 'btn--ink' : 'btn--lime'}`}>
                    Apply
                  </PrefillLink>
                </div>
              ))}
            </div>
            <div className="locs">
              {t.studios.locations.map((l) => <span key={l.name}><strong>{l.name}</strong>, {l.place}</span>)}
            </div>
          </div>
          <div className="shot">
            <img src={t.studios.img} alt={t.studios.alt} className="is-on" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
