'use client';
import { about } from '@/data/site';
import { emit } from './events';
import HangBar from './HangBar';
import { Play } from './Icons';

export default function About() {
  return (
    <section id="about" className="section section--cream fit" aria-labelledby="about-title">
      <div className="about__grid fit__body">
        <div className="about__text">
          <h2 id="about-title" data-reveal>{about.title}</h2>
          {about.paragraphs.map((p) => <p key={p.slice(0, 20)} data-reveal>{p}</p>)}
          <div className="about__badges" data-reveal>
            <img src="/img/ya-badges.webp" alt="Yoga Alliance YACEP, RYT 500, RYS 300 and RYS 200 badges" width="1241" height="286" loading="lazy" />
            <p>{about.accreditation}</p>
          </div>
          <figure className="quote-card" data-reveal style={{ margin: 0 }}>
            <blockquote>“{about.quote.text}”</blockquote>
            <cite>by {about.quote.by}</cite>
          </figure>
        </div>

        <div className="hang about__hang" data-hang>
          <HangBar />
          <div className="about__caps">
            {about.photos.map((ph, i) => (
              <div className="cap" key={ph.src} data-hang-item>
                <span className="strap" />
                <div className="cap__img">
                  <img src={ph.src} alt={ph.alt} style={{ objectPosition: ph.pos }} loading="lazy" decoding="async" />
                  {i === 1 && (
                    <button className="play" aria-label="Play the FlyHighYoga film" onClick={() => emit('lightbox', { type: 'video', ...about.video })}>
                      <Play />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
