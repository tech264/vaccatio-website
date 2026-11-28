/* ==========================================================
   THE FOUR DIRECTORS – edit this file to change anything shown
   in the "Four directors" section. No layout code lives here.

   Each card shows: photo, "Director" badge, role, the big card stat and
   "Leads" line (top of the card), then bio, stats and pill lists (below).
   Card looks live in the section component, not here.
   photo  portrait 4:5: save name.webp (800x1000) and name-400.webp (400x500)
          in public/assets/img/directors/, then set the path here.
   lists  pill lists shown under the bio. highlight: true shows the
          list in the stronger colour (used for hard-to-get visas).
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
    lists: [
      // EDIT: check this list against the countries he has really visited
      { label: 'Countries visited', items: ['France', 'Switzerland', 'Italy', 'Germany', 'United Kingdom', 'UAE', 'Turkey', 'Japan', 'Singapore', 'Malaysia', 'Thailand', '+ more'] },
      { label: 'Trips he leads', items: ['Study abroad visits', 'Medical and professional tours'], filled: true },
    ],
  },
  {
    id: 'haseeb',
    name: 'Haseeb',
    photo: '/assets/img/directors/haseeb.webp',
    role: 'Visa expert',
    cardStat: { value: '5,00,000+', label: 'visas set up across different countries' },
    cardLeads: 'Leads: business trips · visas',
    // EDIT: add his company name if he wants it shown
    bio: 'Director of one of South India’s well-known travel and visa companies. Over the years his team has set up more than 5,00,000 visas, including for the countries where most applications get refused, so the hardest part of your trip is already his daily work.',
    stats: [
      { value: '5,00,000+', label: 'visas set up' },
      { value: 'XX+', label: 'countries covered' }, // EDIT
    ],
    lists: [
      { label: 'Hard-to-get visas he handles', items: ['USA', 'United Kingdom', 'Canada', 'Schengen (Europe)', 'Australia', 'New Zealand', 'Japan', 'China'], highlight: true },
      { label: 'Also', items: ['UAE', 'Singapore', 'Malaysia', 'Thailand', '+ more'] },
      { label: 'Trips he leads', items: ['Business discovery', 'Visa assistance'], filled: true },
    ],
  },
  {
    id: 'jaheer-sha',
    name: 'Jaheer Sha',
    photo: '/assets/img/directors/jaheer-sha.webp',
    role: 'Food and travel influencer',
    instagram: { handle: '@foodie_sha_', href: 'https://www.instagram.com/foodie_sha_/reels/' },
    cardStat: { value: 'XXk', label: 'followers on Instagram' }, // EDIT
    cardLeads: 'Leads: food trails',
    bio: 'Known on Instagram as Foodie Sha, he is one of Kerala’s best-known food and travel creators. He finds the dishes, streets and small kitchens that never make it into a guidebook, and on a Vaccatio food trail you eat where he eats.',
    stats: [
      { value: 'XXk', label: 'followers on Instagram' }, // EDIT
      { value: 'XX', label: 'countries travelled' }, // EDIT
    ],
    lists: [
      { label: 'Best countries to travel and eat', items: ['Thailand', 'Turkey', 'Japan', 'Malaysia', 'Indonesia (Bali)', 'Vietnam', 'UAE', 'Georgia', '+ more'] },
      { label: 'Trips he leads', items: ['Food trails'], filled: true },
    ],
  },
  {
    id: 'cp-suhail',
    name: 'CP Suhail',
    photo: '/assets/img/directors/cp-suhail.webp',
    role: 'Trainer · Himalayan mountaineer',
    cardStat: { value: '1,00,000+', label: 'people trained in workshops and teams' },
    cardLeads: 'Leads: leadership retreats',
    quote: '“A trip changes you only when you go with a reason.”', // EDIT: a real line he uses
    bio: 'Managing Director of MARK Career Academy, one of Kerala’s well-known life-skills institutions, and a Himalayan mountaineer. He has trained more than one lakh students, parents, teachers and corporate teams across India and the Middle East, using games, stories and activities instead of lectures. A certified NLP outbound trainer and counsellor, he holds an MBA, an MFA and an IAB (UK) qualification, and is active in CIGI, JCI and the Human Rights Protection Council, Kerala.',
    stats: [
      { value: '1,00,000+', label: 'people trained' },
      { value: 'MD', label: 'MARK Career Academy' },
    ],
    lists: [
      { label: 'Topics', items: ['Career planning', 'Goal setting', 'Leadership', 'Team building', 'NLP', 'MBTI', 'Stress management', 'Communication', 'Conflict management'] },
      { label: 'Trips he leads', items: ['Leadership retreats', 'Team trips'], filled: true },
    ],
  },
]

/* Jaheer Sha's three Reel tiles on his card (they open his Instagram Reels).
   EDIT: replace with real Reel thumbnails */
export const shaCardTiles = [
  { src: img('photo-f40707432-500.webp'), w: 500, h: 333 },
  { src: img('photo-f99541774-500.webp'), w: 500, h: 334 },
  { src: img('photo-f95541390-500.webp'), w: 500, h: 281 },
]
