'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { NAV } from './data';

export default function Header() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.closest('[id]')!.id)), { rootMargin: '-50% 0px -49% 0px' });
    document.querySelectorAll('[data-panel]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const mq = matchMedia('(min-width:1100px)'); const close = () => setOpen(false);
    document.documentElement.classList.add('menu-open');
    addEventListener('keydown', esc); mq.addEventListener('change', close);
    return () => { document.documentElement.classList.remove('menu-open'); removeEventListener('keydown', esc); mq.removeEventListener('change', close); };
  }, [open]);

  return (
    <header className="header">
      <a className="logo" href="#top" aria-label="ZIN World, back to top" onClick={() => setOpen(false)}><Image src="/brand/zin-logo.svg" alt="" width={52} height={52} priority /></a>
      <nav id="nav" className={`nav${open ? ' is-open' : ''}`} aria-label="Main">
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="btn btn-amber header-book" href="#contact" onClick={() => setOpen(false)}>Book</a>
      <button ref={toggle} className="menu" type="button" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
    </header>
  );
}
