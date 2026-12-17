# ZIN World design system

The generated suggestion (navy, Playfair Display SC) did not fit the brand, so it was replaced by the system below. `app/globals.css` is the source of truth for values.

- **Idea:** the ZIN ring is a doorway at sunset. The hero extrudes the original logo paths over a live ocean, and lead photographs open from that ring.
- **Type:** Antonio 400 for headings (narrow monoline, close to the logo letters), Montserrat for everything else (ZIN's own web font). No third family.
- **Colour:** ink `#171a18`, plaster `#e9ece6` / `#dbe0d8`, bone `#f6f7f3`, pool `#0e4342`, leaf `#4d6637`, sunset amber `#f0a04b` for booking and active states.
- **Layout:** the header is a solid fixed bar. Each section is `100svh` minus the header, locked on desktop, and only grows on small screens when content needs it.
- **Photographs:** always inside the page margins with a 14px radius, landscape, at about half the view or less. Never edge to edge or full height, because that makes a section read as a poster. Fill the room this leaves with content (thumbnails, captions, facts), not empty space. The hero is the one exception: the ocean fills it and the headline sits on calm sky.
- **Motion:** ring reveal on scroll, masked headings, transform and clip only. Everything stops under `prefers-reduced-motion`.
- **Rules:** no underlines, no pause or pagination controls, no text laid over busy photographs.

## Phones

Phones (`PHONE` in `app/components/data.ts`, mirrored in `globals.css`) get a still hero captured from the live scene at 18:00, and CSS scroll-timeline reveals. three.js, GSAP and Lenis are not downloaded there. Tablets and desktops keep the live ocean. If the ocean scene changes, recapture `public/img/hero-portrait.webp`, `hero-short.webp` and `hero-landscape.webp`.

## Wellness ritual
ZIN's own four steps (heat, cold, water, rest) run along one warmth curve under the photograph. Each step has its own colour (`--c-heat`, `--c-cold`, `--c-water`, `--c-rest`) used only for its dot, line and name. The curve shows order and feeling, not measured temperatures, so it carries no numbers. Steps are buttons; nothing sits on top of the photograph.
Scrolling drives it: from 1000x600 up, the section holds still for one and a half views while the marker travels from Heat to Rest, with one resting place per step; on smaller screens the line draws as it passes up the view. This is the only held section on the page: do not add a second. With reduced motion nothing is held and the steps are plain buttons.
