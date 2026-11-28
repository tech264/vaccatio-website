/* ==========================================================
   THE FOUR DIRECTORS – edit this file to change anything shown
   in the "Four directors" section. No layout code lives here.

   Each card shows: photo, role, the big card stat and "Leads" line (top of the
   card), then bio, stats, chips and trips (below). Card looks live in the
   section component, not here.
   photo  portrait 4:5: save name.webp (800x1000) and name-400.webp (400x500)
          in public/assets/img/directors/, then set the path here.
   Things still to fill in are marked XX or EDIT.
   ========================================================== */

const img = (name) => `/assets/img/${name}`

export const directors = [
  {
    id: 'dr-huzair',
    name: 'Dr. Huzair',
    photo: '/assets/img/directors/dr-huzair.webp',
    role: 'Doctor · Professor · Traveller',
    cardStat: { value: 'XX', label: 'countries travelled, and still counting' }, // EDIT
    cardLeads: 'Leads: study visits · medical tours',
    bio: 'A doctor and professor who has made travel a second profession. He has walked the campuses, hospitals and cities that most students and doctors only read about, and he leads the trips that need that kind of eye.',
    stats: [
      { value: 'XX', label: 'countries travelled' }, // EDIT
      { value: 'XX', label: 'universities visited' }, // EDIT
    ],
    // EDIT: his real list of countries
    chips: { label: 'Countries visited', items: ['Country', 'Country', 'Country', 'Country', 'Country', '+ more'] },
    trips: { label: 'Trips he leads', items: ['Study abroad visits', 'Medical and professional tours'] },
  },
  {
    id: 'hazeeb',
    name: 'Hazeeb',
    photo: '/assets/img/directors/hazeeb.webp',
    role: 'Director · Visa expert',
    cardStat: { value: '5,00,000+', label: 'visas set up across different countries' },
    cardLeads: 'Leads: business trips · visas',
    // EDIT: add his company name if he wants it shown
    bio: 'Director of one of South India’s well-known travel and visa companies. Over the years his team has set up more than 5,00,000 visas for travellers to countries around the world, so the hardest part of your trip is already his daily work.',
    stats: [
      { value: '5,00,000+', label: 'visas set up' },
      { value: 'XX+', label: 'countries covered' }, // EDIT
    ],
    chips: { label: 'Visa help for', items: ['Schengen (Europe)', 'UAE', 'UK', 'Singapore', 'Malaysia', '+ more'] },
    trips: { label: 'Trips he leads', items: ['Business discovery', 'Visa assistance'] },
  },
  {
    id: 'foodie-sha',
    name: 'Foodie Sha',
    photo: '/assets/img/directors/foodie-sha.webp',
    role: 'Food and travel influencer, Kerala',
    cardStat: { value: 'XXk', label: 'followers on Instagram' }, // EDIT
    cardLeads: 'Leads: food trails',
    bio: 'One of Kerala’s best-known food and travel creators. Sha finds the dishes, streets and small kitchens that never make it into a guidebook, and on a Vaccatio food trail you eat where Sha eats.',
    stats: [
      { value: 'XXk', label: 'followers on Instagram' }, // EDIT
      { value: 'XX', label: 'countries tasted' }, // EDIT
    ],
    // EDIT: Sha's real number and list of countries
    countriesTravelled: 'XX',
    countries: ['Country', 'Country', 'Country', 'Country', 'Country', '+ more'],
    trips: { label: 'Trips Sha leads', items: ['Food trails'] },
  },
  {
    id: 'cp-suhail',
    name: 'CP Suhail',
    photo: '/assets/img/directors/cp-suhail.webp',
    role: 'Motivational speaker · Trainer',
    cardStat: { value: 'XX+', label: 'people trained on stage and in teams' }, // EDIT
    quote: '“A trip changes you only when you go with a reason.”', // EDIT: a real line he uses
    bio: 'A motivational speaker and trainer who works with students, professionals and business teams. His leadership retreats take a group abroad and turn the journey itself into the training.',
    stats: [
      { value: 'XX+', label: 'people trained' }, // EDIT
      { value: 'XX+', label: 'sessions on stage' }, // EDIT
    ],
    chips: { label: 'Topics', items: ['Leadership', 'Motivation', 'Team building', 'Goal setting'] },
    trips: { label: 'Trips he leads', items: ['Leadership retreats', 'Team trips'] },
  },
]

/* Foodie Sha's three Reel tiles on his card. EDIT: replace with real Reel thumbnails */
export const shaCardTiles = [
  { src: img('photo-f40707432-500.webp'), w: 500, h: 333 },
  { src: img('photo-f99541774-500.webp'), w: 500, h: 334 },
  { src: img('photo-f95541390-500.webp'), w: 500, h: 281 },
]
