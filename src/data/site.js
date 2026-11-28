/* ==========================================================
   VACCATIO – ALL WEBSITE TEXT AND SETTINGS LIVE HERE.
   Edit this file to change numbers, names, trips or links.
   Things still to fill in are marked XX or "EDIT".
   ========================================================== */

/* EDIT: your WhatsApp number, country code first, digits only.
   Example for +91 98765 43210 → "919876543210" */
export const WHATSAPP_NUMBER = '91XXXXXXXXXX'

/* EDIT: social links (footer and director pages) */
export const social = {
  instagram: '#',
  youtube: '#',
  facebook: '#',
}

const img = (name) => `/assets/img/${name}`

/* Responsive photo sets */
export const purposeSrcSet = (key) =>
  [600, 1000, 1600, 2400].map((w) => `${img(`purpose-${key}-${w}.webp`)} ${w}w`).join(', ')
export const photoSrcSet = (id) =>
  `${img(`photo-${id}-500.webp`)} 500w, ${img(`photo-${id}-960.webp`)} 960w`

/* Used by the hero trip finder and the enquiry form */
export const purposeOptions = [
  'Business discovery',
  'Study abroad visit',
  'Food trail',
  'Leadership retreat',
  'Medical conference',
  'Holiday',
]
export const finderPlaces = ['France', 'Germany', 'Switzerland', 'Dubai', 'Maldives', 'Anywhere']

export const heroFacts = [
  { value: '50,000+', label: 'visas handled by our team' },
  { value: 'XX', label: 'countries our directors have travelled' }, // EDIT
  { value: '6', label: 'kinds of purpose trips' },
]

