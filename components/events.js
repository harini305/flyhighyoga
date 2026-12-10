'use client';
import { useEffect, useRef } from 'react';

// Tiny on-page event bus: CTAs pre-fill the contact form, open the lightbox or legal dialogs.
export const emit = (name, detail) => window.dispatchEvent(new CustomEvent(`fhy:${name}`, { detail }));

export function useBus(name, handler) {
  const ref = useRef(handler);
  useEffect(() => { ref.current = handler; });
  useEffect(() => {
    const fn = (e) => ref.current(e.detail);
    window.addEventListener(`fhy:${name}`, fn);
    return () => window.removeEventListener(`fhy:${name}`, fn);
  }, [name]);
}

// An in-page link to #contact that pre-fills the topic and message.
export function PrefillLink({ topic, message, className = 'btn btn--lime', children }) {
  return (
    <a href="#contact" className={className} onClick={() => emit('prefill', { topic, message })}>
      {children}
    </a>
  );
}
