import {
  ArrowRight,
  BadgePercent,
  BedDouble,
  Bus,
  Compass,
  Plane,
  Sparkles,
} from 'lucide-react';
import { ABOUT_CONTENT } from '../data/content';
import aboutMain from '../assets/photos/about-main.webp';
import aboutDetail from '../assets/photos/about-detail.webp';
import hotelLkMiracle from '../assets/photos/hotel-lk-miracle.webp';

interface AboutProps {
  onEnquireHotel: (hotelNote: string) => void;
}

const SERVICE_ICONS = {
  hotels: BadgePercent,
  transport: Bus,
  sightseeings: Compass,
  'flights-custom': Plane,
} as const;

export function About({ onEnquireHotel }: AboutProps) {
  return (
    <section
      id="about"
      className="about-section scroll-stage"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-split">
          <div className="about-media">
            <div className="media-frame about-media__main">
              <img
                src={aboutMain}
                alt={ABOUT_CONTENT.mainImageAlt}
                width={960}
                height={1200}
                loading="lazy"
              />
            </div>
            <div className="media-frame about-media__detail">
              <img
                src={aboutDetail}
                alt={ABOUT_CONTENT.detailImageAlt}
                width={640}
                height={800}
                loading="lazy"
              />
            </div>
          </div>

          <div className="about-copy">
            <h2 id="about-heading" className="display-heading section-heading">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="about-copy__body">{ABOUT_CONTENT.body}</p>

            <div className="agency-services" aria-label={ABOUT_CONTENT.servicesHeading}>
              <h3 className="sr-only">{ABOUT_CONTENT.servicesHeading}</h3>
              <ul className="agency-services__grid">
                {ABOUT_CONTENT.services.map((service) => {
                  const Icon =
                    SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Compass;
                  return (
                    <li key={service.id} className="agency-service-item">
                      <span className="agency-service-item__icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={2} />
                      </span>
                      <div>
                        <p className="agency-service-item__title">{service.title}</p>
                        <p className="agency-service-item__desc">{service.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* LK Miracle Suite, Pattaya — Featured Contracted Hotel Spotlight */}
        <article className="hotel-spotlight interactive-card">
          {ABOUT_CONTENT.featuredHotel.photoUrl || hotelLkMiracle ? (
            <div className="media-frame hotel-spotlight__media">
              <img
                src={ABOUT_CONTENT.featuredHotel.photoUrl ?? hotelLkMiracle}
                alt={ABOUT_CONTENT.featuredHotel.imageAlt}
                width={387}
                height={516}
                loading="lazy"
              />
            </div>
          ) : (
            <div
              className="hotel-spotlight__media hotel-spotlight__media--pending"
              role="img"
              aria-label="LK Miracle Suite courtyard pool preview awaiting high-resolution original property photograph"
            >
              <span className="hotel-spotlight__pending-icon" aria-hidden="true">
                <BedDouble size={24} strokeWidth={1.9} />
              </span>
              <p className="hotel-spotlight__pending-place">Pattaya · Stay Option</p>
              <p className="hotel-spotlight__pending-name">LK Miracle Suite</p>
              <p className="hotel-spotlight__pending-note">
                Curved deep-blue courtyard pool &amp; spacious suites — high-resolution property photo awaiting confirmation.
              </p>
            </div>
          )}
          <div className="hotel-spotlight__content">
            <p className="hotel-spotlight__badge">
              <Sparkles size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>{ABOUT_CONTENT.featuredHotel.badge}</span>
            </p>
            <h3 className="display-heading hotel-spotlight__title">
              {ABOUT_CONTENT.featuredHotel.name}
            </h3>
            <p className="hotel-spotlight__summary">
              {ABOUT_CONTENT.featuredHotel.summary}
            </p>
            <div className="hotel-spotlight__tags">
              <span className="hotel-tag">Contracted Hotel Rates</span>
              <span className="hotel-tag">Own Transportation</span>
              <span className="hotel-tag">Flight Tickets</span>
              <span className="hotel-tag">100% Customised Tours</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onEnquireHotel('LK Miracle Suite, Pattaya (special contracted rates)')
              }
              className="btn-primary interactive-action"
            >
              <span>{ABOUT_CONTENT.featuredHotel.ctaLabel}</span>
              <span className="btn-icon-badge btn-icon-badge--light" aria-hidden="true">
                <span className="action-arrow">
                  <ArrowRight size={15} strokeWidth={2.3} />
                </span>
              </span>
            </button>
          </div>
        </article>

        <div className="about-steps-wrap">
          <div className="about-steps-header about-steps-header--centered">
            <h3 className="display-heading about-steps-heading">
              {ABOUT_CONTENT.stepsHeading}
            </h3>
          </div>

          <svg
            className="about-steps-arc"
            viewBox="0 0 1160 88"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 16 74 Q 580 -18, 1144 58"
              stroke="#CDEEFF"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
          </svg>

          <ol className="about-steps">
            {ABOUT_CONTENT.steps.map((step, index) => (
              <li
                key={step.number}
                className={`about-step about-step--card${
                  index === 1 ? ' about-step--elevated' : ''
                }`}
              >
                <span className="about-step__badge">{Number(step.number)}</span>
                <div className="about-step__text">
                  <span className="about-step__title">{step.title}</span>
                  <p className="about-step__detail">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
