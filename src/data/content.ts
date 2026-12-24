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
  | 'Elsewhere in India';

export interface HeroScene {
  id: 'krabi' | 'hoian';
  place: string;
  country: string;
  switchLabel: string;
  alt: string;
  previewAlt: string;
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
  { id: 'faqs', label: 'FAQs', href: '#faqs' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'Vandan Holidays · Ahmedabad, India',
  headlineLine1: 'Island days in Thailand.',
  headlineLine2: 'Lantern nights in Vietnam.',
  supportingCopy:
    'We specialise in Thailand and Vietnam. Tell us when you’d like to go and who’s coming along.',
  primaryAction: 'Plan my trip',
  secondaryAction: 'Explore destinations',
} as const;

export const HERO_SCENES: Record<'krabi' | 'hoian', HeroScene> = {
  krabi: {
    id: 'krabi',
    place: 'Krabi',
    country: 'Thailand',
    switchLabel: 'View Hội An, Vietnam',
    alt: 'Turquoise bay and limestone cliffs in Krabi, Thailand with a traditional wooden long-tail boat in bright morning light',
    previewAlt: 'Krabi coastline with limestone headlands and turquoise water',
  },
  hoian: {
    id: 'hoian',
    place: 'Hội An',
    country: 'Vietnam',
    switchLabel: 'View Krabi, Thailand',
    alt: 'Hội An river at blue hour with warm lantern reflections and historic riverside shopfronts',
    previewAlt: 'Hội An river glowing with evening lanterns',
  },
};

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
    options: ['Gujarat', 'Elsewhere in India'],
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'thailand',
    name: 'Thailand',
    category: 'international',
    speciality: true,
    caption:
      'Start with Bangkok’s night markets, then slow down on the beaches of Krabi or Phuket.',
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
      'Pair coffee in Hanoi’s Old Quarter with a day among the limestone islands of Hạ Long Bay.',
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

export const ABOUT_CONTENT = {
  heading: 'Meet Vandan Holidays',
  body: 'We’re a travel team based in Ahmedabad, India. Thailand and Vietnam are our specialities. We also plan holidays in Dubai, Singapore, Malaysia and across India, including Gujarat.',
  mainImageAlt: 'Sunlit Southeast Asian market street framed by textured awnings',
  detailImageAlt: 'Close-up of warm glowing hand-crafted silk lanterns',
  servicesHeading: 'How we plan with you',
  services: [
    {
      id: 'specialities',
      title: 'Thailand & Vietnam specialists',
      description:
        'Custom beach, island, river and city itineraries crafted directly from Ahmedabad.',
    },
    {
      id: 'regional-domestic',
      title: 'Regional & Indian holidays',
      description:
        'Tailored trips to Dubai, Singapore and Malaysia, plus Gujarat and destinations across India.',
    },
    {
      id: 'flexible-planning',
      title: 'Flexible dates & group sizing',
      description:
        'Plan around a specific month up to 18 months ahead or keep your dates flexible.',
    },
    {
      id: 'direct-support',
      title: 'Direct sales & Thailand line',
      description:
        'Speak directly with our Indian sales lines, backed by a dedicated Thailand assistance line during your trip.',
    },
  ] as AgencyService[],
  stepsHeading: 'Plan your trip in 3 steps',
  steps: [
    {
      number: '01',
      title: 'Choose a place',
      detail: 'Pick Thailand, Vietnam, Gujarat or another destination.',
    },
    {
      number: '02',
      title: 'Share your dates',
      detail: 'Select a travel month or keep your dates flexible.',
    },
    {
      number: '03',
      title: 'Talk through your trip',
      detail: 'Speak with our Ahmedabad team using your prepared summary.',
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
    question: 'Which destinations do you specialise in?',
    answer:
      'Thailand and Vietnam are our specialities. We also plan holidays in Dubai, Singapore, Malaysia.',
  },
  {
    id: 'gujarat-india',
    question: 'Can you help us plan a Gujarat holiday?',
    answer:
      'Yes. Tell us where you’d like to start, how many days you have and what you’d like to see. You can also ask about other holidays in India.',
  },
  {
    id: 'flexible-dates',
    question: 'What if our travel dates are flexible?',
    answer:
      'Choose Flexible in the trip planner. Share a rough month if you have one.',
  },
  {
    id: 'enquiry-vs-booking',
    question: 'Does preparing an enquiry confirm a booking?',
    answer:
      'No. It creates a trip summary for you. Speak to sales to check your itinerary, price and availability before booking.',
  },
  {
    id: 'which-number',
    question: 'Which number should I call?',
    answer:
      'Use either Indian sales number for enquiries and reservations. The Thailand line is reserved for urgent help during a trip in Thailand.',
  },
];
