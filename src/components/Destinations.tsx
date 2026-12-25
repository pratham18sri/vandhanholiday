import { useEffect, useRef } from 'react';
import { ArrowRight, BedDouble } from 'lucide-react';
import {
  DESTINATIONS,
  GUJARAT_HIGHLIGHTS,
  ICONIC_ESCAPES,
  type DestinationFilter,
  type DestinationValue,
} from '../data/content';
import destThailand from '../assets/photos/dest-thailand.webp';
import destVietnam from '../assets/photos/dest-vietnam.webp';
import destDubai from '../assets/photos/dest-dubai.webp';
import destSingapore from '../assets/photos/dest-singapore.webp';
import destMalaysia from '../assets/photos/dest-malaysia.webp';
import gujaratSomnath from '../assets/photos/gujarat-somnath.webp';
import gujaratDwarka from '../assets/photos/gujarat-dwarka.webp';
import galleryRann from '../assets/photos/gallery-rann.webp';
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
  himachal: { src: domHimachal, width: 960, height: 768 },
  kashmir: { src: domKashmir, width: 960, height: 768 },
  kerala: { src: domKerala, width: 960, height: 768 },
  rajasthan: { src: domRajasthan, width: 960, height: 768 },
  goa: { src: domGoa, width: 960, height: 768 },
};

const GUJARAT_MEDIA: Record<string, { src: string; width: number; height: number }> = {
  somnath: { src: gujaratSomnath, width: 840, height: 630 },
  dwarka: { src: gujaratDwarka, width: 840, height: 630 },
  kutch: { src: galleryRann, width: 1600, height: 860 },
};

interface DestinationsProps {
  filter: DestinationFilter;
  onChangeFilter: (filter: DestinationFilter) => void;
  onSelectDestination: (dest: DestinationValue, focusPlace?: string) => void;
  onEnquireHotel: (hotelNote: string) => void;
}

const FILTER_OPTIONS: { id: DestinationFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'international', label: 'International' },
  { id: 'domestic', label: 'Domestic' },
];