/* "Why are you travelling?" cards */
export const purposes = [
  {
    key: 'business', title: 'Business discovery', purpose: 'Business discovery', href: '#featured',
    text: 'Trade fairs, markets and meetings with founders, in any country.',
    badge: 'Most asked', tag: 'Led by Hazeeb', h: 1334,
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
    tag: 'Led by Foodie Sha', h: 1500,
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
  {
    key: 'holiday', title: 'Holidays', purpose: null, href: '#journeys',
    text: 'Family trips, honeymoons and friends’ getaways.',
    tag: 'For everyone', h: 1334,
    alt: 'White sandbank in a turquoise lagoon',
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

/* The four directors. To add a photo (portrait, 4:5), save two WebP files in
   public/assets/img/directors/: name.webp (800x1000) and name-400.webp (400x500),
   then set photo: '/assets/img/directors/name.webp'. */
export const directors = [
  {
    id: 'dr-huzair',
    name: 'Dr. Huzair',
    photo: '/assets/img/directors/dr-huzair.webp',
    cardRole: 'Doctor · Professor · Traveller',
    cardStat: { value: 'XX', label: 'countries travelled, and still counting' }, // EDIT
    cardLeads: 'Leads: study visits · medical tours',
    eyebrow: 'Doctor · Professor · Traveller',
    lead: 'A doctor and professor who has made travel a second profession. He has walked the campuses, hospitals and cities that most students and doctors only read about, and he leads the trips that need that kind of eye.',
    stats: [
      { value: 'XX', label: 'countries travelled' }, // EDIT
      { value: 'XX', label: 'universities visited' }, // EDIT
    ],
    lists: [
      // EDIT: his real list of countries
      { label: 'Countries visited', items: ['Country', 'Country', 'Country', 'Country', 'Country', '+ more'] },
      { label: 'Trips he leads', items: ['Study abroad visits', 'Medical and professional tours'], highlight: true },
    ],
    cta: 'Travel with Dr. Huzair',
    second: { text: 'Instagram', href: '#' }, // EDIT
  },
  {
    id: 'hazeeb',
    name: 'Hazeeb',
    photo: '', // EDIT
    cardRole: 'Director · Visa expert',
    cardStat: { value: '50,000+', label: 'visas set up across different countries' },
    cardLeads: 'Leads: business trips · visas',
    eyebrow: 'Director · Visa expert',
    // EDIT: add his company name if he wants it shown
    lead: 'Director of one of South India’s well-known travel and visa companies. Over the years his team has set up more than 50,000 visas for travellers to countries around the world, so the hardest part of your trip is already his daily work.',
    stats: [
      { value: '50,000+', label: 'visas set up' },
      { value: 'XX+', label: 'countries covered' }, // EDIT
    ],
    lists: [
      { label: 'Visa help for', items: ['Schengen (Europe)', 'UAE', 'UK', 'Singapore', 'Malaysia', '+ more'] },
      { label: 'Trips he leads', items: ['Business discovery', 'Visa assistance'], highlight: true },
    ],
    cta: 'Travel with Hazeeb',
    second: { text: 'Visa help', href: '/#visa' },
  },
  {
    id: 'foodie-sha',
    name: 'Foodie Sha',
    photo: '', // EDIT
    cardRole: 'Food and travel influencer, Kerala',
    cardStat: { value: 'XXk', label: 'followers on Instagram' }, // EDIT
    cardLeads: 'Leads: food trails',
    eyebrow: 'Food and travel influencer',
    lead: 'One of Kerala’s best-known food and travel creators. Sha finds the dishes, streets and small kitchens that never make it into a guidebook, and on a Vaccatio food trail you eat where Sha eats.',
    stats: [
      { value: 'XXk', label: 'followers on Instagram' }, // EDIT
      { value: 'XX', label: 'countries tasted' }, // EDIT
    ],
    // EDIT: replace each with a Reel thumbnail and the Reel link
    reels: [
      { img: img('photo-f40707432-500.webp'), href: '#' },
      { img: img('photo-f99541774-500.webp'), href: '#' },
      { img: img('photo-f95541390-500.webp'), href: '#' },
      { img: img('photo-f64964865-500.webp'), href: '#' },
    ],
    lists: [{ label: 'Trips Sha leads', items: ['Food trails'], highlight: true }],
    cta: 'Travel with Foodie Sha',
    second: { text: 'Follow on Instagram', href: '#' }, // EDIT
  },
  {
    id: 'cp-suhail',
    name: 'CP Suhail',
    photo: '/assets/img/directors/cp-suhail.webp',
    cardRole: 'Motivational speaker · Trainer',
    cardStat: { value: 'XX+', label: 'people trained on stage and in teams' }, // EDIT
    eyebrow: 'Motivational speaker · Trainer',
    quote: '“A trip changes you only when you go with a reason.”', // EDIT: a real line he uses
    lead: 'A motivational speaker and trainer who works with students, professionals and business teams. His leadership retreats take a group abroad and turn the journey itself into the training.',
    stats: [
      { value: 'XX+', label: 'people trained' }, // EDIT
      { value: 'XX+', label: 'sessions on stage' }, // EDIT
    ],
    lists: [
      { label: 'Topics', items: ['Leadership', 'Motivation', 'Team building', 'Goal setting'] },
      { label: 'Trips he leads', items: ['Leadership retreats', 'Team trips'] },
    ],
    cta: 'Travel with CP Suhail',
    second: { text: 'Instagram', href: '#' }, // EDIT
  },
]
export const directorById = Object.fromEntries(directors.map((d) => [d.id, d]))

/* Foodie Sha's homepage card tiles */
export const shaCardTiles = [
  { src: img('photo-f40707432-500.webp'), w: 500, h: 333 },
  { src: img('photo-f99541774-500.webp'), w: 500, h: 334 },
  { src: img('photo-f95541390-500.webp'), w: 500, h: 281 },
]

export const journeys = [
  { title: 'Switzerland', text: '7 days · Lucerne, Interlaken', photo: 'f95541390', h: 540, srcset: true, alt: 'Green alpine meadow below snowy peaks' },
  { title: 'Maldives', text: '5 days · Water villa stay', photo: 'f64964865', h: 540, srcset: true, alt: 'Lagoon and jetty in the Maldives' },
  { title: 'Paris', text: '6 days · City and Versailles', photo: 'f82067689', h: 720, srcset: false, alt: 'Historic tower in Paris at dusk' },
  { title: 'Europe combo', text: '12 days · 4 countries', photo: 'f33137712', h: 718, srcset: true, alt: 'Alpine village with mountains' },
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
  { title: 'We do the visa', text: 'Documents, appointments and follow-ups, handled by Hazeeb’s team.' },
  { title: 'You travel', text: 'With a guide, a group, or one of our directors on the big trips.' },
]

/* EDIT: add real Google reviews here. The section stays hidden while this is empty.
   Example: { text: 'Great trip…', name: 'Arjun Menon', trip: 'Switzerland' } */
export const reviews = []
