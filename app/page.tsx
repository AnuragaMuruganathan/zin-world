import Image from 'next/image';
import Header from './components/Header';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Rooftop from './components/Rooftop';
import Wellness from './components/Wellness';
import TopUp from './components/TopUp';
import Guests from './components/Guests';
import Motion from './components/Motion';
import Photo from './components/Photo';
import { BOOK, SITE_LINKS } from './components/data';

const ext = { target: '_blank', rel: 'noopener' } as const;

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Rooms />

        <section className="panel berawa" id="berawa" data-panel>
          <div className="trio">
            <figure><div className="ph" data-ring><Photo name="berawa-joglo" alt="Joglo bungalows with terracotta roofs around the ZIN Berawa pool" sizes="(min-width:1000px) 50vw, 100vw" /></div><figcaption>Joglo bungalows</figcaption></figure>
            <figure><div className="ph" data-drift><Photo name="berawa-lounge" alt="Open sunken lounge surrounded by tropical garden" sizes="(min-width:1000px) 28vw, 50vw" /></div><figcaption>Garden lounge</figcaption></figure>
            <figure><div className="ph" data-drift><Photo name="berawa-villa" alt="Long private pool between two wings of the four-bedroom villa" sizes="(min-width:1000px) 22vw, 50vw" /></div><figcaption>Private pool villa</figcaption></figure>
          </div>
          <div className="berawa-copy">
            <h2 data-lines>ZIN Berawa Villas &amp; Bungalows</h2>
            <p>Four joglo houses of 150-year-old teak and a four-bedroom private pool villa. Hidden in a quiet area, less than 100&nbsp;m from Berawa Beach and close to Finns Club.</p>
            <div className="row"><a className="btn btn-ink" href={BOOK.berawa} {...ext}>Book Berawa</a><a className="btn btn-soft" href="https://zin.world/zin-berawa-staycation/" {...ext}>Explore Berawa</a></div>
          </div>
        </section>

        <section className="panel cafe" id="cafe" data-panel>
          <div className="palm" aria-hidden="true" />
          <div className="cafe-copy">
            <h2 data-lines>ZIN Café, where the workday smells of fresh roast</h2>
            <p>Seasonal plates from our chef and coffee by Z&nbsp;Roasters, roasted on the second floor. Two minutes on foot from the beach.</p>
            <ul data-rise>
              <li><b>Open air</b>Spacious seating across three areas</li>
              <li><b>Free coworking</b>Bamboo pavilion and an air-conditioned room</li>
              <li><b>20% back</b>On top-ups with your ZINNER card</li>
            </ul>
            <div className="row"><a className="btn btn-ink" href="https://zin.world/zin-cafe/" {...ext}>Visit the Café</a><a className="btn btn-soft" href="https://zin.world/zin-cafe-menu/" {...ext}>Café Menu</a></div>
          </div>
          <div className="cafe-photos">
            <div className="ph a" data-ring><Photo name="cafe" alt="Double-height ZIN Café with timber beams, steel stairs and long tables" sizes="(min-width:1000px) 56vw, 100vw" /></div>
            <div className="ph b" data-drift><Photo name="cowork" alt="Guests working at long tables in the bamboo coworking pavilion" sizes="(min-width:1000px) 28vw, 50vw" /></div>
            <div className="ph c" data-drift><Photo name="cafe-garden" alt="Guest reading in the café garden under palms" sizes="(min-width:1000px) 28vw, 50vw" /></div>
          </div>
        </section>

        <Rooftop />

        <Wellness />

        <section className="panel events" id="events" data-panel>
          <figure className="wed"><div className="ph" data-ring><Photo name="wedding" alt="Couple marrying before a round flower arch at sunset on the ZIN rooftop" sizes="(min-width:1000px) 58vw, 100vw" /></div><figcaption>Ceremonies on the ocean rooftop</figcaption></figure>
          <div className="events-copy">
            <h2 data-lines>Bring everyone you love</h2>
            <p>Weddings, yoga retreats, birthdays and workshops across the bamboo pavilion, riverside pool deck and ocean rooftop. No rental charge for our venues, only a minimum spend.</p>
            <div className="row"><a className="btn btn-ink" href="https://zin.world/wedding-at-zin/" {...ext}>Plan a Wedding</a><a className="btn btn-soft" href="https://zin.world/zin-retreats/" {...ext}>Host a Retreat</a></div>
          </div>
          <figure className="pav"><div className="ph" data-drift><Photo name="pavilion" alt="Wedding party dancing under string lights in the bamboo pavilion" sizes="(min-width:1000px) 20vw, 50vw" /></div><figcaption>Bamboo pavilion</figcaption></figure>
          <figure className="air"><div className="ph" data-drift><Photo name="aerial" alt="Leaf-shaped shingle roofs and pools of ZIN Canggu seen from above" sizes="(min-width:1000px) 20vw, 50vw" /></div><figcaption>Canggu from above</figcaption></figure>
        </section>

        <section className="panel plus" id="plus" data-panel>
          <div className="plus-copy">
            <h2 data-lines>The more you spend, the more we give</h2>
            <p>Pay with the ZIN+ app at ZIN merchants. Top up Rp&nbsp;300K or more and 20% comes back as ZIN Coins. New accounts start with Rp&nbsp;50K.</p>
            <TopUp />
            <div className="row"><a className="btn btn-light" href="https://apps.apple.com/id/app/zinner-member/id6468147076" {...ext}>App Store</a><a className="btn btn-light" href="https://play.google.com/store/apps/details?id=com.hestara.zinnermember" {...ext}>Google Play</a></div>
          </div>
          <div className="plus-phone"><Image src="/img/app.webp" width={500} height={500} alt="The ZIN+ app showing a member wallet and outlets" loading="lazy" data-phone /></div>
        </section>

        <section className="panel guests" id="guests" data-panel>
          <div className="palm left" aria-hidden="true" />
          <div className="guests-copy">
            <h2 data-lines>Our happy guests</h2>
            <p className="rating"><b>Excellent</b>387 reviews on Tripadvisor</p>
            <Guests />
          </div>
          <div className="guests-side">
            <div className="ph" data-ring><Photo name="swim" alt="Guest resting in the riverside pool at ZIN Canggu" sizes="(min-width:1000px) 50vw, 100vw" /></div>
            <div className="award"><Image src="/img/green-tourism.webp" width={64} height={80} alt="Green Tourism Gold award" loading="lazy" /><p>Honoured with the Green Tourism Gold Award for our sustainability efforts.</p></div>
          </div>
        </section>

        <section className="panel contact" id="contact" data-panel>
          <div className="contact-main">
            <div className="contact-lead">
              <h2 data-lines>Choose your destination</h2>
              <p>Our reservation team will help with any question and find you the best price, guaranteed.</p>
              <div className="row"><a className="btn btn-amber" href="https://wa.me/62816747444" {...ext}>WhatsApp Us</a><a className="btn btn-clear" href="mailto:reservation@zinhotels.com">Email Reservations</a></div>
            </div>
            <address className="place"><div className="ph" data-drift><Photo name="teak-lounge" alt="Sunken lounge beside a private pool at ZIN Canggu" sizes="(min-width:1000px) 30vw, 100vw" /></div><h3>ZIN Canggu</h3><p>Jl. Nelayan No.78, Canggu, Bali 80361<br /><a href="tel:+6281131116646">+62 (0)811-3111-6646</a></p><a className="btn btn-light" href={BOOK.canggu} {...ext}>Book Canggu</a></address>
            <address className="place"><div className="ph" data-drift><Photo name="berawa-veranda" alt="Rattan daybeds on a joglo veranda at ZIN Berawa" sizes="(min-width:1000px) 30vw, 100vw" /></div><h3>ZIN Berawa</h3><p>Jl. Subak Sari 13 No.8, Berawa-Canggu, Bali 80361<br /><a href="tel:+62811371012">+62 (0)811-371-012</a></p><a className="btn btn-light" href={BOOK.berawa} {...ext}>Book Berawa</a></address>
          </div>
          <footer className="footer">
            <div className="soon"><Image src="/brand/zin-logo.svg" width={64} height={64} alt="ZIN" loading="lazy" /><p><b>Coming soon</b><a href="https://zin.world/zin-ubud/" {...ext}>ZIN Ubud</a> and ZIN Ungasan</p></div>
            {SITE_LINKS.map(([t, links]) => <div key={t} className="links"><b>{t}</b>{links.map(([l, h]) => <a key={h} href={h} {...ext}>{l}</a>)}</div>)}
            <div className="links"><b>Follow</b><a href="https://www.instagram.com/worldofzin/" {...ext}>Instagram</a><a href="https://www.facebook.com/zinhotels" {...ext}>Facebook</a></div>
            <p className="legal">© 2026 ZIN World. ZIN Hotels Management, PT PMA Nelayan Laut Biru.</p>
          </footer>
        </section>
      </main>
      <Motion />
    </>
  );
}
