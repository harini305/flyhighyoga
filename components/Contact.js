'use client';
import { useRef, useState } from 'react';
import { contact as c, topics } from '@/data/site';
import { useBus } from './events';
import { Social, WhatsApp } from './Icons';

// Front-end composer: opens WhatsApp or the visitor's email app with the message written. No fake "sent" state.
export default function Contact() {
  const [form, setForm] = useState({ first: '', last: '', email: '', topic: topics[0], message: '' });
  const [error, setError] = useState('');
  const msgRef = useRef(null);

  useBus('prefill', ({ topic, message }) => {
    setForm((f) => ({ ...f, topic: topics.includes(topic) ? topic : f.topic, message: message || f.message }));
    setError('');
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const compose = () => {
    const name = `${form.first} ${form.last}`.trim();
    return `${form.message}\n\n— ${name || 'Name not given'}${form.email ? ` (${form.email})` : ''}\nTopic: ${form.topic}`;
  };
  const valid = () => {
    if (!form.message.trim()) { setError('Please write a message first.'); msgRef.current?.focus(); return false; }
    setError('');
    return true;
  };
  const sendWa = () => { if (valid()) window.open(`https://wa.me/${c.wa}?text=${encodeURIComponent(compose())}`, '_blank', 'noopener'); };
  const sendMail = () => {
    if (valid()) window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(`${form.topic} — FlyHighYoga`)}&body=${encodeURIComponent(compose())}`;
  };

  return (
    <section id="contact" className="section section--lime fit contact" aria-labelledby="contact-title">
      <div className="contact__grid fit__body">
        <div className="contact__info" data-reveal>
          <div className="contact__pic"><img src="/img/contact.webp" alt="A flyer in a deep inversion in the FlyHighYoga belt among jungle leaves" loading="lazy" /></div>
          <dl>
            <div><dt>General information &amp; support</dt><dd><a href={`mailto:${c.email}`}>{c.email}</a></dd></div>
            <div><dt>Customer support</dt><dd><a href={`mailto:${c.support}`}>{c.support}</a></dd></div>
            <div><dt>Whatsapp</dt><dd><a href={`https://wa.me/${c.wa}`} target="_blank" rel="noopener noreferrer">{c.phone}</a></dd></div>
            <div><dt>Address</dt><dd>{c.address}</dd></div>
          </dl>
          <div className="socials">
            {c.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`FlyHighYoga on ${s.label}`}><Social name={s.label} /></a>
            ))}
          </div>
        </div>

        <form className="form" onSubmit={(e) => { e.preventDefault(); sendWa(); }} noValidate data-reveal>
          <h2 id="contact-title">Get in Touch</h2>
          <p>Feel free to drop us a line. If you have any questions or comments, please contact us. We are happy to help you with more information about FlyHighYoga!</p>
          <div className="form__row">
            <div className="field"><label htmlFor="f-first">First Name</label><input id="f-first" name="given-name" autoComplete="given-name" value={form.first} onChange={set('first')} /></div>
            <div className="field"><label htmlFor="f-last">Last Name</label><input id="f-last" name="family-name" autoComplete="family-name" value={form.last} onChange={set('last')} /></div>
          </div>
          <div className="form__row">
            <div className="field"><label htmlFor="f-email">Email</label><input id="f-email" type="email" name="email" autoComplete="email" inputMode="email" spellCheck={false} value={form.email} onChange={set('email')} /></div>
            <div className="field">
              <label htmlFor="f-topic">Subject</label>
              <select id="f-topic" name="topic" value={form.topic} onChange={set('topic')}>
                {topics.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="field field--grow">
            <label htmlFor="f-msg">Message</label>
            <textarea id="f-msg" ref={msgRef} name="message" value={form.message} onChange={set('message')} aria-invalid={!!error} aria-describedby="f-hint" />
          </div>
          <div className="form__actions">
            <button type="submit" className="btn btn--ink"><WhatsApp /> Send on WhatsApp</button>
            <button type="button" className="btn btn--ghost" onClick={sendMail}>Send by email</button>
            <span id="f-hint" className="form__hint" role={error ? 'alert' : undefined}>
              {error || 'Opens WhatsApp or your email app with your message ready to send.'}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
