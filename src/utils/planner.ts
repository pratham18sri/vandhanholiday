import type { DestinationValue, TourTypeLabel } from '../data/content';

export interface PlannerState {
  destination: DestinationValue;
  travelMonth: string;
  travelDate: string;
  travellers: number;
  travellerName?: string;
  tourType: TourTypeLabel;
  selectedAttractions: string[];
  hotelStay?: string;
  focusPlace?: string;
}

const IST_MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Returns today's YYYY-MM-DD string in Indian Standard Time (Asia/Kolkata).
 */
export function getTodayIndianIsoDate(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const y = parts.find((p) => p.type === 'year')?.value ?? String(now.getFullYear());
  const m = parts.find((p) => p.type === 'month')?.value ?? '01';
  const d = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${y}-${m}-${d}`;
}

/**
 * Returns the current month plus the next 17 months (18 options total)
 * computed in Indian Standard Time (Asia/Kolkata).
 */
export function getIndianTimeMonths(now: Date = new Date()): string[] {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'numeric',
  }).formatToParts(now);

  const yearPart = Number(parts.find((p) => p.type === 'year')?.value ?? now.getFullYear());
  const monthPart = Number(parts.find((p) => p.type === 'month')?.value ?? now.getMonth() + 1);

  const startYear = Number.isFinite(yearPart) ? yearPart : now.getFullYear();
  const startMonthIndex = Number.isFinite(monthPart) ? monthPart - 1 : now.getMonth();

  const months: string[] = [];
  for (let offset = 0; offset < 18; offset++) {
    const totalMonths = startMonthIndex + offset;
    const year = startYear + Math.floor(totalMonths / 12);
    const monthIndex = ((totalMonths % 12) + 12) % 12;
    months.push(`${IST_MONTH_NAMES[monthIndex]} ${year}`);
  }
  return months;
}

/**
 * Converts a YYYY-MM-DD date string into "Month YYYY" (e.g. "January 2027").
 */
export function monthLabelFromIsoDate(isoDate: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  if (monthIdx < 0 || monthIdx > 11) return null;
  return `${IST_MONTH_NAMES[monthIdx]} ${year}`;
}

/**
 * Formats a YYYY-MM-DD date string as "15 January 2027".
 */
export function formatIndianDateDisplay(isoDate: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIdx < 0 || monthIdx > 11 || day < 1 || day > 31) return null;
  return `${day} ${IST_MONTH_NAMES[monthIdx]} ${year}`;
}

/**
 * Formats a natural, readable trip enquiry summary from the shared planner state.
 * Deterministic and idempotent so changing preferences never duplicates clauses.
 */
export function buildEnquirySummary(state: PlannerState): string {
  const count = Math.max(1, Math.floor(Number(state.travellers) || 1));
  const travellerPhrase = count === 1 ? '1 traveller' : `${count} travellers`;

  let destinationPhrase: string;
  if (state.destination === 'Help me choose') {
    destinationPhrase = 'a holiday (I would appreciate your help choosing a destination)';
  } else if (state.destination === 'Elsewhere in India') {
    destinationPhrase = 'a holiday in India';
  } else if (state.focusPlace) {
    destinationPhrase = `a holiday in ${state.destination} (${state.focusPlace})`;
  } else {
    destinationPhrase = `a holiday in ${state.destination}`;
  }

  const formattedDate = state.travelDate ? formatIndianDateDisplay(state.travelDate) : null;
  let timingPhrase: string;
  if (formattedDate) {
    timingPhrase = `starting ${formattedDate}`;
  } else if (state.travelMonth === 'Flexible') {
    timingPhrase = 'with flexible travel dates';
  } else {
    timingPhrase = `in ${state.travelMonth}`;
  }

  const cleanName = state.travellerName?.trim();
  const intro = cleanName
    ? `Hello Vandan Holidays, I’m ${cleanName} and I’d like`
    : 'Hello Vandan Holidays, I’d like';

  const parts: string[] = [
    `${intro} to plan ${destinationPhrase} (${state.tourType}) for ${travellerPhrase} ${timingPhrase}.`,
  ];

  const uniqueAttractions = Array.from(new Set(state.selectedAttractions));
  if (uniqueAttractions.length > 0) {
    parts.push(`Sightseeing interests: ${uniqueAttractions.join('; ')}.`);
  }

  if (state.hotelStay) {
    parts.push(`Stay interest: ${state.hotelStay}.`);
  }

  parts.push('Could you share an itinerary and quotation?');
  return parts.join(' ');
}

/**
 * Builds a prefilled WhatsApp draft URL for user-reviewed sending.
 */
export function buildWhatsAppUrl(numberDigits: string, message: string): string {
  return `https://wa.me/${numberDigits}?text=${encodeURIComponent(message)}`;
}
