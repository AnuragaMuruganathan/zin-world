'use client';
import { useState } from 'react';
import { REVIEWS } from './data';

export default function Guests() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  return (
    <div className="quotes">
      <figure aria-live="polite" key={i}>
        <blockquote><p className="q-title">{r.title}</p><p>“{r.text}”</p></blockquote>
      </figure>
      <div className="names" role="group" aria-label="Read a review by">
        {REVIEWS.map((x, n) => <button key={x.who} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.who}</button>)}
      </div>
    </div>
  );
}
