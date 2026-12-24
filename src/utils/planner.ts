import type { DestinationValue } from '../data/content';

export interface PlannerState {
  destination: DestinationValue;
  travelMonth: string;
  travellers: number;
  travellerName?: string;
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
 * Formats a natural, readable trip enquiry summary from the shared planner state.
 */
export function buildEnquirySummary(state: PlannerState): string {
  const count = Math.max(1, Math.floor(Number(state.travellers) || 1));
  const travellerPhrase = count === 1 ? '1 traveller' : `${count} travellers`;

  let destinationPhrase: string;
  if (state.destination === 'Help me choose') {
    destinationPhrase = 'a holiday (I would appreciate your help choosing a destination)';
  } else if (state.destination === 'Elsewhere in India') {
    destinationPhrase = 'a holiday in India';
  } else {
    destinationPhrase = `a holiday in ${state.destination}`;
  }

  const timingPhrase =
    state.travelMonth === 'Flexible'
      ? 'with flexible travel dates'
      : `in ${state.travelMonth}`;

  const cleanName = state.travellerName?.trim();
  const intro = cleanName ? `Hello Vandan Holidays, I’m ${cleanName} and I’d like` : 'Hello Vandan Holidays, I’d like';

  return `${intro} to plan ${destinationPhrase} for ${travellerPhrase} ${timingPhrase}. Could you share an itinerary and quotation?`;
}

/**
 * Builds a prefilled WhatsApp draft URL for user-reviewed sending.
 */
export function buildWhatsAppUrl(numberDigits: string, message: string): string {
  return `https://wa.me/${numberDigits}?text=${encodeURIComponent(message)}`;
}
