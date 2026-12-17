'use client';
import { useEffect, useRef, useState } from 'react';
import Photo from './Photo';
import { RITUAL } from './data';

const ext = { target: '_blank', rel: 'noopener' };

const LAST = RITUAL.length - 1;
const CURVE = 'M0 14C40 14 60 86 100 86S160 40 200 40S260 62 300 62H400';

/** Height of the curve between two steps, 0 to 1: the same cubic the path is drawn with (handles at 40% and 60%). */
const ease = (x: number) => {
  let a = 0, b = 1, t = x;
  for (let i = 0; i < 18; i++) { t = (a + b) / 2; if (1.2 * t * (1 - t) ** 2 + 1.8 * t * t * (1 - t) + t ** 3 < x) a = t; else b = t; }
  return t * t * (3 - 2 * t);
};

export default function Wellness() {
  const [[now, prev], set] = useState([0, 0]);
  const track = useRef<HTMLDivElement>(null), ritual = useRef<HTMLDivElement>(null), go = useRef<(i: number) => void>(() => {});

  // Scrolling moves one number from 0 (heat) to 3 (rest). The line, the marker and the photograph all follow it.
  useEffect(() => {
    const el = ritual.current!, box = track.current!, panel = box.firstElementChild as HTMLElement;
    const lit = el.querySelector<SVGPathElement>('.curve-lit')!, mark = el.querySelector<HTMLElement>('.mark')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let cur = 0, target = 0, step = 0, raf = 0, last = 0, tapped: number | null = null;
    const clamp = (n: number) => Math.min(LAST, Math.max(0, n));
    const room = () => box.offsetHeight - panel.offsetHeight; // scroll distance while the section is held; 0 on phones
    const draw = () => {
      const i = Math.min(LAST - 1, Math.floor(cur)), f = cur - i, a = RITUAL[i], b = RITUAL[i + 1];
      lit.style.clipPath = `inset(-20px ${(100 - cur * 25).toFixed(2)}% -20px -20px)`;
      mark.style.transform = `translate(${cur * 25}%,${a.y + (b.y - a.y) * ease(f)}%)`;
      mark.style.setProperty('--c', `color-mix(in oklab,var(--c-${b.key}) ${Math.round(f * 100)}%,var(--c-${a.key}))`);
      const s = clamp(Math.floor(cur + 0.12));
      if (s !== step) { const from = step; step = s; set([s, from]); }
    };
    const tick = (t: number) => {
      const dt = Math.min(50, Math.max(0, t - last)); last = t; // the first frame can carry a time before run()
      cur += (target - cur) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - cur) < 0.002) cur = target;
      draw(); raf = cur === target ? 0 : requestAnimationFrame(tick);
    };
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const read = () => {
      if (still.matches) return;
      const r = room();
      let to: number;
      if (r > 4) to = (parseFloat(getComputedStyle(panel).top) - box.getBoundingClientRect().top) / r * LAST;
      else {
        if (tapped !== null && Math.abs(scrollY - tapped) < 80) return; // a tap holds until the page really moves
        tapped = null;
        to = (0.8 - el.getBoundingClientRect().top / innerHeight) / 0.5 * LAST;
      }
      to = clamp(to); if (to !== target) { target = to; run(); }
    };
    go.current = (i) => {
      const r = room();
      if (r > 4 && !still.matches) {
        const y = box.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(panel).top) + (r * i) / LAST;
        // motion-full.ts owns scrolling when it is loaded; otherwise the browser does it.
        if (dispatchEvent(new CustomEvent('zin-scroll', { detail: y, cancelable: true }))) scrollTo({ top: y, behavior: 'smooth' });
        return;
      }
      tapped = scrollY; target = i;
      if (still.matches) { cur = i; draw(); } else run();
    };
    draw(); read();
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', read); removeEventListener('resize', read); };
  }, []);

  return (
    <div className="well-track" id="wellness" ref={track} data-track={RITUAL.length}>
    <section className="panel wellness" data-panel>
      <div className={`well-stage${now < prev ? ' is-back' : ''}`} data-ring>
        {RITUAL.map((s, i) => (
          <div key={s.img} className={`slide${i === now ? ' is-now' : i === prev ? ' is-prev' : ''}`} aria-hidden={i !== now}>
            <Photo name={s.img} alt={s.alt} sizes="(min-width:1000px) 55vw, 100vw" />
          </div>
        ))}
      </div>
      <div className="well-copy">
        <h2 data-lines>Recover by the garden, restore by the ocean</h2>
        <p className="well-lead">ZIN Recovery is one slow ritual in two places: a garden among tropical plants and a rooftop above the sea.<span> Hotel guests can add it to a stay, and ZIN+ members get preferred access.</span></p>
        <div className="row"><a className="btn btn-light" href="https://zin.world/recovery/" {...ext}>Book Recovery</a></div>
        <div className="fit">
          <div className="ph"><Photo name="zycle" alt="ZYCLE indoor cycling class under stage lights" sizes="(min-width:1000px) 12vw, 34vw" /></div>
          <p><b>ZYCLE &amp; ZINFIT</b>Indoor cycling, reformer Pilates and mat classes, free for ZIN guests.</p>
          <a className="btn btn-clear" href="https://zycle.co/" {...ext}>See Classes</a>
        </div>
      </div>
      <div className="ritual" ref={ritual}>
        {/* The body's warmth through the ritual: high in the heat room, sharp drop, then a gentle settle. */}
        <svg className="curve" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="warmth" gradientUnits="userSpaceOnUse" x1="0" x2="300" y1="0" y2="0"><stop offset="0" stopColor="var(--c-heat)" /><stop offset=".34" stopColor="var(--c-cold)" /><stop offset=".67" stopColor="var(--c-water)" /><stop offset="1" stopColor="var(--c-rest)" /></linearGradient></defs>
          <path d={CURVE} /><path className="curve-lit" d={CURVE} stroke="url(#warmth)" />
        </svg>
        <div className="mark" aria-hidden="true"><i /></div>
        <div className="steps" role="group" aria-label="The recovery ritual, step by step">
          {RITUAL.map((s, i) => (
            <button key={s.img} type="button" className={i <= now ? 'is-lit' : ''} aria-pressed={i === now} style={{ '--c': `var(--c-${s.key})`, '--k': s.y / 100 } as React.CSSProperties} onClick={() => go.current(i)}>
              <i aria-hidden="true" /><b>{s.name}</b><span>{s.text}</span>
            </button>
          ))}
        </div>
        <p className="step-now" aria-live="polite">{RITUAL[now].text}</p>
      </div>
    </section>
    </div>
  );
}
