import { ArrowRight, Briefcase, Check, Compass, Globe, HeartHandshake, Sparkles, Users } from 'lucide-react';
import { TOUR_TYPES, type TourTypeId, type TourTypeLabel } from '../data/content';

interface TravelStylesProps {
  selectedTourType: TourTypeLabel;
  onSelectTourType: (tourType: TourTypeLabel) => void;
  onPlanClick: () => void;
}

const TOUR_ICONS: Record<TourTypeId, typeof Compass> = {
  customised: Sparkles,
  corporate: Briefcase,
  group: Users,
  family: HeartHandshake,
  fit: Compass,
  git: Globe,
};

export function TravelStyles({
  selectedTourType,
  onSelectTourType,
  onPlanClick,
}: TravelStylesProps) {
  const leadType = TOUR_TYPES.find((t) => t.isLead) ?? TOUR_TYPES[0];
  const secondaryTypes = TOUR_TYPES.filter((t) => t.id !== leadType.id);
  const LeadIcon = TOUR_ICONS[leadType.id];
  const isLeadSelected = selectedTourType === leadType.title;

  return (
    <section
      id="services"
      className="travel-styles-section scroll-stage"
      aria-labelledby="travel-styles-heading"
    >
      <div className="container">
        <div className="travel-styles-header">
          <div>
            <p className="escapes-eyebrow">TAILORED SERVICES · FIT, GIT &amp; BESPOKE TOURS</p>
            <h2 id="travel-styles-heading" className="display-heading section-heading">
              How do you like <span className="heading-accent">to travel?</span>
            </h2>
          </div>
          <p className="travel-styles-lead">
            Choose a travel style below — your preference is carried straight into your trip enquiry without changing your chosen destinations or dates.
          </p>
        </div>

        {/* Lead wide Customised Tours card */}
        <button
          type="button"
          onClick={() => onSelectTourType(leadType.title)}
          className={`travel-style-lead interactive-card${isLeadSelected ? ' is-selected' : ''}`}
          aria-pressed={isLeadSelected}
        >
          <div className="travel-style-lead__main">
            <span className="travel-style-icon" aria-hidden="true">
              <LeadIcon size={20} strokeWidth={2} />
            </span>
            <div className="travel-style-lead__copy">
              <span className="travel-style-kicker">Most requested · Custom planning</span>
              <h3 className="display-heading travel-style-lead__title">{leadType.title}</h3>
              <p className="travel-style-lead__desc">{leadType.description}</p>
            </div>
          </div>
          <span className="travel-style-pill">
            {isLeadSelected ? (
              <>
                <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                <span>Selected in enquiry</span>
              </>
            ) : (
              <span>Choose Customised</span>
            )}
          </span>
        </button>

        {/* Compact choices row: Corporate, Group, Family, FIT, GIT */}
        <div className="travel-styles-grid" role="group" aria-label="Select travel style">
          {secondaryTypes.map((service) => {
            const Icon = TOUR_ICONS[service.id];
            const isSelected = selectedTourType === service.title;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectTourType(service.title)}
                className={`travel-style-card interactive-card${isSelected ? ' is-selected' : ''}`}
                aria-pressed={isSelected}
              >
                <div className="travel-style-card__top">
                  <span className="travel-style-icon travel-style-icon--sm" aria-hidden="true">
                    <Icon size={17} strokeWidth={2} />
                  </span>
                  {isSelected && (
                    <span className="travel-style-selected-tag">
                      <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                      <span>Selected</span>
                    </span>
                  )}
                </div>
                <h3 className="travel-style-card__title">{service.title}</h3>
                <p className="travel-style-card__desc">{service.description}</p>
              </button>
            );
          })}
        </div>

        <div className="travel-styles-footer">
          <p className="travel-styles-active-note" aria-live="polite">
            Enquiry preference: <strong>{selectedTourType}</strong>
          </p>
          <button
            type="button"
            onClick={onPlanClick}
            className="dest-action-link interactive-action"
          >
            <span>Open planner with this preference</span>
            <span className="action-arrow" aria-hidden="true">
              <ArrowRight size={16} strokeWidth={2.2} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
