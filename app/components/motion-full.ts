import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Tablet and desktop motion. Phones never load this file: they use the scroll timelines in globals.css. */
export function startMotion() {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const head = () => document.querySelector<HTMLElement>('.header')!.offsetHeight;
      const lenis = new Lenis({ lerp: 0.11, anchors: { duration: 1.25 } });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);

      // Scroll-linked: every lead photograph opens from the ZIN ring to its full frame, done before the section lands.
      gsap.utils.toArray<HTMLElement>('[data-ring]').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'circle(16% at 50% 42%)' }, { clipPath: 'circle(76% at 50% 50%)', ease: 'power1.in', scrollTrigger: { trigger: el.closest('section'), start: 'top 88%', end: 'top 14%', scrub: 0.4, onLeave: () => el.classList.add('is-open'), onEnterBack: () => el.classList.remove('is-open') } });
      });
      gsap.utils.toArray<HTMLElement>('[data-wipe]').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(38% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top 95%', end: 'top 14%', scrub: 0.4 } });
      });
      gsap.utils.toArray<HTMLElement>('[data-drift] img').forEach((el) => {
        gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
        SplitText.create(el, { type: 'lines', linesClass: 'ln', mask: 'lines', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 0.9, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 92%', once: true } }) });
      });
      gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
        gsap.from(el.children, { y: 22, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: el, start: 'top 94%', once: true } });
      });

      // On roomy screens every section is exactly one view, so once scrolling stops the page finishes
      // the move in the direction of travel and the section lands square under the header. A held section
      // (data-track) has one resting place per step.
      const roomy = matchMedia('(min-width:1000px) and (min-height:600px) and (pointer:fine)');
      const panels = gsap.utils.toArray<HTMLElement>('[data-panel]');
      let idle = 0, rest = scrollY, held = false;
      const settle = () => {
        if (!roomy.matches || held) return;
        if (Math.abs(lenis.velocity) > 2) { onScroll(); return; } // a stalled frame in a long jump is not the end of it
        const y = scrollY, top = head(), stops = panels.flatMap((p) => {
          const track = p.closest<HTMLElement>('[data-track]');
          if (!track) return [p.offsetTop - top];
          const n = +track.dataset.track!, room = track.offsetHeight - p.offsetHeight;
          return room < 4 ? [track.offsetTop - top] : Array.from({ length: n }, (_, k) => Math.round(track.offsetTop - top + (room * k) / (n - 1)));
        });
        const lo = Math.max(0, stops.findLastIndex((s) => s <= y + 1)), hi = Math.min(stops.length - 1, lo + 1), gap = stops[hi] - stops[lo] || 1;
        const at = gsap.utils.clamp(0, 1, (y - stops[lo]) / gap), moved = y - rest;
        const on = Math.abs(moved) > gap * 0.1 ? (moved > 0 ? at > 0.1 : at > 0.9) : at >= 0.5;
        const to = stops[on ? hi : lo];
        if (Math.abs(to - y) < 2) { rest = y; return; }
        lenis.scrollTo(to, { duration: 0.75, easing: (x) => 1 - Math.pow(1 - x, 4), onComplete: () => { rest = scrollY; } });
      };
      const onScroll = () => { clearTimeout(idle); idle = window.setTimeout(settle, 170); };
      const down = () => { held = true; }, up = () => { held = false; onScroll(); };
      const onGo = (e: Event) => { e.preventDefault(); lenis.scrollTo((e as CustomEvent<number>).detail, { duration: 0.9, onComplete: () => { rest = scrollY; } }); };
      addEventListener('zin-scroll', onGo);
      addEventListener('scroll', onScroll, { passive: true }); addEventListener('pointerdown', down); addEventListener('pointerup', up);
      return () => { clearTimeout(idle); removeEventListener('zin-scroll', onGo); removeEventListener('scroll', onScroll); removeEventListener('pointerdown', down); removeEventListener('pointerup', up); gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => mm.revert();
}
