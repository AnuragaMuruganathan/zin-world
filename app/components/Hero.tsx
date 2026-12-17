'use client';
import { useEffect, useRef, useState } from 'react';
import type { Ocean } from './ocean';
import { PHONE } from './data';

/** Sunset at 18:00, on the scene's 17:00 to 19:30 range. */
const SUNSET = 0.4;
const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

export default function Hero() {
  const host = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const ocean = useRef<Ocean | null>(null);
  const [on, setOn] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    let dead = false;
    const el = host.current!, sec = section.current!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phone = matchMedia(PHONE);
    let visible = true, booted = false;
    const sync = () => ocean.current?.run(visible && !document.hidden && !phone.matches);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') ocean.current?.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); };
    const scroll = () => ocean.current?.setScroll(Math.min(1, Math.max(0, scrollY / sec.offsetHeight)));
    const boot = () => { if (booted || phone.matches) return; booted = true; import('./ocean').then(({ createOcean }) => {
      if (dead) return;
      try {
        ocean.current = createOcean(el, { still, onReady: () => setOn(true) });
        ocean.current.setTime(SUNSET);
        io.observe(sec); sync(); scroll();
      } catch { setFallback(true); }
    }).catch(() => setFallback(true)); };
    // Let the headline paint before the scene is compiled.
    let id = 0;
    const queue = () => { id = window.setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(() => { if (!dead) boot(); }, { timeout: 900 }) : boot()), 60); };
    if (document.readyState === 'complete') queue(); else addEventListener('load', queue, { once: true });
    const swap = () => { boot(); sync(); };
    phone.addEventListener('change', swap);
    document.addEventListener('visibilitychange', sync);
    sec.addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', scroll, { passive: true });
    return () => { dead = true; clearTimeout(id); removeEventListener('load', queue); io.disconnect(); phone.removeEventListener('change', swap); document.removeEventListener('visibilitychange', sync); sec.removeEventListener('pointermove', move); removeEventListener('scroll', scroll); ocean.current?.dispose(); ocean.current = null; };
  }, []);

  return (
    <section className="panel hero" id="top" ref={section} data-panel>
      <div className="hero-scene">
        <picture>
          <source media="(max-width:767px) and (orientation:portrait) and (max-height:700px)" srcSet="/img/hero-short.webp" />
          <source media="(max-width:767px) and (orientation:portrait)" srcSet="/img/hero-portrait.webp" />
          <source media={PHONE} srcSet="/img/hero-landscape.webp" />
          <img className="hero-still" src={PIXEL} alt="" fetchPriority="high" decoding="async" />
        </picture>
        <div ref={host} className={`ocean${on ? ' is-on' : ''}`} />
        {fallback && <img className="ocean-still" src="/img/sunset-pool-1440.webp" width={1440} height={1080} alt="Sunset over the Indian Ocean from the ZIN rooftop" />}
        <div className="hero-copy">
          <h1>Welcome to the world of ZIN</h1>
          <p>Boutique stays 100&nbsp;metres from the beach in Canggu and Berawa, with a café, rooftop, gym and spa of their own.</p>
          <div className="row"><a className="btn btn-light" href="#canggu">Explore ZIN</a><a className="btn btn-clear" href="https://wa.me/62816747444" target="_blank" rel="noopener">WhatsApp Us</a></div>
        </div>
      </div>
    </section>
  );
}
