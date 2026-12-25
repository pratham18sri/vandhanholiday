import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, ChevronDown, ChevronUp, Plus, X } from 'lucide-react';
import {
  SIGHTSEEING_GALLERY,
  SIGHTSEEING_REGIONS,
  type SightseeingItem,
  type SightseeingRegion,
} from '../data/content';
import destThailand from '../assets/photos/dest-thailand.webp';
import destVietnam from '../assets/photos/dest-vietnam.webp';
import heroHoian from '../assets/photos/hero-hoian.webp';
import sightAlcazar from '../assets/photos/sight-alcazar.webp';
import sightKohlarn from '../assets/photos/sight-kohlarn.webp';
import sightChaophraya from '../assets/photos/sight-chaophraya.webp';
import sightWalking from '../assets/photos/sight-walking.webp';
import sightSanctuaryExt from '../assets/photos/sight-sanctuary-ext.webp';
import sightNongnooch from '../assets/photos/sight-nongnooch.webp';
import sightNongnoochSic from '../assets/photos/sight-nongnooch-sic.webp';
import sightFloating from '../assets/photos/sight-floating.webp';
import sightPattayaSign from '../assets/photos/sight-pattaya-sign.webp';
import sightMinisiam from '../assets/photos/sight-minisiam.webp';
import sightSafari from '../assets/photos/sight-safari.webp';
import sightMarinepark from '../assets/photos/sight-marinepark.webp';
import sightTussauds from '../assets/photos/sight-tussauds.webp';
import sightSealife from '../assets/photos/sight-sealife.webp';
import sightGoldenbuddha from '../assets/photos/sight-goldenbuddha.webp';
import sightWattraimitExt from '../assets/photos/sight-wattraimit-ext.webp';
import sightMarble from '../assets/photos/sight-marble.webp';
import sightMahanakhon from '../assets/photos/sight-mahanakhon.webp';
import sightPhiphi from '../assets/photos/sight-phiphi.webp';
import sightFantasea from '../assets/photos/sight-fantasea.webp';
import sightJamesbond from '../assets/photos/sight-jamesbond.webp';
import sightKrabi4 from '../assets/photos/sight-krabi4.webp';
import sightKrabi7 from '../assets/photos/sight-krabi7.webp';
import sightEmerald from '../assets/photos/sight-emerald.webp';
import sightGoldenbridge from '../assets/photos/sight-goldenbridge.webp';
import sightTrainstreet from '../assets/photos/sight-trainstreet.webp';

const SIGHT_PHOTO_MAP: Record<string, string> = {
  alcazar: sightAlcazar,
  kohlarn: sightKohlarn,
  chaophraya: sightChaophraya,
  walking: sightWalking,
  sanctuaryExt: sightSanctuaryExt,
  nongnooch: sightNongnooch,
  nongnoochSic: sightNongnoochSic,
  floating: sightFloating,
  pattayaSign: sightPattayaSign,
  minisiam: sightMinisiam,
  safari: sightSafari,
  marinepark: sightMarinepark,
  tussauds: sightTussauds,
  sealife: sightSealife,
  goldenbuddha: sightGoldenbuddha,
  wattraimitExt: sightWattraimitExt,
  marble: sightMarble,
  mahanakhon: sightMahanakhon,
  phiphi: sightPhiphi,
  fantasea: sightFantasea,
  jamesbond: sightJamesbond,
  krabi4: sightKrabi4,
  krabi7: sightKrabi7,
  emerald: sightEmerald,
  goldenbridge: sightGoldenbridge,
  halong: destVietnam,
  hoian: heroHoian,
  trainstreet: sightTrainstreet,
  watarun: destThailand,
};

interface GalleryProps {
  selectedSightseeingIds: string[];
  onToggleSightseeing: (item: SightseeingItem) => void;
  onRemoveSightseeing: (id: string) => void;
  onReviewEnquiry: () => void;
}

