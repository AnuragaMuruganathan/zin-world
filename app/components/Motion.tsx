'use client';
import { useEffect } from 'react';
import { PHONE } from './data';

export default function Motion() {
  useEffect(() => {
    const phone = matchMedia(PHONE);
    let stop: (() => void) | null = null, dead = false, loading = false;
    const sync = () => {
      if (phone.matches) { stop?.(); stop = null; return; }
      if (stop || loading) return;
      loading = true;
      import('./motion-full').then(({ startMotion }) => { loading = false; if (!dead && !phone.matches) stop = startMotion(); }).catch(() => { loading = false; });
    };
    sync();
    phone.addEventListener('change', sync);
    return () => { dead = true; phone.removeEventListener('change', sync); stop?.(); };
  }, []);
  return null;
}
