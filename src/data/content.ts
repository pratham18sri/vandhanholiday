export type DestinationCategory = 'international' | 'domestic';
export type DestinationFilter = 'all' | DestinationCategory;

export type DestinationValue =
  | 'Help me choose'
  | 'Thailand'
  | 'Vietnam'
  | 'Dubai'
  | 'Singapore'
  | 'Malaysia'
  | 'Gujarat'
  | 'Himachal Pradesh'
  | 'Kashmir Valley'
  | 'Kerala Backwaters'
  | 'Royal Rajasthan'
  | 'Goa Coast & Heritage'
  | 'Elsewhere in India';

export type HeroSceneId = 'krabi' | 'hoian' | 'pattaya' | 'gujarat';

export interface HeroScene {
  id: HeroSceneId;
  indexLabel: string;
  place: string;
  country: string;
  subtitle: string;
  coords: string;
  alt: string;
  plannerValue: DestinationValue;
}

export interface DestinationItem {
  id: string;
  name: Exclude<DestinationValue, 'Help me choose' | 'Elsewhere in India'>;
  category: DestinationCategory;
  speciality?: boolean;
  caption: string;
  actionLabel: string;
  alt: string;
  layout: 'speciality' | 'secondary' | 'feature';
}

export interface IconicEscapeItem {
  id: string;
  duration: string;
  title: string;
  plannerValue: DestinationValue;
  highlights: string;
  category: DestinationCategory;
  alt: string;
}

export type SightseeingRegion = 'all' | 'pattaya' | 'bangkok' | 'phuket' | 'krabi' | 'vietnam';

export interface SightseeingItem {
  id: string;
  title: string;
  region: Exclude<SightseeingRegion, 'all'>;
  regionLabel: string;
  photoKey: string;
  plannerValue: DestinationValue;
  note?: string;
}

export interface ClientReviewItem {
  id: string;
  name: string;
  origin: string;
  trip: string;
  quote: string;
}

export interface AgencyService {
  id: string;
  title: string;
  description: string;
}