export function Gallery({
  selectedSightseeingIds,
  onToggleSightseeing,
  onRemoveSightseeing,
  onReviewEnquiry,
}: GalleryProps) {
  const [showCatalogue, setShowCatalogue] = useState(false);
  const [activeRegion, setActiveRegion] = useState<SightseeingRegion>('all');

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    if (!showCatalogue) {
      return () => window.cancelAnimationFrame(id);
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      return () => window.cancelAnimationFrame(id);
    }

    const ctx = gsap.context(() => {
      gsap.from('#full-sightseeing-catalogue .sight-card', {
        y: 18,
        opacity: 0,
        duration: 0.42,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    });

    return () => {
      window.cancelAnimationFrame(id);
      ctx.revert();
    };
  }, [showCatalogue, activeRegion]);

  const featuredTrio = SIGHTSEEING_GALLERY.filter(
    (item) => typeof item.featuredOrder === 'number'
  ).sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

  const catalogueItems = SIGHTSEEING_GALLERY.filter((item) =>
    activeRegion === 'all' ? true : item.region === activeRegion
  );
  const photoCatalogueItems = catalogueItems.filter(
    (item) => item.mediaMode !== 'pending-text'
  );
  const textOnlyOptions = catalogueItems.filter(
    (item) => item.mediaMode === 'pending-text'
  );

  const selectedItems = selectedSightseeingIds
    .map((id) => SIGHTSEEING_GALLERY.find((s) => s.id === id))
    .filter((item): item is SightseeingItem => Boolean(item));

  const handleFilterClick = (region: SightseeingRegion) => {
    setActiveRegion(region);
    setShowCatalogue(true);
  };

  const renderCard = (item: SightseeingItem, isFeatured = false) => {
    const isSelected = selectedSightseeingIds.includes(item.id);
    const primarySrc =
      item.photoKeys?.[0] ? SIGHT_PHOTO_MAP[item.photoKeys[0]] : undefined;
    const secondarySrc =
      item.photoKeys?.[1] ? SIGHT_PHOTO_MAP[item.photoKeys[1]] : undefined;

    return (
      <article
        key={item.id}
        id={`sight-${item.id}`}
        className={`sight-card interactive-card${isFeatured ? ' sight-card--featured' : ''}${
          isSelected ? ' is-selected' : ''
        }`}
      >
        {item.mediaMode === 'dual' && primarySrc && secondarySrc ? (
          <div className="sight-card__dual">
            <div className="sight-card__dual-frame">
              <img
                src={primarySrc}
                alt={item.photoAlt ?? item.displayTitle}
                width={720}
                height={700}
                style={{ objectPosition: '50% 4%' }}
                loading="eager"
              />
            </div>
            <div className="sight-card__dual-frame">
              <img
                src={secondarySrc}
                alt={item.secondPhotoAlt ?? item.displayTitle}
                width={720}
                height={700}
                loading="eager"
              />
            </div>
          </div>
        ) : item.mediaMode === 'single' && primarySrc ? (
          <div className="sight-card__img-wrap">
            <img
              src={primarySrc}
              alt={item.photoAlt ?? `${item.displayTitle} (${item.regionLabel})`}
              width={840}
              height={700}
              style={
                item.objectPosition ? { objectPosition: item.objectPosition } : undefined
              }
              loading="eager"
            />
          </div>
        ) : null}

        <div className="sight-card__body">
          <div className="sight-card__meta-row">
            <span className="sight-card__region">{item.regionLabel}</span>
            {item.badgeText && (
              <span className="sight-card__badge">{item.badgeText}</span>
            )}
          </div>

          <h3 className="sight-card__title">{item.displayTitle}</h3>

          {item.bookingLabel && (
            <p className="sight-card__booking-label">{item.bookingLabel}</p>
          )}

          {isFeatured && item.editorialInvite ? (
            <p className="sight-card__invite">{item.editorialInvite}</p>
          ) : (
            item.note &&
            item.mediaMode !== 'pending-text' && (
              <p className="sight-card__note">{item.note}</p>
            )
          )}

          <button
            type="button"
            className={`sight-card__cta${isSelected ? ' is-added' : ''}`}
            aria-pressed={isSelected}
            onClick={() => onToggleSightseeing(item)}
          >
            {isSelected ? (
              <>
                <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                <span>Added · Remove</span>
              </>
            ) : (
              <>
                <Plus size={15} strokeWidth={2.4} aria-hidden="true" />
                <span>Add to enquiry</span>
              </>
            )}
          </button>
        </div>
      </article>
    );
  };

  return (
    <section
      id="gallery"
      className="gallery-section scroll-stage"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="polaroid-showcase__header">
          <p className="escapes-eyebrow">FEATURED SIGHTSEEING · PATTAYA &amp; BANGKOK</p>
          <h2 id="gallery-heading" className="display-heading section-heading">
            Signature Experiences <span className="heading-accent">&amp; Attractions</span>
          </h2>
          <p className="polaroid-showcase__lead">
            Start with our three signature Pattaya and Bangkok highlights — an island escape, a cabaret stage evening and a night river cruise — or browse the complete catalogue by city.
          </p>
        </div>

        {/* Selected Sightseeings Bar (stays in sync across filters) */}
        {selectedItems.length > 0 && (
          <div className="selected-sights-bar" role="region" aria-label="Selected sightseeings">
            <div className="selected-sights-bar__list">
              <span className="selected-sights-bar__count">
                {selectedItems.length} {selectedItems.length === 1 ? 'attraction' : 'attractions'} selected:
              </span>
              {selectedItems.map((item) => (
                <span key={item.id} className="selected-sight-chip">
                  <span>{item.displayTitle}</span>
                  <button
                    type="button"
                    className="selected-sight-chip__remove"
                    aria-label={`Remove ${item.displayTitle}`}
                    onClick={() => onRemoveSightseeing(item.id)}
                  >
                    <X size={13} strokeWidth={2.4} />
                  </button>
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={onReviewEnquiry}
              className="btn-primary interactive-action selected-sights-bar__go"
            >
              <span>Review in enquiry</span>
              <span className="btn-icon-badge btn-icon-badge--light" aria-hidden="true">
                <span className="action-arrow">
                  <ArrowRight size={14} strokeWidth={2.3} />
                </span>
              </span>
            </button>
          </div>
        )}

        {/* Default View: Exactly Three Featured Highlights (no immediate repeat grid underneath) */}
        <div className="featured-sight-grid">
          {featuredTrio.map((item) => renderCard(item, true))}
        </div>

        {/* Toggle + City Filters to reveal the full catalogue */}
        <div className="catalogue-controls-bar">
          <button
            type="button"
            className="sight-more-btn"
            aria-expanded={showCatalogue}
            aria-controls="full-sightseeing-catalogue"
            onClick={() => setShowCatalogue((prev) => !prev)}
          >
            {showCatalogue ? (
              <>
                <span>Hide full sightseeing catalogue</span>
                <ChevronUp size={17} strokeWidth={2.2} aria-hidden="true" />
              </>
            ) : (
              <>
                <span>View all sightseeing ({SIGHTSEEING_GALLERY.length} options)</span>
                <ChevronDown size={17} strokeWidth={2.2} aria-hidden="true" />
              </>
            )}
          </button>

          <div
            className="filter-group sight-filter-group"
            role="group"
            aria-label="Filter sightseeings by city"
          >
            {SIGHTSEEING_REGIONS.map((reg) => {
              const isSelected = showCatalogue && activeRegion === reg.id;
              return (
                <button
                  key={reg.id}
                  type="button"
                  className={`filter-btn${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => handleFilterClick(reg.id)}
                >
                  {reg.label}
                </button>
              );
            })}
          </div>
        </div>

        {showCatalogue && (
          <div id="full-sightseeing-catalogue" className="full-catalogue-wrap">
            <div className="full-catalogue-header">
              <p className="destinations-count" aria-live="polite">
                Showing {catalogueItems.length}{' '}
                {catalogueItems.length === 1 ? 'experience' : 'experiences'}
              </p>
            </div>
            <div className="sight-grid">
              {photoCatalogueItems.map((item) => renderCard(item, false))}
            </div>

            {textOnlyOptions.length > 0 && (
              <div className="sight-addons-panel" aria-label="Additional tours and transfers on enquiry">
                <p className="sight-addons-panel__heading">
                  More city tours &amp; transfers on enquiry
                </p>
                <div className="sight-addons-list">
                  {textOnlyOptions.map((item) => {
                    const isSelected = selectedSightseeingIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        id={`sight-${item.id}`}
                        type="button"
                        className={`sight-addon-pill${isSelected ? ' is-added' : ''}`}
                        aria-pressed={isSelected}
                        onClick={() => onToggleSightseeing(item)}
                      >
                        {isSelected ? (
                          <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <Plus size={14} strokeWidth={2.4} aria-hidden="true" />
                        )}
                        <span className="sight-addon-pill__city">{item.regionLabel}</span>
                        <span>{item.displayTitle}</span>
                        {item.badgeText === 'Transfers only' && (
                          <span className="sight-addon-pill__tag">Transfers only</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
