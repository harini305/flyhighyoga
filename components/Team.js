'use client';
import { useEffect, useRef, useState } from 'react';
import { team } from '@/data/site';
import HangBar from './HangBar';

const FILTERS = ['All', 'Trainer', 'Teacher'];
const label = { All: 'All', Trainer: 'Trainers', Teacher: 'Teachers' };

export default function Team() {
  const [filter, setFilter] = useState('All');
  const [person, setPerson] = useState(null);
  const track = useRef(null);
  const drawer = useRef(null);
  const opener = useRef(null);

  // Mouse drag-to-scroll (touch and trackpad use native scrolling; keyboard uses focus).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let down = false, startX = 0, startLeft = 0, moved = 0;
    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = 0; startX = e.clientX; startLeft = el.scrollLeft;
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) { el.classList.add('is-dragging'); el.scrollLeft = startLeft - dx; }
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      requestAnimationFrame(() => el.classList.remove('is-dragging'));
    };
    const onClickCapture = (e) => { if (moved > 4) { e.stopPropagation(); e.preventDefault(); moved = 0; } };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClickCapture, true);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClickCapture, true);
    };
  }, []);

  useEffect(() => { track.current?.scrollTo({ left: 0 }); }, [filter]);

  const open = (p, e) => {
    opener.current = e.currentTarget;
    setPerson(p);
    drawer.current?.showModal();
  };
  const close = () => drawer.current?.close();

  const f = team.founder;
  return (
    <section id="team" className="section section--cream fit" aria-labelledby="team-title">
      <div className="team__grid fit__body">
        <div className="team__left">
          <div>
            <h2 id="team-title" data-reveal>{team.title}</h2>
            <p data-reveal style={{ marginTop: 10 }}>{team.lead}</p>
          </div>
          <div className="founder">
            <div className="founder__pics" data-reveal>
              <div className="cap__img"><img src={f.img} alt="José Luis Jiménez meditating in a Bali bale" style={{ objectPosition: '50% 45%' }} loading="lazy" /></div>
              <div className="founder__small"><img src={f.img2} alt="José teaching spinal alignment with an anatomy skeleton" loading="lazy" /></div>
            </div>
            <div className="founder__text" data-reveal>
              <h3>{f.name}</h3>
              <p className="founder__role">{f.role}</p>
              <p className="bio">{f.bio[0].split('. ').slice(0, 2).join('. ')}.</p>
              <button className="link-btn" style={{ alignSelf: 'flex-start' }} onClick={(e) => open({ name: f.name, group: f.role, img: f.img, bio: f.bio }, e)}>
                Read José’s full story
              </button>
            </div>
          </div>
        </div>

        <div className="team__right hang" data-hang>
          <div className="team__filters tabs" role="group" aria-label="Filter the team" data-reveal>
            {FILTERS.map((x) => (
              <button key={x} className="tab" aria-pressed={filter === x} onClick={() => setFilter(x)}>
                {label[x]} {x === 'All' ? `(${team.people.length})` : `(${team.people.filter((p) => p.group === x).length})`}
              </button>
            ))}
          </div>
          <HangBar />
          <div className="team__track" ref={track} aria-label="FlyHighYoga trainers and teachers" role="list">
            {team.people.map((p) => {
              const shown = team.people.filter((x) => filter === 'All' || x.group === filter);
              const idx = shown.indexOf(p);
              return (
              <button key={p.name} role="listitem" className="person" hidden={idx === -1} data-row={idx % 2 === 0 ? 1 : 2} data-hang-item
                onClick={(e) => open(p, e)} aria-label={`${p.name}, ${p.group} — read bio`}>
                <span className="strap" />
                <span className="person__img"><img src={p.img} alt="" loading="lazy" decoding="async" style={p.name === 'Juliya Light' ? { objectPosition: '50% 20%' } : undefined} /></span>
                <span className="person__name">{p.name}</span>
                <span className="person__role">{p.group === 'Trainer' ? 'FlyHighYoga® Trainer' : 'FlyHighYoga® Teacher'}</span>
              </button>
              );
            })}
          </div>
        </div>
      </div>

      <dialog className="drawer" ref={drawer} aria-labelledby="drawer-name"
        onClose={() => { opener.current?.focus(); }}
        onClick={(e) => { if (e.target === drawer.current) close(); }}>
        {person && (
          <>
            <div className="drawer__head"><button className="close-btn" onClick={close} aria-label="Close">×</button></div>
            <img className="drawer__img" src={person.img} alt={person.name} />
            <h3 id="drawer-name">{person.name}</h3>
            <p className="drawer__role">{person.group === 'Trainer' ? 'FlyHighYoga® Trainer' : person.group === 'Teacher' ? 'FlyHighYoga® Teacher' : person.group}</p>
            {person.bio.map((b) => <p key={b.slice(0, 24)}>{b}</p>)}
          </>
        )}
      </dialog>
    </section>
  );
}
