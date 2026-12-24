import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DESTINATIONS,
  ICONIC_ESCAPES,
  type DestinationFilter,
  type DestinationValue,
} from '../data/content';
import destThailand from '../assets/photos/dest-thailand.webp';
import destVietnam from '../assets/photos/dest-vietnam.webp';
import destDubai from '../assets/photos/dest-dubai.webp';
import destSingapore from '../assets/photos/dest-singapore.webp';
import destMalaysia from '../assets/photos/dest-malaysia.webp';
import destGujarat from '../assets/photos/dest-gujarat.webp';
import domHimachal from '../assets/photos/dom-himachal.webp';
import domKashmir from '../assets/photos/dom-kashmir.webp';
import domKerala from '../assets/photos/dom-kerala.webp';
import domRajasthan from '../assets/photos/dom-rajasthan.webp';
import domGoa from '../assets/photos/dom-goa.webp';

const DEST_IMAGES: Record<string, { src: string; width: number; height: number }> = {
  thailand: { src: destThailand, width: 1200, height: 850 },
  vietnam: { src: destVietnam, width: 1200, height: 850 },
  dubai: { src: destDubai, width: 960, height: 768 },
  singapore: { src: destSingapore, width: 960, height: 768 },
  malaysia: { src: destMalaysia, width: 960, height: 768 },
  gujarat: { src: destGujarat, width: 1200, height: 900 },
  himachal: { src: domHimachal, width: 960, height: 768 },
  kashmir: { src: domKashmir, width: 960, height: 768 },
  kerala: { src: domKerala, width: 960, height: 768 },
  rajasthan: { src: domRajasthan, width: 960, height: 768 },
  goa: { src: domGoa, width: 960, height: 768 },
  'thailand-escape': { src: destThailand, width: 1200, height: 850 },
};

interface DestinationsProps {
  onSelectDestination: (dest: DestinationValue) => void;
}

const FILTER_OPTIONS: { id: DestinationFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'international', label: 'International' },
  { id: 'domestic', label: 'Domestic' },
];

