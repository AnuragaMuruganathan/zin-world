'use client';
import { useState } from 'react';
import Photo from './Photo';
import { SPACES } from './data';

export default function Rooftop() {
  const [on, setOn] = useState(2);
  return (
    <section className="panel rooftop" id="rooftop" data-panel>
      <div className="rooftop-head">
        <h2 data-lines>HEVEN &amp; SIN, a rooftop made for the light</h2>
        <div className="rooftop-side" data-rise>
          <p>From the first morning coffee to the last golden-hour drink, the ocean is the main character.</p>
          <div className="row"><a className="btn btn-amber" href="https://zin.world/hevenandsin/" target="_blank" rel="noopener">Reserve a Table</a><a className="btn btn-clear" href="https://zin.world/heven-and-sin-menu/" target="_blank" rel="noopener">See the Menu</a></div>
        </div>
      </div>
      <div className={`spaces on-${on}`} data-wipe>
        {SPACES.map((s, i) => (
          <button key={s.id} type="button" className={`space${on === i ? ' is-on' : ''}`} aria-pressed={on === i} onClick={() => setOn(i)} onPointerMove={(e) => { if (e.pointerType === 'mouse' && on !== i && (e.movementX || e.movementY)) setOn(i); }} onFocus={() => setOn(i)}>
            <span className="space-img"><Photo name={s.img} alt={s.alt} sizes="(min-width:900px) 64vw, 100vw" /></span>
            <span className="space-cap"><b>{s.name}</b><span>{s.text}</span></span>
          </button>
        ))}
      </div>
    </section>
  );
}
