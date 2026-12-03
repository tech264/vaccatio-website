/* ==========================================================
   VACATIO – ALL WEBSITE TEXT AND SETTINGS LIVE HERE.
   Edit this file to change numbers, names, trips or links.
   Things still to fill in are marked XX or "EDIT".
   ========================================================== */

/* EDIT: your WhatsApp number, country code first, digits only.
   Example for +91 98765 43210 → "919876543210" */
export const WHATSAPP_NUMBER = '919961739000'

/* Vacatio's social links, shown in the footer */
export const social = {
  instagram: 'https://www.instagram.com/vacatio____/',
  facebook: 'https://www.facebook.com/share/1EgnKnFMpx/',
  linkedin: 'https://www.linkedin.com/in/vacatio-travels-27b028454',
}

const img = (name) => `/assets/img/${name}`

/* Responsive photo sets */
export const purposeSrcSet = (key) =>
  [600, 1000, 1600, 2400].map((w) => `${img(`purpose-${key}-${w}.webp`)} ${w}w`).join(', ')
export const photoSrcSet = (id) =>
  `${img(`photo-${id}-500.webp`)} 500w, ${img(`photo-${id}-960.webp`)} 960w`

/* Used by the hero trip finder and the enquiry form */
export const purposeOptions = [
  'Holiday',
  'Business discovery',
  'Study abroad visit',
  'Food trail',
  'Leadership retreat',
  'Medical conference',
]
export const finderPlaces = ['Anywhere', 'Dubai', 'Thailand', 'Bali', 'Turkey', 'Japan', 'Singapore', 'Maldives', 'Switzerland', 'France', 'Greece', 'Kashmir']

export const heroFacts = [
  { value: '5,00,000+', label: 'visas handled by our team' },
  { value: '58+', label: 'countries our directors have travelled' },
  { value: '6', label: 'kinds of purpose trips' },
]

/* "Why are you travelling?" cards. The first one (Holidays) is shown bigger and highlighted. */
export const purposes = [
  {
    key: 'holiday', title: 'Holidays', purpose: 'Holiday', href: '#journeys',
    text: 'Family trips, honeymoons and friends’ getaways, to the world’s favourite places.',
    badge: 'Holidays first', tag: 'For everyone', h: 1334, featured: true,
    alt: 'White sandbank in a turquoise lagoon',
  },
  {
    key: 'business', title: 'Business discovery', purpose: 'Business discovery', href: '#featured',
    text: 'Trade fairs, markets and meetings with founders, in any country.',
    tag: 'Led by Haseeb', h: 1334,
    alt: 'Visitors browsing stalls at a busy trade fair',
  },
  {
    key: 'study', title: 'Study abroad visit', purpose: 'Study abroad visit', href: '#enquire',
    text: 'Walk the campus and meet the faculty before you apply.',
    tag: 'Led by Dr. Huzair', h: 1500,
    alt: 'Two students walking in front of a university building',
  },
  {
    key: 'food', title: 'Food trails', purpose: 'Food trail', href: '#enquire',
    text: 'Eat where the locals eat, with a camera rolling.',
    tag: 'Led by Jaheer Sha', h: 1500,
    alt: 'Cooks smiling at a night food stall',
  },
  {
    key: 'leadership', title: 'Leadership retreats', purpose: 'Leadership retreat', href: '#enquire',
    text: 'Training sessions abroad for teams and young leaders.',
    tag: 'Led by CP Suhail', h: 1501,
    alt: 'Speaker addressing a full auditorium',
  },
  {
    key: 'medical', title: 'Medical and professional', purpose: 'Medical conference', href: '#enquire',
    text: 'Conferences, hospital visits and CME tours.',
    tag: 'Led by Dr. Huzair', h: 1500,
    alt: 'Doctor presenting to an audience',
  },
]

/* "How a purpose trip works" – country picker and example plan.
   value is used inside sentences ("Plan my UK trip", "landmarks of the UK"). */
export const countries = [
  { label: 'Any country', value: 'Any country' },
  { label: 'France', value: 'France' },
  { label: 'Germany', value: 'Germany' },
  { label: 'Dubai', value: 'Dubai' },
  { label: 'Japan', value: 'Japan' },
  { label: 'Singapore', value: 'Singapore' },
  { label: 'UK', value: 'the UK' },
  { label: 'Turkey', value: 'Turkey' },
]

/* {country} is replaced with the chosen country */
export const exampleTrip = {
  title: 'Example: a business discovery trip',
  duration: '7–10 days',
  days: [
    { day: 'Day 1–2', text: 'Cities and landmarks of {country}' },
    { day: 'Day 3', text: 'A trade fair or industry visit' },
    { day: 'Day 4', text: 'Meet Malayali entrepreneurs who live and work there' },
    { day: 'Day 5', text: 'Market and retail walk: what sells and why' },
    { day: 'Day 6–8', text: 'Explore more, then fly home' },
  ],
  includes: ['Visa', 'Flights', 'Hotels', 'Meetings arranged', 'Malayalam-speaking guide'],
}