export interface PlanningStep {
  number: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS = [
  { id: 'destinations', label: 'Destinations', href: '#destinations' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'faqs', label: 'FAQs', href: '#faqs' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'Vandan Holidays · Ahmedabad, India',
  headlineLine1: 'Island days in Thailand.',
  headlineLine2: 'Lantern nights in Vietnam.',
  supportingCopy:
    'We specialise in Thailand and Vietnam with contracted hotel rates, own transport, flight tickets and custom tours.',
  primaryAction: 'Plan my trip',
  secondaryAction: 'Explore destinations',
} as const;

export const HERO_SCENES: Record<HeroSceneId, HeroScene> = {
  krabi: {
    id: 'krabi',
    indexLabel: '01',
    place: 'Krabi',
    country: 'Thailand',
    subtitle: 'Limestone cliffs & island days',
    coords: '8.0863° N · 98.9063° E',
    alt: 'Turquoise bay and limestone cliffs in Krabi, Thailand with a traditional wooden long-tail boat in bright morning light',
    plannerValue: 'Thailand',
  },
  hoian: {
    id: 'hoian',
    indexLabel: '02',
    place: 'Hội An',
    country: 'Vietnam',
    subtitle: 'Lantern river & old town',
    coords: '15.8801° N · 108.3380° E',
    alt: 'Hội An river at blue hour with warm lantern reflections and historic riverside shopfronts',
    plannerValue: 'Vietnam',
  },
  pattaya: {
    id: 'pattaya',
    indexLabel: '03',
    place: 'Pattaya & Bangkok',
    country: 'Thailand',
    subtitle: 'Coral Island, shows & skywalks',
    coords: '12.9236° N · 100.8825° E',
    alt: 'Pattaya coastline bay with speedboats and tropical palm promenade',
    plannerValue: 'Thailand',
  },
  gujarat: {
    id: 'gujarat',
    indexLabel: '04',
    place: 'White Rann',
    country: 'Gujarat',
    subtitle: 'Kutch salt desert & heritage',
    coords: '23.8315° N · 69.5286° E',
    alt: 'Panoramic white salt desert landscape of the Rann of Kutch in Gujarat',
    plannerValue: 'Gujarat',
  },
};

export const HERO_SCENE_ORDER: HeroSceneId[] = ['krabi', 'hoian', 'pattaya', 'gujarat'];

export const DESTINATION_GROUPS: {
  label: string;
  options: Exclude<DestinationValue, 'Help me choose'>[];
}[] = [
  {
    label: 'International',
    options: ['Thailand', 'Vietnam', 'Dubai', 'Singapore', 'Malaysia'],
  },
  {
    label: 'Domestic',
    options: [
      'Gujarat',
      'Himachal Pradesh',
      'Kashmir Valley',
      'Kerala Backwaters',
      'Royal Rajasthan',
      'Goa Coast & Heritage',
      'Elsewhere in India',
    ],
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'thailand',
    name: 'Thailand',
    category: 'international',
    speciality: true,
    caption:
      'Start with Bangkok’s night markets and Pattaya’s islands, then slow down on the beaches of Krabi or Phuket.',
    actionLabel: 'Plan Thailand',
    alt: 'Wat Arun temple spires rising beside the Chao Phraya river in Bangkok, Thailand',
    layout: 'speciality',
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    category: 'international',
    speciality: true,
    caption:
      'Pair coffee in Hanoi’s Old Quarter and Đà Nẵng’s Golden Bridge with a day among the limestone islands of Hạ Long Bay.',
    actionLabel: 'Plan Vietnam',
    alt: 'Wooden boat cruising between emerald limestone islands in Hạ Long Bay, Vietnam',
    layout: 'speciality',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    category: 'international',
    caption:
      'Cross Dubai Creek by abra and watch the skyline light up after sunset.',
    actionLabel: 'Plan Dubai',
    alt: 'Traditional wooden abra boat crossing the waters of Dubai Creek',
    layout: 'secondary',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    category: 'international',
    caption:
      'Spend the morning among the Supertrees and the evening at a hawker centre.',
    actionLabel: 'Plan Singapore',
    alt: 'Supertree Grove towers framed by tropical foliage in Singapore',
    layout: 'secondary',
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    category: 'international',
    caption:
      'Explore Kuala Lumpur’s streets, then make time for the sandy coves of Langkawi.',
    actionLabel: 'Plan Malaysia',
    alt: 'Petronas Twin Towers rising above green park treetops in Kuala Lumpur, Malaysia',
    layout: 'secondary',
  },
  {
    id: 'gujarat',
    name: 'Gujarat',
    category: 'domestic',
    caption:
      'Walk through Ahmedabad’s old city, meet the artisans of Kutch or head to the coast at Dwarka.',
    actionLabel: 'Plan Gujarat',
    alt: 'Intricately carved stone pillars and stepped levels of Adalaj Stepwell in Gujarat',
    layout: 'feature',
  },
];

export const ICONIC_ESCAPES: IconicEscapeItem[] = [
  {
    id: 'himachal',
    duration: '6 NIGHTS · 7 DAYS',
    title: 'Himachal Pradesh',
    plannerValue: 'Himachal Pradesh',
    highlights: 'Shimla · Manali · Dharamshala · Solang Valley Snow & Pine Forests',
    category: 'domestic',
    alt: 'Tall pine forests and snow-dusted Himalayan peaks in Solang Valley, Himachal Pradesh',
  },
  {
    id: 'kashmir',
    duration: '5 NIGHTS · 6 DAYS',
    title: 'Kashmir Valley',
    plannerValue: 'Kashmir Valley',
    highlights: 'Srinagar · Dal Lake Shikaras · Gulmarg Gondola · Pahalgam Meadows',
    category: 'domestic',
    alt: 'Traditional wooden shikara gliding across Dal Lake with mountains in Srinagar, Kashmir',
  },
  {
    id: 'kerala',
    duration: '5 NIGHTS · 6 DAYS',
    title: 'Kerala Backwaters',
    plannerValue: 'Kerala Backwaters',
    highlights: 'Munnar Tea Hills · Thekkady Spice Wildlife · Alleppey Houseboats',
    category: 'domestic',
    alt: 'Traditional thatched houseboats moored along palm-lined backwaters in Alleppey, Kerala',
  },
  {
    id: 'rajasthan',
    duration: '6 NIGHTS · 7 DAYS',
    title: 'Royal Rajasthan',
    plannerValue: 'Royal Rajasthan',
    highlights: 'Jaipur Pink City · Jodhpur Fortresses · Lake Pichola Udaipur',
    category: 'domestic',
    alt: 'Pink sandstone facade of Hawa Mahal in Jaipur, Rajasthan',
  },
  {
    id: 'goa',
    duration: '4 NIGHTS · 5 DAYS',
    title: 'Goa Coast & Heritage',
    plannerValue: 'Goa Coast & Heritage',
    highlights: 'Portuguese Quarters · Private Catamaran · Sun-drenched Shores',
    category: 'domestic',
    alt: 'Colourful Portuguese-era street and heritage homes in Fontainhas, Goa',
  },
  {
    id: 'thailand-escape',
    duration: '7 NIGHTS · 8 DAYS',
    title: 'Thailand Escape',
    plannerValue: 'Thailand',
    highlights: 'Bangkok Temples · Pattaya Floating Markets · Coral Island Cruises',
    category: 'international',
    alt: 'Wat Arun riverside temple complex in Bangkok, Thailand',
  },
];

export const SIGHTSEEING_REGIONS: { id: SightseeingRegion; label: string }[] = [
  { id: 'all', label: 'All Sightseeings' },
  { id: 'pattaya', label: 'Pattaya (11)' },
  { id: 'bangkok', label: 'Bangkok (7)' },
  { id: 'phuket', label: 'Phuket (4)' },
  { id: 'krabi', label: 'Krabi (3)' },
  { id: 'vietnam', label: 'Vietnam (4)' },
];

export const SIGHTSEEING_GALLERY: SightseeingItem[] = [
  // PATTAYA (11)
  {
    id: 'pat-alcazar',
    title: 'Alcazar Show',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'pattaya',
    plannerValue: 'Thailand',
    note: 'Evening cabaret show',
  },
  {
    id: 'pat-coral',
    title: 'Coral Island',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'kohlarn',
    plannerValue: 'Thailand',
    note: 'Koh Larn speedboat & beach',
  },
  {
    id: 'pat-city-gems',
    title: 'Pattaya City Tour + Gems Gallery',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'pattaya',
    plannerValue: 'Thailand',
  },
  {
    id: 'pat-tiger-gems',
    title: 'Pattaya City Tour + Tiger Park + Gems Gallery (Only Transfer)',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'nongnooch',
    plannerValue: 'Thailand',
  },
  {
    id: 'pat-floating',
    title: 'Pattaya City Tour + Floating Market (With Boating)',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'floating',
    plannerValue: 'Thailand',
  },
  {
    id: 'pat-nongnooch-full',
    title: 'Nong Nooch Village + SS Bus + Lunch + 2 Shows',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'nongnooch',
    plannerValue: 'Thailand',
  },
  {
    id: 'pat-nongnooch-sic',
    title: 'Nong Nooch Village (SIC)',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'nongnooch',
    plannerValue: 'Thailand',
  },
  {
    id: 'pat-sanctuary',
    title: 'The Sanctuary of Truth Museum',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'sanctuary',
    plannerValue: 'Thailand',
  },
  {
    id: 'pat-frost',
    title: 'Frost Magical Ice of Siam',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'sanctuary',
    plannerValue: 'Thailand',
  },
  {
    id: 'pat-minisiam',
    title: 'Mini Siam',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'floating',
    plannerValue: 'Thailand',
  },
  {
    id: 'pat-spacecube',
    title: 'Space and Time Cube Pattaya',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    photoKey: 'pattaya',
    plannerValue: 'Thailand',
  },
  // BANGKOK (7)
  {
    id: 'bkk-safari',
    title: 'Safari World and Marine Park',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    photoKey: 'watarun',
    plannerValue: 'Thailand',
  },
  {
    id: 'bkk-city',
    title: 'Bangkok City Tour (Golden Buddha + Marble Buddha)',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    photoKey: 'marble',
    plannerValue: 'Thailand',
  },
  {
    id: 'bkk-madame',
    title: 'Madame Tussauds and Ocean Sea Life',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    photoKey: 'mahanakhon',
    plannerValue: 'Thailand',
  },
  {
    id: 'bkk-cruise',
    title: 'Chao Phraya Princess Dinner River Cruise',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    photoKey: 'chaophraya',
    plannerValue: 'Thailand',
  },
  {
    id: 'bkk-spacecube',
    title: 'Space and Time Cube Bangkok',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    photoKey: 'mahanakhon',
    plannerValue: 'Thailand',
  },
  {
    id: 'bkk-jurassic',
    title: 'Jurassic World',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    photoKey: 'watarun',
    plannerValue: 'Thailand',
  },
  {
    id: 'bkk-mahanakhon',
    title: 'Mahanakhon Sky Walk',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    photoKey: 'mahanakhon',
    plannerValue: 'Thailand',
  },
  // PHUKET (4)
  {
    id: 'hkt-phiphi',
    title: 'Phi Phi Island',
    region: 'phuket',
    regionLabel: 'Phuket',
    photoKey: 'krabi',
    plannerValue: 'Thailand',
  },
  {
    id: 'hkt-fantasea',
    title: 'FantaSea Show',
    region: 'phuket',
    regionLabel: 'Phuket',
    photoKey: 'jamesbond',
    plannerValue: 'Thailand',
  },
  {
    id: 'hkt-carnival',
    title: 'Magic Carnival Show',
    region: 'phuket',
    regionLabel: 'Phuket',
    photoKey: 'krabi',
    plannerValue: 'Thailand',
  },
  {
    id: 'hkt-jamesbond',
    title: 'James Bond Island',
    region: 'phuket',
    regionLabel: 'Phuket',
    photoKey: 'jamesbond',
    plannerValue: 'Thailand',
  },
  // KRABI (3)
  {
    id: 'kbv-4island',
    title: '4 Island',
    region: 'krabi',
    regionLabel: 'Krabi',
    photoKey: 'krabi',
    plannerValue: 'Thailand',
  },
  {
    id: 'kbv-7island',
    title: '7 Island',
    region: 'krabi',
    regionLabel: 'Krabi',
    photoKey: 'kohlarn',
    plannerValue: 'Thailand',
  },
  {
    id: 'kbv-emerald',
    title: 'Jungle Tour + Emerald Pool',
    region: 'krabi',
    regionLabel: 'Krabi',
    photoKey: 'emerald',
    plannerValue: 'Thailand',
  },
  // VIETNAM (4)
  {
    id: 'vn-goldenbridge',
    title: 'Golden Bridge, Bà Nà Hills (Đà Nẵng)',
    region: 'vietnam',
    regionLabel: 'Vietnam',
    photoKey: 'goldenbridge',
    plannerValue: 'Vietnam',
  },
  {
    id: 'vn-halong',
    title: 'Hạ Long Bay Limestone Cruise',
    region: 'vietnam',
    regionLabel: 'Vietnam',
    photoKey: 'halong',
    plannerValue: 'Vietnam',
  },
  {
    id: 'vn-hoian',
    title: 'Hội An Ancient Town & Lantern River',
    region: 'vietnam',
    regionLabel: 'Vietnam',
    photoKey: 'hoian',
    plannerValue: 'Vietnam',
  },
  {
    id: 'vn-hanoi',
    title: 'Hanoi Old Quarter & Train Street',
    region: 'vietnam',
    regionLabel: 'Vietnam',
    photoKey: 'trainstreet',
    plannerValue: 'Vietnam',
  },
];

export const CLIENT_REVIEWS: ClientReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Rohan & Meera Patel',
    origin: 'Ahmedabad',
    trip: 'Pattaya (LK Miracle Suite) & Bangkok',
    quote:
      'Vandan Holidays arranged our LK Miracle Suite stay in Pattaya along with Coral Island, Sanctuary of Truth and Chao Phraya Dinner Cruise. Having their own transport and Thailand support made everything effortless.',
  },
  {
    id: 'rev-2',
    name: 'Karan Shah',
    origin: 'Surat',
    trip: 'Hội An, Đà Nẵng & Hạ Long Bay',
    quote:
      'Our customised Vietnam tour covered Golden Bridge, Hạ Long Bay and evening lantern boats in Hội An without rushing. Flight tickets and sightseeing rates were handled cleanly from start to finish.',
  },
  {
    id: 'rev-3',
    name: 'Neha & Vivek Desai',
    origin: 'Ahmedabad',
    trip: 'Kashmir Valley & Kutch',
    quote:
      'We booked both our White Rann winter trip and a summer Kashmir Valley family holiday with Vandan. Clear guidance, contracted hotel rates and quick WhatsApp replies.',
  },
];

