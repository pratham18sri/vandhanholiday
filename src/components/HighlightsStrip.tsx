import type { DestinationValue } from '../data/content';

interface HighlightsStripProps {
  onSelectDestination: (dest: DestinationValue) => void;
}

const HIGHLIGHTS: { label: string; dest: DestinationValue }[] = [
  { label: 'Pattaya · Bangkok', dest: 'Thailand' },
  { label: 'Krabi & Phuket, Thailand', dest: 'Thailand' },
  { label: 'Hội An & Hạ Long Bay, Vietnam', dest: 'Vietnam' },
  { label: 'LK Miracle Suite, Pattaya', dest: 'Thailand' },
  { label: 'Dubai Creek & Skyline', dest: 'Dubai' },
  { label: 'Supertrees, Singapore', dest: 'Singapore' },
  { label: 'Kuala Lumpur & Langkawi', dest: 'Malaysia' },
  { label: 'White Rann & Dwarka, Gujarat', dest: 'Gujarat' },
];

export function HighlightsStrip({ onSelectDestination }: HighlightsStripProps) {
  return (
    <section className="highlights-strip" aria-label="Specialities and destinations">
      <div className="container">
        <p className="highlights-strip__title">
          Ahmedabad’s specialists for Thailand, Vietnam &amp; Gujarat
        </p>
        <div className="highlights-strip__row">
          {HIGHLIGHTS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="highlights-chip"
              onClick={() => onSelectDestination(item.dest)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
