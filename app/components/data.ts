export const BOOK = {
  canggu: 'https://booking.zin.world/offers?hotel=ZCRV',
  berawa: 'https://booking.zin.world/offers?hotel=ZBVB',
};
export const NAV = [
  ['canggu', 'Canggu'], ['berawa', 'Berawa'], ['cafe', 'Café & Cowork'], ['rooftop', 'Rooftop'],
  ['wellness', 'Wellness'], ['events', 'Events'], ['plus', 'ZIN+'], ['contact', 'Contact'],
] as const;
export const ROOMS = [
  { id: 'court', name: 'The Resort', img: 'canggu-court', alt: 'Guest in the central pool at ZIN Canggu beneath curved bamboo roofs', fact: '36 rooms, 3 pools', note: 'One of the best rated boutique hotels in Bali, 100\u00a0m from Canggu Beach.' },
  { id: 'bamboo', name: 'Bamboo Pool Villa', img: 'bamboo-villa', alt: 'Four-poster bed under a woven bamboo roof with arched windows', fact: '60\u00a0sqm, private pool and garden', note: 'Polished concrete under a traditional bamboo roof, shaped to let the air move through.' },
  { id: 'teak', name: 'Teak Pool Villa', img: 'teak-villa', alt: 'Century-old teak joglo house facing its own pool and sun loungers', fact: '60\u00a0sqm, private pool and garden', note: 'Century-old joglo houses, rebuilt with contemporary design and soft natural finishes.' },
  { id: 'junior', name: 'Junior Suite', img: 'deluxe-teak', alt: 'View from bed through open doors to a planted suite balcony', fact: '54\u00a0sqm, balcony and shared pool', note: 'A bright, airy studio on the upper floors where you can close off the outside world.' },
  { id: 'bamboo-room', name: 'Deluxe Bamboo Room', img: 'suite', alt: 'Bright deluxe room with a canopy bed, desk and tall garden windows', fact: '28\u00a0sqm, shared pool access', note: 'A canopy bed, a desk and tall garden windows, steps from the water.' },
] as const;
export const SPACES = [
  { id: 'heven', name: 'HEVEN', img: 'heven', alt: 'Breakfast tables under rattan lamps facing the ocean', text: 'Breakfast and rooftop dining with ocean views.' },
  { id: 'middle', name: 'Middle Bar', img: 'middle-bar', alt: 'Bartender preparing drinks beneath white timber rafters', text: 'Indoor bar comfort before moving to sunset.' },
  { id: 'sin', name: 'SIN Bar', img: 'sin-bar', alt: 'Striped deck chairs on the open rooftop after sunset', text: 'Open-air sunset cocktails with a 180° ocean view.' },
] as const;
export const REVIEWS = [
  { who: 'v i c', title: 'Would return in a heartbeat', text: 'Fantastic hotel with warm and friendly service. The room, food and hotel spaces were lovely. We were picked up from the airport by a friendly driver and given coconuts in our room on arrival.' },
  { who: 'Florentine S', title: 'Great place!', text: 'We really enjoyed ZIN. The facilities are incredible (3 pools), the staff is so friendly and helpful and the rooms are spacious with good facilities.' },
  { who: 'Mark J', title: 'Amazing experience', text: 'The staff at Zin are amazing!! So friendly and helpful. I loved it so much that I have rebooked. Great service, great food and great amenities!!' },
  { who: 'Julz H', title: 'Peaceful in the middle of busy Canggu', text: 'The highlight was the kind and attentive staff, and the delicious smoothie bowls and iced coffee that I had each morning.' },
  { who: 'pieter', title: 'Great!', text: 'Nice resort, small, close to the beach. Friendly staff, good food. Great spa and good fitness. Best cappuccino ever. Rooms are cosy and spacious.' },
] as const;
export const SITE_LINKS: [string, [string, string][]][] = [
  ['Eat & Drink', [['Café Menu', 'https://zin.world/zin-cafe-menu/'], ['Rooftop Menu', 'https://zin.world/heven-and-sin-menu/'], ['Deals & Events', 'https://zin.world/deals-events/']]],
  ['Fitness & Wellness', [['ZINFIT Studio', 'https://zycle.co/'], ['Gym', 'https://zin.world/open-gym/'], ['Recovery', 'https://zin.world/recovery/']]],
  ['ZIN Impact', [['Mission', 'https://zin.world/zin-impact/'], ['ZIN Green', 'https://zin.world/zin-impact/zin-green/'], ['Bali Guide', 'https://zin.world/bali-guide/']]],
  ['Company', [['About ZIN', 'https://zin.world/about/'], ['Careers', 'https://zin.world/careers-at-zin-world/'], ['Membership F.A.Q', 'https://zin.world/zin-app-faq/']]],
];

/** Phones get a still hero and CSS scroll reveals, so three.js, GSAP and Lenis are never downloaded there. Keep in step with globals.css. */
export const PHONE = '(max-width:767px), (pointer:coarse) and (max-height:500px)';

/** ZIN's own four-step recovery ritual. `y` is where the step sits on the warmth curve, in percent. */
export const RITUAL = [
  { key: 'heat', name: 'Heat', img: 'heat', y: 14, alt: 'Guests in the wood-lined infrared heat room facing the sea', text: 'Infrared heat on the rooftop, or a Nordic-style heat room in the garden.' },
  { key: 'cold', name: 'Cold', img: 'cold', y: 86, alt: 'Two guests in cedar cold plunge tubs at sunset above the ocean', text: 'Step into a cold plunge to refresh, reset and wake the senses.' },
  { key: 'water', name: 'Water', img: 'sunset-pool', y: 40, alt: 'Two guests in the rooftop jacuzzi at sunset above the ocean', text: 'Loosen up in the rooftop jacuzzi or the garden pool.' },
  { key: 'rest', name: 'Rest', img: 'rest', y: 62, alt: 'Loungers and recovery tubs on the ZIN rooftop at sunset', text: 'Slow down by the ocean or among the plants before you return to your day.' },
];