export const ABOUT_CONTENT = {
  heading: 'Meet Vandan Holidays',
  body: 'We’re a travel team based in Ahmedabad, India. Thailand and Vietnam are our specialities. From flight tickets and contracted hotel rates to our own local transportation and customised tours, we handle every detail personally.',
  mainImageAlt: 'Sunlit Southeast Asian market street framed by textured awnings',
  detailImageAlt: 'Close-up of warm glowing hand-crafted silk lanterns',
  servicesHeading: 'Why plan with Vandan Holidays',
  services: [
    {
      id: 'hotels',
      title: 'Contracted rates at all hotels',
      description:
        'Direct contracted hotel tariffs across Thailand, Vietnam, Dubai, Singapore, Malaysia & India — including special year-round rates at LK Miracle Suite, Pattaya.',
    },
    {
      id: 'transport',
      title: 'Own transportation',
      description:
        'Dedicated local vehicles and reliable airport, hotel and sightseeing transfers without third-party handover delays.',
    },
    {
      id: 'sightseeings',
      title: 'Best sightseeing rates',
      description:
        'Competitive direct rates across Pattaya, Bangkok, Phuket, Krabi and Vietnam shows, cruises and island tours.',
    },
    {
      id: 'flights-custom',
      title: 'Flight tickets & customised tours',
      description:
        'Complete domestic & international flight booking paired with 100% customised tours tailored to your dates and group.',
    },
  ] as AgencyService[],
  featuredHotel: {
    badge: 'Featured Pattaya Partner · Always Special Rates',
    name: 'LK Miracle Suite, Pattaya',
    summary:
      'Looking for spacious suite comfort in Pattaya? Vandan Holidays holds year-round special contracted rates at LK Miracle Suite — pair it seamlessly with our own Pattaya transfers, Alcazar Show, Coral Island and Sanctuary of Truth sightseeings.',
    ctaLabel: 'Enquire LK Miracle Suite rates',
    imageAlt: 'Pattaya coastline and tropical bay near LK Miracle Suite',
  },
  stepsHeading: 'Plan your trip in 3 steps',
  steps: [
    {
      number: '01',
      title: 'Choose a place',
      detail: 'Pick Thailand, Vietnam, Gujarat or another destination across India.',
    },
    {
      number: '02',
      title: 'Share your dates',
      detail: 'Select a travel month and preferred date, or keep dates flexible.',
    },
    {
      number: '03',
      title: 'Talk through your trip',
      detail: 'Send your prepared enquiry on WhatsApp, email or call our Ahmedabad team.',
    },
  ] as PlanningStep[],
};

