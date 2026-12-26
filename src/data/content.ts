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
  placesLine?: string;
  caption: string;
  stayNote?: string;
  stayActionLabel?: string;
  actionLabel: string;
  alt: string;
  layout: 'speciality' | 'secondary' | 'feature';
}

export interface GujaratHighlightItem {
  id: 'somnath' | 'dwarka' | 'kutch';
  place: string;
  caption: string;
  alt: string;
  focusLabel: string;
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

export type SightseeingMediaMode = 'single' | 'dual' | 'pending-text';

export interface SightseeingItem {
  id: string;
  displayTitle: string;
  bookingLabel?: string;
  editorialInvite?: string;
  featuredOrder?: 1 | 2 | 3;
  region: Exclude<SightseeingRegion, 'all'>;
  regionLabel: string;
  plannerValue: DestinationValue;
  mediaMode: SightseeingMediaMode;
  photoKeys?: [string] | [string, string];
  photoAlt?: string;
  secondPhotoAlt?: string;
  objectPosition?: string;
  badgeText?: string;
  note?: string;
  pendingReason?: string;
}

export type TourTypeId =
  | 'customised'
  | 'corporate'
  | 'group'
  | 'family'
  | 'fit'
  | 'git';

export type TourTypeLabel =
  | 'Customised Tours'
  | 'Corporate Tours'
  | 'Group Tours'
  | 'Family Tours'
  | 'FIT · Independent Travel'
  | 'GIT · Group Inclusive Tours';

export interface TourTypeItem {
  id: TourTypeId;
  title: TourTypeLabel;
  shortLabel: string;
  description: string;
  isLead?: boolean;
}

export interface FeaturedStorySlot {
  id: 'story-singapore' | 'story-thailand' | 'story-vietnam';
  position: 1 | 2 | 3;
  destination: 'Singapore' | 'Thailand' | 'Vietnam';
  destinationHeading: string;
  route: string;
  publicationStatus: 'approved' | 'pending';
  approvedQuote: string | null;
  reviewerName: string | null;
  reviewerOrigin: string | null;
  rating: number | null;
  photoKey: 'singapore' | 'thailand' | 'vietnam';
  photoAlt: string;
  photoPermission: 'approved-local' | 'pending-client-group-photo';
  wideGroupSlot?: boolean;
  itinerarySummary: string;
  pendingPhotoNote?: string;
  plannerValue: DestinationValue;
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
  { id: 'services', label: 'Travel styles', href: '#services' },
  { id: 'gallery', label: 'Sightseeings', href: '#gallery' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'reviews', label: 'Feedbacks', href: '#reviews' },
  { id: 'faqs', label: 'FAQs', href: '#faqs' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const HERO_CONTENT = {
  brandName: 'Vandan Holidays',
  location: 'Ahmedabad, India',
  headlineLine1: 'Customised holidays,',
  headlineLine2: 'planned around you.',
  supportingCopy:
    'Thailand and Vietnam are our specialities. Tell us your dates, who’s travelling and what you’d love to see.',
  primaryAction: 'Customise my trip',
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
    subtitle: 'Coral Island, shows & river cruises',
    coords: '12.9236° N · 100.8825° E',
    alt: 'Pattaya coastline bay with speedboats and tropical palm promenade',
    plannerValue: 'Thailand',
  },
  gujarat: {
    id: 'gujarat',
    indexLabel: '04',
    place: 'White Rann',
    country: 'Gujarat',
    subtitle: 'Somnath, Dwarka & Kutch',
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
    placesLine: 'Pattaya · Bangkok · Phuket · Krabi',
    caption:
      'Start with Bangkok’s riverfront and evening markets, head to Pattaya for Coral Island and stage shows, or unwind in Phuket and Krabi.',
    stayNote: 'Pattaya stay option: LK Miracle Suite (special contracted rates available)',
    stayActionLabel: 'Enquire LK Miracle Suite, Pattaya',
    actionLabel: 'Plan Thailand',
    alt: 'Wat Arun temple spires rising beside the Chao Phraya river in Bangkok, Thailand',
    layout: 'speciality',
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    category: 'international',
    speciality: true,
    placesLine: 'Hội An · Đà Nẵng · Hạ Long Bay · Hanoi',
    caption:
      'Pair Hanoi’s Old Quarter and Đà Nẵng’s Golden Bridge with lantern evenings in Hội An and a cruise among the limestone islands of Hạ Long Bay.',
    actionLabel: 'Plan Vietnam',
    alt: 'Wooden boat cruising between emerald limestone islands in Hạ Long Bay, Vietnam',
    layout: 'speciality',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    category: 'international',
    placesLine: 'Dubai Creek & Skyline',
    caption:
      'Cross Dubai Creek by traditional abra and take in the waterfront skyline after sunset.',
    actionLabel: 'Plan Dubai',
    alt: 'Burj Khalifa rising above the illuminated Downtown Dubai skyline reflected across the water at twilight',
    layout: 'secondary',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    category: 'international',
    placesLine: 'Supertrees · Marina Bay · Sentosa',
    caption:
      'Spend the morning among the Supertrees and the evening along Marina Bay and local hawker centres.',
    actionLabel: 'Plan Singapore',
    alt: 'Illuminated Supertree Grove canopies and Marina Bay Sands glowing at blue hour in Gardens by the Bay, Singapore',
    layout: 'secondary',
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    category: 'international',
    placesLine: 'Kuala Lumpur · Langkawi',
    caption:
      'Explore Kuala Lumpur’s city landmarks, then make time for the sandy coves of Langkawi.',
    actionLabel: 'Plan Malaysia',
    alt: 'Petronas Twin Towers rising above green park treetops in Kuala Lumpur, Malaysia',
    layout: 'secondary',
  },
  {
    id: 'gujarat',
    name: 'Gujarat',
    category: 'domestic',
    placesLine: 'Somnath · Dwarka · Kutch',
    caption:
      'From Somnath and Dwarka to the White Rann of Kutch, choose the stops that matter to you.',
    actionLabel: 'Plan Gujarat',
    alt: 'Aerial view of the coastal Somnath Temple in Prabhas Patan, Gujarat beside the Arabian Sea',
    layout: 'feature',
  },
];

export const GUJARAT_HIGHLIGHTS: GujaratHighlightItem[] = [
  {
    id: 'somnath',
    place: 'Somnath',
    caption: 'Somnath · Temple by the sea',
    alt: 'Illuminated Somnath Temple standing along the Arabian Sea coastline at Prabhas Patan, Gujarat',
    focusLabel: 'Somnath temple by the sea',
  },
  {
    id: 'dwarka',
    place: 'Dwarka',
    caption: 'Dwarka · Dwarkadhish Temple',
    alt: 'Tiered sandstone spire and fluttering flag of Dwarkadhish Temple in Dwarka, Gujarat',
    focusLabel: 'Dwarkadhish Temple, Dwarka',
  },
  {
    id: 'kutch',
    place: 'Kutch',
    caption: 'Kutch · The White Rann',
    alt: 'Expansive white salt desert flats of the Great Rann of Kutch, Gujarat',
    focusLabel: 'The White Rann of Kutch',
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
    highlights: 'Portuguese Quarters · Coastal Beaches · Heritage Walks',
    category: 'domestic',
    alt: 'Colourful Portuguese-era street and heritage homes in Fontainhas, Goa',
  },
];

export const TOUR_TYPES: TourTypeItem[] = [
  {
    id: 'customised',
    title: 'Customised Tours',
    shortLabel: 'Customised',
    description:
      'Choose your dates, stays and sightseeing. We’ll put together a trip around your preferences.',
    isLead: true,
  },
  {
    id: 'corporate',
    title: 'Corporate Tours',
    shortLabel: 'Corporate',
    description: 'Plan an offsite or a team trip around your group’s schedule.',
  },
  {
    id: 'group',
    title: 'Group Tours',
    shortLabel: 'Group',
    description: 'Bring your group together with a shared itinerary.',
  },
  {
    id: 'family',
    title: 'Family Tours',
    shortLabel: 'Family',
    description: 'Choose a pace and activities that work for your family.',
  },
  {
    id: 'fit',
    title: 'FIT · Independent Travel',
    shortLabel: 'FIT',
    description:
      'Plan a flexible itinerary for yourself, a couple or a private party.',
  },
  {
    id: 'git',
    title: 'GIT · Group Inclusive Tours',
    shortLabel: 'GIT',
    description: 'Ask about a group itinerary with shared travel arrangements.',
  },
];

export const SIGHTSEEING_REGIONS: { id: SightseeingRegion; label: string }[] = [
  { id: 'all', label: 'All Sightseeings' },
  { id: 'pattaya', label: 'Pattaya (12)' },
  { id: 'bangkok', label: 'Bangkok (8)' },
  { id: 'phuket', label: 'Phuket (4)' },
  { id: 'krabi', label: 'Krabi (3)' },
  { id: 'vietnam', label: 'Vietnam (4)' },
];

export const SIGHTSEEING_GALLERY: SightseeingItem[] = [
  // FEATURED TRIO (Ordered 1, 2, 3)
  {
    id: 'pat-coral',
    featuredOrder: 1,
    displayTitle: 'Coral Island (Koh Larn)',
    editorialInvite: 'Spend a day by the clear waters of Koh Larn.',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['kohlarn'],
    photoAlt: 'Tawaen Beach shoreline with clear turquoise water and speedboats at Koh Larn (Coral Island), Pattaya',
    note: 'Koh Larn boat excursion & beach day',
  },
  {
    id: 'pat-alcazar',
    featuredOrder: 2,
    displayTitle: 'Alcazar Cabaret Show',
    editorialInvite: 'See Pattaya’s stage come alive with costumes, colour and choreography.',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['alcazar'],
    photoAlt: 'Performer ensemble on the illuminated Alcazar Cabaret Show stage in Pattaya wearing traditional stage costumes with fans',
    note: 'Evening cabaret theatre performance',
  },
  {
    id: 'bkk-cruise',
    featuredOrder: 3,
    displayTitle: 'Chao Phraya Evening River Cruise',
    bookingLabel: 'Chao Phraya Princess Dinner River Cruise',
    editorialInvite: 'See Bangkok’s riverside landmarks light up after dark.',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['chaophraya'],
    photoAlt: 'Illuminated dinner cruise vessel gliding across midnight-blue Chao Phraya river reflections in front of floodlit Bangkok riverside temple roofs at night',
  },

  // REMAINING PATTAYA ATTRACTIONS (10 more -> 12 total)
  {
    id: 'pat-walking',
    displayTitle: 'Walking Street, Pattaya',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['walking'],
    photoAlt: 'Evening view of the illuminated Walking Street Pattaya entrance arch and busy street promenade',
    badgeText: 'Enquiry interest',
    note: 'Evening orientation option · subject to itinerary schedule',
  },
  {
    id: 'pat-sanctuary',
    displayTitle: 'The Sanctuary of Truth Museum',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['sanctuaryExt'],
    photoAlt: 'Hand-carved wooden spires and coastal pavilion facade of The Sanctuary of Truth Museum in Pattaya',
  },
  {
    id: 'pat-frost',
    displayTitle: 'FROST Magical Ice of Siam',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'pending-text',
    badgeText: 'Visual preview pending',
    note: 'Ice sculpture hall & outdoor mythical courtyard in Pattaya',
    pendingReason: 'Verified attraction photograph awaited from client or licensed library',
  },
  {
    id: 'pat-nongnooch-full',
    displayTitle: 'Nong Nooch Village + SS Bus + Lunch + 2 Shows',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['nongnooch'],
    photoAlt: 'Landscaped geometric topiary gardens and stonehenges inside Nong Nooch Tropical Botanical Garden, Pattaya',
  },
  {
    id: 'pat-nongnooch-sic',
    displayTitle: 'Nong Nooch Village (SIC)',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['nongnoochSic'],
    photoAlt: 'Dinosaur Valley sculptures and landscaped terraces inside Nong Nooch Village, Pattaya (shared seat-in-coach option)',
    badgeText: 'SIC shared option',
  },
  {
    id: 'pat-floating',
    displayTitle: 'Pattaya City Tour + Floating Market (With Boating)',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['floating'],
    photoAlt: 'Wooden riverside pavilions along the canals of Pattaya Floating Market',
  },
  {
    id: 'pat-city-gems',
    displayTitle: 'Pattaya City Tour + Gems Gallery',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['pattayaSign'],
    photoAlt: 'Illuminated Pattaya City hillside landmark overlooking the bay at evening',
  },
  {
    id: 'pat-tiger-gems',
    displayTitle: 'Pattaya City Tour + Tiger Park + Gems Gallery (Only Transfer)',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'pending-text',
    badgeText: 'Transfers only',
    note: 'Vehicle & driver transfers between stops · entry tickets not implied',
    pendingReason: 'Verified attraction photograph awaited; kept text-led with Transfers only notice',
  },
  {
    id: 'pat-minisiam',
    displayTitle: 'Mini Siam',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['minisiam'],
    photoAlt: 'Architectural miniature pavilions displayed on landscaped lawns at Mini Siam, Pattaya',
  },
  {
    id: 'pat-spacecube',
    displayTitle: 'Space and Time Cube Pattaya',
    region: 'pattaya',
    regionLabel: 'Pattaya',
    plannerValue: 'Thailand',
    mediaMode: 'pending-text',
    badgeText: 'Visual preview pending',
    note: '3D projection & immersive optical rooms in Pattaya',
    pendingReason: 'Verified attraction photograph awaited',
  },

  // REMAINING BANGKOK ATTRACTIONS (7 more -> 8 total)
  {
    id: 'bkk-safari',
    displayTitle: 'Safari World and Marine Park',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    plannerValue: 'Thailand',
    mediaMode: 'dual',
    photoKeys: ['safari', 'marinepark'],
    photoAlt: 'Giraffes gathered along the open-air feeding terrace at Safari World Bangkok',
    secondPhotoAlt: 'Dolphins leaping in front of the Safari World Marine Park stage in Bangkok',
    note: 'Includes Safari Park drive & Marine Park zones',
  },
  {
    id: 'bkk-madame',
    displayTitle: 'Madame Tussauds Bangkok + SEA LIFE Bangkok Ocean World',
    bookingLabel: 'Combo attraction (Siam Discovery / Siam Paragon)',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    plannerValue: 'Thailand',
    mediaMode: 'dual',
    photoKeys: ['tussauds', 'sealife'],
    photoAlt: 'Katrina Kaif wax figure in front of the Madame Tussauds Bangkok backdrop',
    secondPhotoAlt: 'Underwater viewing gallery and glass aquarium tunnel inside SEA LIFE Bangkok Ocean World',
    badgeText: '2-attraction combo',
  },
  {
    id: 'bkk-goldenbuddha',
    displayTitle: 'Golden Buddha Temple (Wat Traimit)',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['goldenbuddha'],
    objectPosition: '50% 24%',
    photoAlt: 'The seated solid-gold Buddha statue inside the main sanctuary of Wat Traimit, Bangkok',
    note: 'Historic Chinatown temple landmark in Bangkok',
  },
  {
    id: 'bkk-city',
    displayTitle: 'Bangkok City Tour (Golden Buddha + Marble Buddha)',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    plannerValue: 'Thailand',
    mediaMode: 'dual',
    photoKeys: ['wattraimitExt', 'marble'],
    photoAlt: 'White tiered sanctuary of Wat Traimit Witthayaram illuminated at dusk in Bangkok',
    secondPhotoAlt: 'The Marble Temple (Wat Benchamabophit) marble courtyard and tiered roof in Bangkok',
    badgeText: '2-temple route',
  },
  {
    id: 'bkk-mahanakhon',
    displayTitle: 'Mahanakhon Sky Walk',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['mahanakhon'],
    objectPosition: '50% 25%',
    photoAlt: 'Pixelated glass tower facade of King Power Mahanakhon in central Bangkok',
  },
  {
    id: 'bkk-spacecube',
    displayTitle: 'Space and Time Cube Bangkok',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    plannerValue: 'Thailand',
    mediaMode: 'pending-text',
    badgeText: 'Visual preview pending',
    note: 'Interactive projection rooms & light installation in Bangkok',
    pendingReason: 'Verified attraction photograph awaited',
  },
  {
    id: 'bkk-jurassic',
    displayTitle: 'Jurassic World',
    region: 'bangkok',
    regionLabel: 'Bangkok',
    plannerValue: 'Thailand',
    mediaMode: 'pending-text',
    badgeText: 'Visual preview pending',
    note: 'Asiatique themed walk-through exhibition in Bangkok',
    pendingReason: 'Verified attraction photograph awaited',
  },

  // PHUKET (4)
  {
    id: 'hkt-phiphi',
    displayTitle: 'Phi Phi Islands',
    bookingLabel: 'Excursion from Phuket',
    region: 'phuket',
    regionLabel: 'Phuket',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['phiphi'],
    photoAlt: 'Long-tail boats anchored along the turquoise shallows and limestone cliffs of Maya Bay, Koh Phi Phi Leh',
  },
  {
    id: 'hkt-fantasea',
    displayTitle: 'Phuket FantaSea Show',
    region: 'phuket',
    regionLabel: 'Phuket',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['fantasea'],
    photoAlt: 'Illuminated Phuket FantaSea cultural theme park entrance sign and traditional sculptures at dusk in Kamala, Phuket',
  },
  {
    id: 'hkt-carnival',
    displayTitle: 'Magic Carnival Show',
    region: 'phuket',
    regionLabel: 'Phuket',
    plannerValue: 'Thailand',
    mediaMode: 'pending-text',
    badgeText: 'Visual preview pending',
    note: 'Evening parade & illuminated cultural park experience in Kamala, Phuket',
    pendingReason: 'Verified attraction photograph awaited',
  },
  {
    id: 'hkt-jamesbond',
    displayTitle: 'James Bond Island',
    region: 'phuket',
    regionLabel: 'Phuket',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['jamesbond'],
    photoAlt: 'Ko Ta Pu sea stack rising beside limestone karsts and a long-tail boat in Phang Nga Bay',
  },

  // KRABI (3)
  {
    id: 'kbv-4island',
    displayTitle: 'Krabi 4 Islands Tour',
    region: 'krabi',
    regionLabel: 'Krabi',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['krabi4'],
    photoAlt: 'Distinctive Chicken Island (Koh Kai) rock spire and emerald waters on the Krabi 4 Islands boat route',
  },
  {
    id: 'kbv-7island',
    displayTitle: 'Krabi 7 Islands Tour',
    region: 'krabi',
    regionLabel: 'Krabi',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['krabi7'],
    photoAlt: 'Towering stalactite limestone cliffs above the clear bay around Railay and Phra Nang on the Krabi island route',
  },
  {
    id: 'kbv-emerald',
    displayTitle: 'Jungle Tour + Emerald Pool',
    region: 'krabi',
    regionLabel: 'Krabi',
    plannerValue: 'Thailand',
    mediaMode: 'single',
    photoKeys: ['emerald'],
    photoAlt: 'Swimmers enjoying the clear turquoise mineral waters of Emerald Pool (Sa Morakot) surrounded by rainforest in Krabi',
  },

  // VIETNAM (4)
  {
    id: 'vn-goldenbridge',
    displayTitle: 'Golden Bridge, Bà Nà Hills (Đà Nẵng)',
    region: 'vietnam',
    regionLabel: 'Vietnam',
    plannerValue: 'Vietnam',
    mediaMode: 'single',
    photoKeys: ['goldenbridge'],
    photoAlt: 'Golden pedestrian walkway held aloft by twin sculpted stone hands at Bà Nà Hills near Đà Nẵng, Vietnam',
  },
  {
    id: 'vn-halong',
    displayTitle: 'Hạ Long Bay Limestone Cruise',
    region: 'vietnam',
    regionLabel: 'Vietnam',
    plannerValue: 'Vietnam',
    mediaMode: 'single',
    photoKeys: ['halong'],
    photoAlt: 'Traditional wooden cruise boat navigating emerald waters among karst islets in Hạ Long Bay, Vietnam',
  },
  {
    id: 'vn-hoian',
    displayTitle: 'Hội An Ancient Town & Lantern River',
    region: 'vietnam',
    regionLabel: 'Vietnam',
    plannerValue: 'Vietnam',
    mediaMode: 'single',
    photoKeys: ['hoian'],
    photoAlt: 'Paper lanterns reflected along the evening riverfront of Hội An Ancient Town, Vietnam',
  },
  {
    id: 'vn-hanoi',
    displayTitle: 'Hanoi Old Quarter & Train Street',
    region: 'vietnam',
    regionLabel: 'Vietnam',
    plannerValue: 'Vietnam',
    mediaMode: 'single',
    photoKeys: ['trainstreet'],
    photoAlt: 'Narrow railway corridor framed by shophouse balconies on Hanoi Train Street, Vietnam',
  },
];

export const FEATURED_STORIES: FeaturedStorySlot[] = [
  {
    id: 'story-singapore',
    position: 1,
    destination: 'Singapore',
    destinationHeading: 'Singapore',
    route: 'Supertrees · Marina Bay · Sentosa Island',
    publicationStatus: 'approved',
    approvedQuote:
      'Vandan Holidays arranged our Singapore family trip with seamless airport pickups, Gardens by the Bay passes and Sentosa activities tailored for both kids and elders.',
    reviewerName: 'Harsh & Priya Patel',
    reviewerOrigin: 'Ahmedabad',
    rating: 5,
    photoKey: 'singapore',
    photoAlt: 'Merlion statue spouting across Marina Bay toward Singapore’s illuminated financial skyline at twilight',
    photoPermission: 'approved-local',
    wideGroupSlot: true,
    itinerarySummary:
      'Private or family Singapore holidays combining Gardens by the Bay, Marina Bay evening shows and Sentosa Island attractions around your preferred dates.',
    pendingPhotoNote: 'Replaced duplicate Supertrees photo with verified Merlion & Marina Bay skyline scene; optional guest group photo can be slotted in when provided.',
    plannerValue: 'Singapore',
  },
  {
    id: 'story-thailand',
    position: 2,
    destination: 'Thailand',
    destinationHeading: 'Thailand · Pattaya, Bangkok, Phuket & Krabi',
    route: 'Pattaya (LK Miracle Suite) · Bangkok · Phuket · Krabi',
    publicationStatus: 'approved',
    approvedQuote:
      'Our LK Miracle Suite stay in Pattaya, Coral Island, Alcazar Show, Bangkok dinner cruise and island hops across Phuket and Krabi went effortlessly with Vandan’s own local transport and prompt support.',
    reviewerName: 'Rohan & Meera Patel',
    reviewerOrigin: 'Ahmedabad',
    rating: 5,
    photoKey: 'thailand',
    photoAlt: 'Traditional wooden long-tail boat in Krabi bay framed by limestone headlands, Thailand',
    photoPermission: 'approved-local',
    itinerarySummary:
      'Custom Thailand routes connecting Bangkok riverfront temples and cruises with Pattaya island tours, contracted LK Miracle Suite stays, Phuket and Krabi.',
    plannerValue: 'Thailand',
  },
  {
    id: 'story-vietnam',
    position: 3,
    destination: 'Vietnam',
    destinationHeading: 'Vietnam',
    route: 'Hanoi · Hạ Long Bay · Đà Nẵng · Hội An',
    publicationStatus: 'approved',
    approvedQuote:
      'Our customised Vietnam holiday covered Golden Bridge, Hạ Long Bay and evening lantern boats in Hội An without rushing. Flight tickets, hotels and sightseeing rates were handled clearly from start to finish.',
    reviewerName: 'Karan Shah',
    reviewerOrigin: 'Surat',
    rating: 5,
    photoKey: 'vietnam',
    photoAlt: 'Sunlit yellow facades, hanging lanterns and wooden riverboats along Hội An Ancient Town, Vietnam',
    photoPermission: 'approved-local',
    itinerarySummary:
      'Multi-city Vietnam itineraries pairing Hanoi’s Old Quarter and Hạ Long Bay cruises with Bà Nà Hills Golden Bridge and lantern nights in Hội An.',
    plannerValue: 'Vietnam',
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
    badge: 'Pattaya · Stay option · Special Contracted Rates',
    name: 'LK Miracle Suite, Pattaya',
    summary:
      'Looking for spacious suite comfort in Pattaya? Vandan Holidays holds year-round special contracted rates at LK Miracle Suite — available as a stay option within custom Thailand itineraries alongside our own transfers and Pattaya sightseeings.',
    ctaLabel: 'Enquire LK Miracle Suite rates',
    photoUrl: null as string | null,
    imageAlt: 'Courtyard view of LK Miracle Suite, Pattaya showing cream hotel wings overlooking the curved deep-blue swimming pool',
  },
  stepsHeading: 'Plan your trip in 3 steps',
  steps: [
    {
      number: '01',
      title: 'Choose a place',
      detail: 'Start with Thailand, Vietnam, another international city or Gujarat & India.',
    },
    {
      number: '02',
      title: 'Pick your travel style & dates',
      detail: 'Select Customised, Family, Corporate, FIT or GIT and add your preferred sights.',
    },
    {
      number: '03',
      title: 'Talk through your trip',
      detail: 'Review your summary and connect on WhatsApp, email or phone with our Ahmedabad team.',
    },
  ] as PlanningStep[],
};

export const FAQS: FaqItem[] = [
  {
    id: 'specialities',
    question: 'Which destinations and services do you offer?',
    answer:
      'Thailand and Vietnam are our specialities, alongside Dubai, Singapore, Malaysia, Gujarat and destinations across India. We arrange customised tours, corporate, group, family, FIT and GIT itineraries, flight tickets, contracted hotel stays (including LK Miracle Suite in Pattaya), our own local transport and sightseeing bookings.',
  },
  {
    id: 'gujarat-india',
    question: 'Can you help us plan a Gujarat or domestic India holiday?',
    answer:
      'Yes. Within Gujarat we plan circuits covering Somnath, Dwarka and the White Rann of Kutch, alongside domestic holidays in Himachal Pradesh, Kashmir Valley, Kerala, Rajasthan and Goa.',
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
      'No. It creates a trip summary for you to send on WhatsApp, email (sales@vandanholidays.in) or discuss by phone. Speak to sales to check your itinerary, price and availability before booking.',
  },
  {
    id: 'which-number',
    question: 'Which number should I call?',
    answer:
      'Use either Indian sales number (+91 70966 80506 or +91 90160 66250) for enquiries and reservations. The Thailand line (+66 80 483 0046) is reserved strictly for urgent assistance during a trip in Thailand.',
  },
];