export function Destinations({ onSelectDestination }: DestinationsProps) {
  const [filter, setFilter] = useState<DestinationFilter>('all');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll('.dest-reveal'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]);

  const visibleDestinations = DESTINATIONS.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const visibleEscapes = ICONIC_ESCAPES.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const specialities = visibleDestinations.filter((d) => d.layout === 'speciality');
  const secondaries = visibleDestinations.filter((d) => d.layout === 'secondary');
  const gujaratFeature = visibleDestinations.find((d) => d.layout === 'feature');
  const totalCount = visibleDestinations.length + visibleEscapes.length;

  return (
    <section
      id="destinations"
      ref={sectionRef}
      className="destinations-section"
      aria-labelledby="destinations-heading"
    >
      <div className="container">
        <div className="destinations-header">
          <div className="destinations-header__title-wrap">
            <h2
              id="destinations-heading"
              className="display-heading section-heading"
            >
              Where would you like <span className="heading-accent">to go?</span>
            </h2>
            <p className="destinations-count" aria-live="polite">
              Showing {totalCount}{' '}
              {totalCount === 1 ? 'destination' : 'destinations'}
            </p>
          </div>

          <div
            className="filter-group"
            role="group"
            aria-label="Filter destinations"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`filter-btn${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => setFilter(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Speciality pair (Thailand & Vietnam) */}
        {specialities.length > 0 && (
          <div className="dest-speciality-grid">
            {specialities.map((dest, idx) => {
              const media = DEST_IMAGES[dest.id];
              return (
                <article
                  key={dest.id}
                  className={`dest-editorial dest-reveal interactive-card${
                    idx === 1 ? ' dest-editorial--staggered' : ''
                  }`}
                >
                  <div className="media-frame dest-editorial__media">
                    <img
                      src={media.src}
                      alt={dest.alt}
                      width={media.width}
                      height={media.height}
                      loading="lazy"
                    />
                  </div>
                  <div className="dest-editorial__body">
                    <p className="dest-kicker">Our speciality</p>
                    <h3 className="display-heading dest-editorial__title">
                      {dest.name}
                    </h3>
                    <p className="dest-editorial__caption">{dest.caption}</p>
                    <button
                      type="button"
                      className="dest-action-link interactive-action"
                      onClick={() => onSelectDestination(dest.name)}
                    >
                      <span>{dest.actionLabel}</span>
                      <span className="action-arrow" aria-hidden="true">
                        <ArrowRight size={17} strokeWidth={2.1} />
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Secondary trio (Dubai, Singapore, Malaysia) */}
        {secondaries.length > 0 && (
          <div className="dest-secondary-grid">
            {secondaries.map((dest) => {
              const media = DEST_IMAGES[dest.id];
              return (
                <article
                  key={dest.id}
                  className="dest-secondary dest-reveal interactive-card"
                >
                  <div className="media-frame dest-secondary__media">
                    <img
                      src={media.src}
                      alt={dest.alt}
                      width={media.width}
                      height={media.height}
                      loading="lazy"
                    />
                  </div>
                  <div className="dest-secondary__body">
                    <h3 className="display-heading dest-secondary__title">
                      {dest.name}
                    </h3>
                    <p className="dest-secondary__caption">{dest.caption}</p>
                    <button
                      type="button"
                      className="dest-action-link interactive-action"
                      onClick={() => onSelectDestination(dest.name)}
                    >
                      <span>{dest.actionLabel}</span>
                      <span className="action-arrow" aria-hidden="true">
                        <ArrowRight size={16} strokeWidth={2.1} />
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Sky-blue Gujarat feature */}
        {gujaratFeature && (
          <article className="gujarat-feature dest-reveal interactive-card">
            <div className="media-frame gujarat-feature__media">
              <img
                src={DEST_IMAGES.gujarat.src}
                alt={gujaratFeature.alt}
                width={DEST_IMAGES.gujarat.width}
                height={DEST_IMAGES.gujarat.height}
                loading="lazy"
              />
            </div>
            <div className="gujarat-feature__content">
              <p className="dest-kicker">Domestic · Home state</p>
              <h3 className="display-heading gujarat-feature__title">
                {gujaratFeature.name}
              </h3>
              <p className="gujarat-feature__caption">
                {gujaratFeature.caption}
              </p>
              <div className="gujarat-feature__actions">
                <button
                  type="button"
                  className="btn-primary interactive-action"
                  onClick={() => onSelectDestination(gujaratFeature.name)}
                >
                  <span>{gujaratFeature.actionLabel}</span>
                  <span className="action-arrow" aria-hidden="true">
                    <ArrowRight size={16} strokeWidth={2.2} />
                  </span>
                </button>

                {filter === 'domestic' && (
                  <button
                    type="button"
                    className="dest-action-link interactive-action"
                    onClick={() => onSelectDestination('Elsewhere in India')}
                  >
                    <span>Ask about another Indian destination</span>
                    <span className="action-arrow" aria-hidden="true">
                      <ArrowRight size={16} strokeWidth={2.1} />
                    </span>
                  </button>
                )}
              </div>
            </div>
          </article>
        )}

        {/* Iconic Destinations — Find Your Kind of Escape */}
        {visibleEscapes.length > 0 && (
          <div className="escapes-block">
            <div className="escapes-header">
              <p className="escapes-eyebrow">ICONIC DESTINATIONS</p>
              <h3 className="display-heading escapes-title">
                Find Your Kind <span className="heading-accent">of Escape</span>
              </h3>
              <p className="escapes-subtitle">
                From majestic high-altitude Himalayan valleys to palm-fringed tropical backwaters and timeless royal fortresses.
              </p>
            </div>

            <div className="escapes-grid">
              {visibleEscapes.map((item) => {
                const media = DEST_IMAGES[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="escape-card interactive-card"
                    onClick={() => onSelectDestination(item.plannerValue)}
                    aria-label={`Plan ${item.title} (${item.duration})`}
                  >
                    <div className="escape-card__media">
                      <img
                        src={media.src}
                        alt={item.alt}
                        width={media.width}
                        height={media.height}
                        loading="lazy"
                      />
                      <div className="escape-card__scrim" aria-hidden="true" />
                    </div>
                    <div className="escape-card__overlay">
                      <p className="escape-card__duration">{item.duration}</p>
                      <h4 className="display-heading escape-card__title">
                        {item.title}
                      </h4>
                      <p className="escape-card__highlights">{item.highlights}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