/* "Popular journeys". photo = the id in public/assets/img/photo-<id>-960.webp (3:4) */
export const journeys = [
  { title: 'Dubai', text: '5 days · Burj Khalifa, desert safari', photo: 'f41102018', h: 1280, srcset: true, alt: 'Dubai Creek with the Burj Khalifa on the skyline' },
  { title: 'Thailand', text: '6 days · Bangkok, Phuket, Phi Phi', photo: 'f68489357', h: 1280, srcset: true, alt: 'Green island in clear turquoise water' },
  { title: 'Bali', text: '6 days · Ubud, rice terraces, beaches', photo: 'f250383', h: 1280, srcset: true, alt: 'Palm trees above green rice terraces' },
  { title: 'Turkey', text: '8 days · Istanbul, Cappadocia', photo: 'f64144506', h: 1280, srcset: true, alt: 'Hot-air balloons rising at dawn' },
  { title: 'Switzerland', text: '7 days · Lucerne, Interlaken', photo: 'f95541390', h: 540, srcset: true, alt: 'Green alpine meadow below snowy peaks' },
  { title: 'Maldives', text: '5 days · Water villa stay', photo: 'f64964865', h: 540, srcset: true, alt: 'Lagoon and jetty in the Maldives' },
  { title: 'Japan', text: '8 days · Tokyo, Kyoto, Mount Fuji', photo: 'f10283874', h: 1280, srcset: true, alt: 'Snowy Mount Fuji over a lake with cherry blossom' },
  { title: 'Singapore', text: '4 days · Marina Bay, Sentosa', photo: 'f137547101', h: 1280, srcset: true, alt: 'Marina Bay lit up at night' },
  { title: 'Greece', text: '7 days · Athens, Santorini', photo: 'f159090912', h: 1280, srcset: true, alt: 'White houses and blue domes on a cliff above the sea' },
  { title: 'Paris', text: '6 days · City and Versailles', photo: 'f82067689', h: 720, srcset: false, alt: 'Historic tower in Paris at dusk' },
  { title: 'Europe combo', text: '12 days · 4 countries', photo: 'f33137712', h: 718, srcset: true, alt: 'Alpine village with mountains' },
  { title: 'Kashmir', text: '6 days · Srinagar, Gulmarg', photo: 'kashmir', h: 1280, srcset: true, alt: 'Houseboats on a lake below snowy mountains' },
]

/* "All sorted" world map: the plane flies from Kochi through each stop in this order.
   A trip with stop 'kochi' at the end is shown when the plane lands back home.
   stop must be one of the places in scripts/make-map.cjs (run it after adding a new place). */
export const routeTrips = [
  { stop: 'srinagar', country: 'Kashmir', days: '6 days', title: 'Houseboats and snow in Kashmir', purpose: 'Holiday', where: 'Kashmir' },
  { stop: 'dubai', country: 'UAE', days: '5 days', title: 'Trade fair week in Dubai', purpose: 'Business discovery', where: 'Dubai' },
  { stop: 'berlin', country: 'Germany', days: '8 days', title: 'Campus visits in Berlin', purpose: 'Study abroad visit', where: 'Germany' },
  { stop: 'osaka', country: 'Japan', days: '7 days', title: 'Street food in Osaka', purpose: 'Food trail', where: 'Japan' },
  { stop: 'singapore', country: 'Singapore', days: '4 days', title: 'Leadership retreat', purpose: 'Leadership retreat', where: 'Singapore' },
  { stop: 'kochi', country: 'Kerala', days: '5 days', title: 'Backwaters and Munnar hills', purpose: 'Holiday', where: 'Kerala' },
]

export const visas = [
  { country: 'Schengen (Europe)', type: 'Tourist · Business' },
  { country: 'UAE', type: 'Tourist · Visit' },
  { country: 'UK', type: 'Standard visitor' },
  { country: 'Singapore and Malaysia', type: 'Tourist' },
]

export const steps = [
  { title: 'Tell us why', text: 'Business, study, food or rest. One WhatsApp message is enough.' },
  { title: 'We plan it', text: 'Route, hotels, meetings and visits, shaped around your purpose.' },
  { title: 'We do the visa', text: 'Documents, appointments and follow-ups, handled by Haseeb’s team.' },
  { title: 'You travel', text: 'With a guide, a group, or one of our directors on the big trips.' },
]

/* EDIT: add real Google reviews here. The section stays hidden while this is empty.
   Example: { text: 'Great trip…', name: 'Arjun Menon', trip: 'Switzerland' } */
export const reviews = []
