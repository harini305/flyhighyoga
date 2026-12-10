'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { belt, beltBenefits, colours, products } from '@/data/site';
import { emit, PrefillLink } from './events';

const money = (n) => `$${n.toFixed(2)}`;

export default function Belt() {
  const [pid, setPid] = useState('kit');
  const [colour, setColour] = useState('purple');
  const [tip, setTip] = useState(null);
  const priceRef = useRef(null);
  const shown = useRef(products[0].price);
  const product = products.find((p) => p.id === pid);
  const colourLabel = colours.find((c) => c.id === colour)?.label;
  // Only photos a visitor has seen (or is about to pick) are mounted, so unused colours never download.
  const keyFor = (p, c) => `${p.id}-${p.colours.length ? c : 'none'}`;
  const currentKey = keyFor(product, colour);
  const [mounted, setMounted] = useState(() => new Set([currentKey]));
  const want = (key) => setMounted((m) => (m.has(key) ? m : new Set(m).add(key)));
  useEffect(() => { want(currentKey); }, [currentKey]);

  // Price rolls to the new value (state indication, 300ms ease-out); instant under reduced motion.
  useEffect(() => {
    const el = priceRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const obj = { v: shown.current };
    const tw = gsap.to(obj, {
      v: product.price, duration: reduce ? 0 : 0.3, ease: 'power2.out',
      onUpdate: () => { el.textContent = money(obj.v); },
      onComplete: () => { shown.current = product.price; el.textContent = money(product.price); },
    });
    return () => tw.kill();
  }, [product.price]);

  useEffect(() => {
    if (tip === null) return;
    const close = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.chip')) setTip(null); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close); };
  }, [tip]);

  const onTabKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + products.length) % products.length;
    setPid(products[n].id);
    document.getElementById(`ptab-${products[n].id}`)?.focus();
  };
  const onSwatchKey = (e, i) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const list = product.colours;
    const n = (i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
    setColour(list[n]);
    document.getElementById(`sw-${list[n]}`)?.focus();
  };

  const orderName = product.colours.length ? `${product.name} – ${colourLabel}` : product.name;

  return (
    <section id="belt" className="section section--mist fit" aria-labelledby="belt-title">
      <div className="belt__grid fit__body">
        <div className="belt__left">
          <div className="stage" data-reveal role="img" aria-label={`${orderName}, product photo`}>
            {products.flatMap((p) =>
              (p.colours.length ? p.colours : ['none']).filter((c) => mounted.has(`${p.id}-${c}`) || `${p.id}-${c}` === currentKey).map((c) => (
                <img
                  key={`${p.id}-${c}`}
                  src={p.image(c)}
                  alt=""
                  className={p.id === pid && (c === colour || c === 'none') ? 'is-on' : ''}
                  loading="lazy"
                  decoding="async"
                />
              ))
            )}
          </div>
          <div className="belt__strip" data-reveal>
            <figure className="belt__quote" style={{ margin: 0 }}>
              <blockquote>“{belt.quote.text.split('. ').slice(-1)[0]}”</blockquote>
              <cite>{belt.quote.by}, {belt.quote.role}</cite>
            </figure>
            {belt.details.map((d) => (
              <button key={d.src} className="tile" aria-label={`Enlarge: ${d.alt}`} onClick={() => emit('lightbox', { type: 'image', src: d.src, alt: d.alt })}>
                <img src={d.src} alt="" loading="lazy" />
              </button>
            ))}
            <button className="tile" aria-label="Watch the FlyHighYoga Belt video" onClick={() => emit('lightbox', { type: 'video', ...belt.video })}>
              <img src="/img/about-wall.webp" alt="" loading="lazy" style={{ objectPosition: '22% 50%' }} />
              <span className="tile__label">Watch</span>
            </button>
          </div>
        </div>

        <div className="belt__panel">
          <h2 id="belt-title" data-reveal>{belt.title}</h2>
          <div className="tabs" role="tablist" aria-label="Products" data-reveal>
            {products.map((p, i) => (
              <button
                key={p.id}
                id={`ptab-${p.id}`}
                role="tab"
                className="tab"
                aria-selected={p.id === pid}
                aria-controls="belt-detail"
                tabIndex={p.id === pid ? 0 : -1}
                onClick={() => setPid(p.id)}
                onPointerEnter={() => want(keyFor(p, colour))}
                onFocus={() => want(keyFor(p, colour))}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {p.tab}
              </button>
            ))}
          </div>
          <div id="belt-detail" role="tabpanel" aria-labelledby={`ptab-${pid}`} style={{ display: 'contents' }}>
            <div className="belt__name" data-reveal>
              <h3>{product.name}</h3>
              <span className="belt__price" ref={priceRef} aria-live="polite">{money(products[0].price)}</span>
            </div>
            <p className="belt__text" data-reveal>{product.text}</p>
            <div className="swatches" data-reveal>
              {product.colours.length ? (
                <>
                  <span className="swatches__label" id="sw-label">Color: {colourLabel}</span>
                  <div role="radiogroup" aria-labelledby="sw-label" style={{ display: 'flex', gap: 10 }}>
                    {product.colours.map((c, i) => {
                      const col = colours.find((x) => x.id === c);
                      return (
                        <button
                          key={c}
                          id={`sw-${c}`}
                          role="radio"
                          aria-checked={c === colour}
                          aria-label={col.label}
                          tabIndex={c === colour ? 0 : -1}
                          className="swatch"
                          style={{ '--c': col.hex }}
                          onClick={() => setColour(c)}
                          onPointerEnter={() => want(`${pid}-${c}`)}
                          onKeyDown={(e) => onSwatchKey(e, i)}
                        />
                      );
                    })}
                  </div>
                </>
              ) : (
                <span aria-hidden="true" />
              )}
            </div>
            <ul className="includes" data-reveal aria-label="Included">
              {product.includes.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="chips" data-reveal>
            {beltBenefits.map((b, i) => (
              <div key={b.title} className={`chip${tip === i ? ' is-open' : ''}`}
                onMouseEnter={() => setTip(i)} onMouseLeave={() => setTip((t) => (t === i ? null : t))}>
                <button aria-expanded={tip === i} aria-describedby={`tip-${i}`} onClick={() => setTip(tip === i ? null : i)}
                  onFocus={() => setTip(i)} onBlur={() => setTip((t) => (t === i ? null : t))}>
                  {b.title}
                </button>
                <span role="tooltip" id={`tip-${i}`} className="chip__tip">{b.text}</span>
              </div>
            ))}
          </div>
          <div className="belt__buy" data-reveal>
            <PrefillLink topic="Belt order" message={`Hi FlyHighYoga, I would like to order: ${orderName} (${money(product.price)}). Please let me know the shipping cost to my country.`}>
              Order this {product.tab === 'Belt' ? 'Belt' : product.tab}
            </PrefillLink>
            <span className="belt__note">{belt.priceNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