export function Destinations({
  filter,
  onChangeFilter,
  onSelectDestination,
  onEnquireHotel,
}: DestinationsProps) {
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
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );

    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]);

  const showInternational = filter === 'all' || filter === 'international';
  const showDomestic = filter === 'all' || filter === 'domestic';

  const intlDestinations = showInternational
    ? DESTINATIONS.filter((item) => item.category === 'international')
    : [];
  const specialities = intlDestinations.filter((d) => d.layout === 'speciality');
  const secondaries = intlDestinations.filter((d) => d.layout === 'secondary');

  const gujaratFeature = showDomestic
    ? DESTINATIONS.find((d) => d.id === 'gujarat')
    : undefined;
  const domesticEscapes = showDomestic ? ICONIC_ESCAPES : [];

  const totalCount =
    intlDestinations.length + (gujaratFeature ? 1 : 0) + domesticEscapes.length;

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
                  onClick={() => onChangeFilter(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* GROUP 1: International Holidays */}
        {showInternational && (
          <div id="intl-group" className="dest-group-block">
            <div className="dest-group-header">
              <div>
                <p className="dest-kicker">Group 01 · Customised international tours</p>
                <h3 className="display-heading dest-group-title">
                  International <span className="heading-accent">Holidays</span>
                </h3>
              </div>
              <p className="dest-group-sub">
                Thailand and Vietnam are our specialities, alongside tailored trips to Dubai, Singapore and Malaysia.
              </p>
            </div>

            {/* Speciality pair (Thailand & Vietnam) */}
            {specialities.length > 0 && (
              <div className="dest-speciality-grid">
                {specialities.map((dest) => {
                  const media = DEST_IMAGES[dest.id];
                  return (
                    <article
                      key={dest.id}
                      id={`dest-${dest.id}`}
                      className="dest-editorial dest-reveal interactive-card"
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
                        <h4 className="display-heading dest-editorial__title">
                          {dest.name}
                        </h4>
                        {dest.placesLine && (
                          <p className="dest-places-line">{dest.placesLine}</p>
                        )}
                        <p className="dest-editorial__caption">{dest.caption}</p>

                        {dest.stayNote && dest.stayActionLabel && (
                          <div className="dest-stay-row">
                            <div className="dest-stay-row__info">
                              <BedDouble size={16} strokeWidth={2} aria-hidden="true" />
                              <span>{dest.stayNote}</span>
                            </div>
                            <button
                              type="button"
                              className="dest-stay-row__btn"
                              onClick={() =>
                                onEnquireHotel(
                                  'LK Miracle Suite, Pattaya (special contracted rates)'
                                )
                              }
                            >
                              <span>{dest.stayActionLabel}</span>
                              <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
                            </button>
                          </div>
                        )}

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
                      id={`dest-${dest.id}`}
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
                        <h4 className="display-heading dest-secondary__title">
                          {dest.name}
                        </h4>
                        {dest.placesLine && (
                          <p className="dest-places-line dest-places-line--compact">
                            {dest.placesLine}
                          </p>
                        )}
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
          </div>
        )}

        {/* GROUP 2: Domestic / India (Gujarat integrated first, followed by Indian escapes) */}
        {showDomestic && (
          <div id="domestic-group" className="dest-group-block dest-group-block--domestic">
            <div className="dest-group-header">
              <div>
                <p className="dest-kicker">Group 02 · Across India</p>
                <h3 className="display-heading dest-group-title">
                  Domestic <span className="heading-accent">Holidays</span>
                </h3>
              </div>
              <p className="dest-group-sub">
                Start close to home in Gujarat — Somnath, Dwarka and Kutch — or plan hills, backwaters, royal Rajasthan and Goa.
              </p>
            </div>

            <div className="domestic-grid">
              {/* Integrated Gujarat feature tile spanning 2 columns on desktop */}
              {gujaratFeature && (
                <article
                  id="dest-gujarat"
                  className="explore-gujarat-tile dest-reveal interactive-card"
                >
                  <div className="explore-gujarat-tile__head">
                    <div>
                      <p className="dest-kicker">Gujarat · Somnath · Dwarka · Kutch</p>
                      <h4 className="display-heading explore-gujarat-tile__title">
                        Explore Gujarat
                      </h4>
                      <p className="explore-gujarat-tile__caption">
                        {gujaratFeature.caption}
                      </p>
                    </div>
                    <div className="explore-gujarat-tile__actions">
                      <button
                        type="button"
                        className="btn-primary interactive-action"
                        onClick={() => onSelectDestination('Gujarat')}
                      >
                        <span>Plan Gujarat</span>
                        <span className="action-arrow" aria-hidden="true">
                          <ArrowRight size={16} strokeWidth={2.2} />
                        </span>
                      </button>
                      <button
                        type="button"
                        className="dest-action-link interactive-action"
                        onClick={() => onSelectDestination('Elsewhere in India')}
                      >
                        <span>Ask about another Indian destination</span>
                        <span className="action-arrow" aria-hidden="true">
                          <ArrowRight size={15} strokeWidth={2.1} />
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="gujarat-trio-grid">
                    {GUJARAT_HIGHLIGHTS.map((item) => {
                      const img = GUJARAT_MEDIA[item.id];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            onSelectDestination('Gujarat', item.focusLabel)
                          }
                          className="gujarat-highlight-card"
                        >
                          <span className="gujarat-highlight-card__media">
                            <img
                              src={img.src}
                              alt={item.alt}
                              width={img.width}
                              height={img.height}
                              loading="lazy"
                            />
                          </span>
                          <span className="gujarat-highlight-card__body">
                            <span className="gujarat-highlight-card__place">
                              {item.place}
                            </span>
                            <span className="gujarat-highlight-card__caption">
                              {item.caption}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </article>
              )}

              {/* Other Indian destinations in the same editorial grid */}
              {domesticEscapes.map((item) => {
                const media = DEST_IMAGES[item.id];
                return (
                  <button
                    key={item.id}
                    id={`dest-${item.id}`}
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
