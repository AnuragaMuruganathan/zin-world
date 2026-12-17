'use client';
import { useRef, useState } from 'react';
import Photo from './Photo';
import { BOOK, ROOMS } from './data';

export default function Rooms() {
  const [now, setNow] = useState(0);
  const [prev, setPrev] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const pick = (i: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (i === now) return;
    // The new room opens as a ring from the height of the name you chose.
    const s = stage.current!.getBoundingClientRect(), b = e.currentTarget.getBoundingClientRect();
    const beside = b.left > s.right - 10;
    stage.current!.style.setProperty('--ox', beside ? '100%' : `${((b.left + b.width / 2 - s.left) / s.width) * 100}%`);
    stage.current!.style.setProperty('--oy', beside ? `${((b.top + b.height / 2 - s.top) / s.height) * 100}%` : '100%');
    setPrev(now); setNow(i);
  };
  const r = ROOMS[now];
  return (
    <section className="panel canggu" id="canggu" data-panel>
      <div className="stage" ref={stage} data-ring>
        {ROOMS.map((x, i) => (
          <div key={x.id} className={`slide${i === now ? ' is-now' : i === prev ? ' is-prev' : ''}`} aria-hidden={i !== now}>
            <Photo name={x.img} alt={x.alt} sizes="(min-width:1000px) 62vw, 100vw" />
          </div>
        ))}
      </div>
      <h2 data-lines>ZIN Canggu Resort &amp; Villas</h2>
      <div className="rooms" role="group" aria-label="Rooms and villas" data-rise>
        {ROOMS.map((x, i) => <button key={x.id} type="button" aria-pressed={i === now} onClick={(e) => pick(i, e)}><span className="thumb"><Photo name={x.img} alt="" sizes="20vw" /></span>{x.name}</button>)}
      </div>
      <div className="room-card">
        <div className="room-note" aria-live="polite"><b>{r.fact}</b><p>{r.note}</p></div>
        <ul className="perks"><li>Free access to ZINFIT classes</li><li>ZIN Café and free coworking on site</li><li>Sunset riverside pool deck</li></ul>
        <div className="row"><a className="btn btn-ink" href={BOOK.canggu} target="_blank" rel="noopener">Book Canggu</a><a className="btn btn-soft" href="https://zin.world/zin-canggu-rooms/" target="_blank" rel="noopener">Rooms &amp; Prices</a></div>
        <p className="longstay">Longstay starts <b>IDR&nbsp;8.9&nbsp;mio</b> monthly</p>
      </div>
    </section>
  );
}
