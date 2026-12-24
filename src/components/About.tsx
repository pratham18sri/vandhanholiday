import { CalendarDays, Compass, Globe2, PhoneCall } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/content';
import aboutMain from '../assets/photos/about-main.webp';
import aboutDetail from '../assets/photos/about-detail.webp';

const SERVICE_ICONS = {
  specialities: Compass,
  'regional-domestic': Globe2,
  'flexible-planning': CalendarDays,
  'direct-support': PhoneCall,
} as const;

export function About() {
  return (
    <section
      id="about"
      className="about-section"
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

        <div className="about-steps-wrap">
          <div className="about-steps-header about-steps-header--centered">
            <h3 className="display-heading about-steps-heading">
              {ABOUT_CONTENT.stepsHeading}
            </h3>
          </div>

          {/* Echoed aircraft curve from the logo */}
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
