'use client';
import { useEffect, useRef, useState } from 'react';
import legal from '@/data/legal.json';
import { contact as c } from '@/data/site';
import { useBus } from './events';
import { WhatsApp } from './Icons';

// Video / image lightbox (video loads only on click, youtube-nocookie).
function Lightbox() {
  const ref = useRef(null);
  const [item, setItem] = useState(null);
  useBus('lightbox', (d) => { setItem(d); ref.current?.showModal(); });
  return (
    <dialog className="lightbox" ref={ref} aria-label={item?.title || item?.alt || 'Media'}
      onClose={() => setItem(null)} onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      {item && (
        <div className="lightbox__inner">
          <button className="close-btn" onClick={() => ref.current.close()} aria-label="Close">×</button>
          {item.type === 'video' ? (
            <iframe src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0`} title={item.title}
              allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <img src={item.src} alt={item.alt} />
          )}
        </div>
      )}
    </dialog>
  );
}

// Legal pages as on-site dialogs (verbatim text from the live site).
const isHeading = (p) => p.length < 70 && !/[.:,;]$/.test(p) && !/^\d+\.\d/.test(p);
function Legal() {
  const ref = useRef(null);
  const [key, setKey] = useState(null);
  useBus('legal', (k) => { setKey(k); ref.current?.showModal(); });
  const doc = key ? legal[key] : null;
  return (
    <dialog className="legal" ref={ref} aria-labelledby="legal-title" onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      {doc && (
        <>
          <div className="legal__head">
            <h2 id="legal-title" style={{ fontSize: 28 }}>{doc.title}</h2>
            <button className="close-btn" onClick={() => ref.current.close()} aria-label="Close">×</button>
          </div>
          <div className="legal__body">
            {doc.paragraphs.map((p, i) => (isHeading(p) ? <h3 key={i}>{p}</h3> : <p key={i}>{p}</p>))}
          </div>
        </>
      )}
    </dialog>
  );
}

// Floating WhatsApp: icon only, hidden over the hero and the contact + footer screen.
function WaFab() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const hero = document.getElementById('top');
    const contact = document.getElementById('contact');
    const onScroll = () => {
      const pastHero = hero ? hero.getBoundingClientRect().bottom < innerHeight * 0.4 : true;
      const atContact = contact ? contact.getBoundingClientRect().top < innerHeight * 0.85 : false;
      setHidden(!pastHero || atContact);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a className={`wa-fab${hidden ? ' is-hidden' : ''}`} href={`https://wa.me/${c.wa}`} target="_blank" rel="noopener noreferrer"
      aria-label="Chat with FlyHighYoga on WhatsApp" tabIndex={hidden ? -1 : 0} aria-hidden={hidden}>
      <WhatsApp />
    </a>
  );
}

export default function Overlays() {
  return (<><Lightbox /><Legal /><WaFab /></>);
}