export const GALLERY_CONTENT = {
  heading: 'A closer look at Gujarat',
  caption: 'White Rann of Kutch, Gujarat',
  actionLabel: 'Plan Gujarat',
  centralAlt:
    'Wide panoramic view across the white salt flats of the Rann of Kutch, Gujarat under a clear level horizon',
  leftPrintAlt: 'Handwoven and embroidered traditional textiles of Kutch, Gujarat',
  rightPrintAlt: 'Coastal shoreline and temple skyline at Dwarka, Gujarat',
};

export const FAQS: FaqItem[] = [
  {
    id: 'specialities',
    question: 'Which destinations and services do you offer?',
    answer:
      'Thailand and Vietnam are our specialities, alongside Dubai, Singapore, Malaysia, Gujarat and across India. We provide customised tours, flight tickets, contracted hotel rates (including always-special rates at LK Miracle Suite, Pattaya), own transportation and best sightseeing rates.',
  },
  {
    id: 'gujarat-india',
    question: 'Can you help us plan a Gujarat or domestic India holiday?',
    answer:
      'Yes. Tell us where you’d like to start, how many days you have and what you’d like to see — from Gujarat and Rajasthan to Himachal, Kashmir, Kerala and Goa.',
  },
  {
    id: 'flexible-dates',
    question: 'What if our travel dates are flexible?',
    answer:
      'Choose Flexible in the trip planner, or pick a specific month and optional preferred date if you already have one in mind.',
  },
  {
    id: 'enquiry-vs-booking',
    question: 'Does preparing an enquiry confirm a booking?',
    answer:
      'No. It creates a trip summary for you to send on WhatsApp, email (sales@vandanholidays.com) or discuss by phone. Speak to sales to check your itinerary, price and availability before booking.',
  },
  {
    id: 'which-number',
    question: 'Which number should I call?',
    answer:
      'Use either Indian sales number for enquiries and reservations. The Thailand line is reserved for urgent help during a trip in Thailand.',
  },
];
