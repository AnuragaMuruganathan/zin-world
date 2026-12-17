'use client';
import { useState } from 'react';

const nf = new Intl.NumberFormat('en-US');
const rp = (n: number) => `Rp\u00a0${nf.format(n)}`;
export default function TopUp() {
  const [v, setV] = useState(1_000_000);
  return (
    <div className="topup" data-rise>
      <label htmlFor="topup">Top up <output htmlFor="topup">{rp(v)}</output></label>
      <input id="topup" type="range" min={300_000} max={3_000_000} step={50_000} value={v} onChange={(e) => setV(+e.target.value)} aria-valuetext={rp(v)} style={{ '--p': `${((v - 300_000) / 2_700_000) * 100}%` } as React.CSSProperties} />
      <dl>
        <div><dt>20% cashback</dt><dd>{rp(v * 0.2)}</dd></div>
        <div><dt>1% to ZIN Impact</dt><dd>{rp(v * 0.01)}</dd></div>
        <div className="sum"><dt>You keep in ZIN Coins</dt><dd>{rp(v * 0.19)}</dd></div>
      </dl>
    </div>
  );
}
