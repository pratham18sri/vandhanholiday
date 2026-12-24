import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Plus } from 'lucide-react';
import {
  GALLERY_CONTENT,
  SIGHTSEEING_GALLERY,
  SIGHTSEEING_REGIONS,
  type DestinationValue,
  type SightseeingRegion,
} from '../data/content';
import galleryRann from '../assets/photos/gallery-rann.webp';
import galleryTextiles from '../assets/photos/gallery-textiles.webp';
import galleryDwarka from '../assets/photos/gallery-dwarka.webp';
import destThailand from '../assets/photos/dest-thailand.webp';
import destVietnam from '../assets/photos/dest-vietnam.webp';
import heroKrabi from '../assets/photos/hero-krabi.webp';
import heroHoian from '../assets/photos/hero-hoian.webp';
import sightSanctuary from '../assets/photos/sight-sanctuary.webp';
import sightNongnooch from '../assets/photos/sight-nongnooch.webp';
import sightFloating from '../assets/photos/sight-floating.webp';
import sightKohlarn from '../assets/photos/sight-kohlarn.webp';
import sightPattaya from '../assets/photos/sight-pattaya.webp';
import sightMahanakhon from '../assets/photos/sight-mahanakhon.webp';
import sightMarble from '../assets/photos/sight-marble.webp';
import sightChaophraya from '../assets/photos/sight-chaophraya.webp';
import sightJamesbond from '../assets/photos/sight-jamesbond.webp';
import sightEmerald from '../assets/photos/sight-emerald.webp';
import sightGoldenbridge from '../assets/photos/sight-goldenbridge.webp';
import sightTrainstreet from '../assets/photos/sight-trainstreet.webp';

const SIGHT_PHOTO_MAP: Record<string, string> = {
  sanctuary: sightSanctuary,
  nongnooch: sightNongnooch,
  floating: sightFloating,
  kohlarn: sightKohlarn,
  pattaya: sightPattaya,
  mahanakhon: sightMahanakhon,
  marble: sightMarble,
  chaophraya: sightChaophraya,
  jamesbond: sightJamesbond,
  emerald: sightEmerald,
  watarun: destThailand,
  krabi: heroKrabi,
  goldenbridge: sightGoldenbridge,
  halong: destVietnam,
  hoian: heroHoian,
  trainstreet: sightTrainstreet,
};

const CLOTHESLINE_HIGHLIGHTS = [
  'pat-sanctuary',
  'pat-coral',
  'pat-nongnooch-full',
  'pat-floating',
  'bkk-mahanakhon',
  'bkk-cruise',
  'bkk-city',
  'hkt-jamesbond',
  'kbv-emerald',
  'vn-goldenbridge',
  'vn-halong',
  'vn-trainstreet',
]
  .map((id) => SIGHTSEEING_GALLERY.find((item) => item.id === id))
  .filter((item): item is NonNullable<typeof item> => Boolean(item));

interface GalleryProps {
  onPlanGujarat: (dest: DestinationValue) => void;
  onSelectSightseeing: (dest: DestinationValue, attractionTitle: string) => void;
}

const INITIAL_LIMIT_ALL = 8;
const INITIAL_LIMIT_CITY = 4;

const SIGHTSEEING_REGION_ORDER: SightseeingRegion[] = [
  'pattaya',
  'bangkok',
  'phuket',
  'krabi',
  'vietnam',
];

function pickBalancedSightseeings(items: typeof SIGHTSEEING_GALLERY, limit: number) {
  const picked: typeof SIGHTSEEING_GALLERY = [];
  const usedIds = new Set<string>();
  const usedPhotoKeys = new Set<string>();
  const regionCursors: Record<string, number> = {};

  while (picked.length < limit) {
    let addedInRound = false;
    for (const region of SIGHTSEEING_REGION_ORDER) {
      const regionItems = items.filter((item) => item.region === region);
      let cursor = regionCursors[region] ?? 0;
      let candidate = null;

      while (cursor < regionItems.length) {
        const nextItem = regionItems[cursor];
        cursor += 1;
        if (!usedIds.has(nextItem.id) && !usedPhotoKeys.has(nextItem.photoKey)) {
          candidate = nextItem;
          break;
        }
      }
      regionCursors[region] = cursor;

      if (candidate) {
        picked.push(candidate);
        usedIds.add(candidate.id);
        usedPhotoKeys.add(candidate.photoKey);
        addedInRound = true;
        if (picked.length >= limit) break;
      }
    }
    if (!addedInRound) break;
  }

  // Fallback fill if fewer than `limit` distinct photos exist
  if (picked.length < limit) {
    for (const item of items) {
      if (!usedIds.has(item.id)) {
        picked.push(item);
        usedIds.add(item.id);
        if (picked.length >= limit) break;
      }
    }
  }

  return picked;
}

export function Gallery({ onPlanGujarat, onSelectSightseeing }: GalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isStaticLayout, setIsStaticLayout] = useState(false);
  const [activeRegion, setActiveRegion] = useState<SightseeingRegion>('all');
  const [showAllSightseeings, setShowAllSightseeings] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const updateMode = () => {
      const staticMode = motionQuery.matches || mobileQuery.matches;
      setIsStaticLayout(staticMode);
      if (staticMode) {
        setProgress(1);
      }
    };

    updateMode();
    motionQuery.addEventListener('change', updateMode);
    mobileQuery.addEventListener('change', updateMode);

    let rafId = 0;
    const measureScroll = () => {
      rafId = 0;
      if (motionQuery.matches || mobileQuery.matches) return;
      const el = stageRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const center = rect.top + rect.height / 2;

      const startY = vh * 0.85;
      const endY = vh * 0.48;
      const raw = (startY - center) / Math.max(1, startY - endY);
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measureScroll);
      }
    };

    measureScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      motionQuery.removeEventListener('change', updateMode);
      mobileQuery.removeEventListener('change', updateMode);
    };
  }, []);

  const horizontalInset = isStaticLayout ? 0 : (1 - progress) * 21;
  const sideShift = isStaticLayout ? 0 : progress * 44;
  const sideOpacity = isStaticLayout ? 1 : Math.max(0.18, 1 - progress * 0.82);

  const filteredSightseeings = SIGHTSEEING_GALLERY.filter((item) =>
    activeRegion === 'all' ? true : item.region === activeRegion
  );
  const previewLimit =
    activeRegion === 'all' ? INITIAL_LIMIT_ALL : INITIAL_LIMIT_CITY;
  const hasMoreSightseeings = filteredSightseeings.length > previewLimit;
  const visibleSightseeings =
    showAllSightseeings || !hasMoreSightseeings
      ? filteredSightseeings
      : activeRegion === 'all'
      ? pickBalancedSightseeings(filteredSightseeings, previewLimit)
      : filteredSightseeings.slice(0, previewLimit);
  const remainingCount = filteredSightseeings.length - visibleSightseeings.length;

  return (
    <section
      id="gallery"
      className="gallery-section scroll-stage"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="gallery-header">
          <h2 id="gallery-heading" className="display-heading section-heading">
            {GALLERY_CONTENT.heading}
          </h2>
        </div>

        <div
          ref={stageRef}
          className={`gallery-stage${isStaticLayout ? ' gallery-stage--static' : ''}`}
        >
          <div
            className="gallery-print gallery-print--left"
            style={
              isStaticLayout
                ? undefined
                : {
                    transform: `translate3d(${-sideShift}px, 0, 0) rotate(-4deg)`,
                    opacity: sideOpacity,
                  }
            }
          >
            <img
              src={galleryTextiles}
              alt={GALLERY_CONTENT.leftPrintAlt}
              width={640}
              height={800}
              loading="lazy"
            />
          </div>

          <div
            className="gallery-center-clip"
            style={
              isStaticLayout
                ? undefined
                : {
                    clipPath: `inset(0 ${horizontalInset.toFixed(2)}% 0 ${horizontalInset.toFixed(2)}% round 20px)`,
                  }
            }
          >
            <img
              src={galleryRann}
              alt={GALLERY_CONTENT.centralAlt}
              width={1600}
              height={860}
              loading="lazy"
              className="gallery-center-img"
            />
          </div>

          <div
            className="gallery-print gallery-print--right"
            style={
              isStaticLayout
                ? undefined
                : {
                    transform: `translate3d(${sideShift}px, 0, 0) rotate(4deg)`,
                    opacity: sideOpacity,
                  }
            }
          >
            <img
              src={galleryDwarka}
              alt={GALLERY_CONTENT.rightPrintAlt}
              width={640}
              height={800}
              loading="lazy"
            />
          </div>
        </div>

        <div className="gallery-caption-row">
          <p className="gallery-caption">{GALLERY_CONTENT.caption}</p>
          <button
            type="button"
            className="dest-action-link interactive-action"
            onClick={() => onPlanGujarat('Gujarat')}
          >
            <span>{GALLERY_CONTENT.actionLabel}</span>
            <span className="action-arrow" aria-hidden="true">
              <ArrowRight size={17} strokeWidth={2.1} />
            </span>
          </button>
        </div>

        {/* Yonderfield-inspired Clothesline Polaroid Sightseeing Gallery */}
        <div className="polaroid-showcase">
          <div className="polaroid-showcase__header">
            <p className="escapes-eyebrow">COLLECT MOMENTS · THAILAND &amp; VIETNAM</p>
            <h3 className="display-heading polaroid-showcase__title">
              Sightseeings, Shows <span className="heading-accent">&amp; Islands</span>
            </h3>
            <p className="polaroid-showcase__lead">
              Best sightseeing rates across Pattaya, Bangkok, Phuket, Krabi and Vietnam — pick any experience below to add it to your custom enquiry.
            </p>
          </div>

          {/* Continuous Polaroid clothesline strip */}
          <div className="clothesline-viewport" aria-label="Featured sightseeing gallery strip">
            <div className="clothesline-wire" aria-hidden="true" />
            <div className="clothesline-track">
              {[...CLOTHESLINE_HIGHLIGHTS, ...CLOTHESLINE_HIGHLIGHTS].map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectSightseeing(item.plannerValue, item.title)}
                  className={`polaroid-hang ${
                    idx % 2 === 0 ? 'polaroid-hang--tilt-left' : 'polaroid-hang--tilt-right'
                  }`}
                >
                  <span className="polaroid-clip" aria-hidden="true" />
                  <span className="polaroid-hang__img">
                    <img
                      src={SIGHT_PHOTO_MAP[item.photoKey]}
                      alt={`${item.title} in ${item.regionLabel}`}
                      width={720}
                      height={600}
                      loading="eager"
                    />
                  </span>
                  <span className="polaroid-hang__caption">
                    <span className="polaroid-hang__city">{item.regionLabel}</span>
                    <span className="polaroid-hang__name">{item.title}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Filterable Polaroid Gallery by City */}
          <div className="sight-filter-bar">
            <div
              className="filter-group sight-filter-group"
              role="group"
              aria-label="Filter sightseeings by city"
            >
              {SIGHTSEEING_REGIONS.map((reg) => {
                const isSelected = activeRegion === reg.id;
                return (
                  <button
                    key={reg.id}
                    type="button"
                    className={`filter-btn${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setActiveRegion(reg.id);
                      setShowAllSightseeings(false);
                    }}
                  >
                    {reg.label}
                  </button>
                );
              })}
            </div>
            <p className="destinations-count" aria-live="polite">
              {visibleSightseeings.length < filteredSightseeings.length
                ? `Showing ${visibleSightseeings.length} of ${filteredSightseeings.length} experiences`
                : `Showing all ${filteredSightseeings.length} experiences`}
            </p>
          </div>

          <div id="sightseeing-cards-grid" className="sight-grid">
            {visibleSightseeings.map((item, idx) => (
              <article
                key={item.id}
                className={`sight-polaroid interactive-card ${
                  idx % 3 === 0
                    ? 'sight-polaroid--tilt-a'
                    : idx % 3 === 1
                    ? 'sight-polaroid--tilt-b'
                    : 'sight-polaroid--tilt-c'
                }`}
              >
                <div className="sight-polaroid__img-wrap">
                  <img
                    src={SIGHT_PHOTO_MAP[item.photoKey]}
                    alt={`${item.title} (${item.regionLabel})`}
                    width={720}
                    height={600}
                    loading="lazy"
                  />
                </div>
                <div className="sight-polaroid__body">
                  <span className="sight-polaroid__region">{item.regionLabel}</span>
                  <h4 className="sight-polaroid__title">{item.title}</h4>
                  <button
                    type="button"
                    className="sight-polaroid__cta"
                    onClick={() => onSelectSightseeing(item.plannerValue, item.title)}
                  >
                    <Plus size={14} strokeWidth={2.4} aria-hidden="true" />
                    <span>Add to enquiry</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {hasMoreSightseeings && (
            <div className="sight-more-wrap">
              <button
                type="button"
                className="sight-more-btn"
                aria-expanded={showAllSightseeings}
                aria-controls="sightseeing-cards-grid"
                onClick={() => setShowAllSightseeings((prev) => !prev)}
              >
                {showAllSightseeings ? (
                  <>
                    <span>Show fewer sightseeings</span>
                    <ChevronUp size={17} strokeWidth={2.2} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>Show more ({remainingCount} more sightseeings)</span>
                    <ChevronDown size={17} strokeWidth={2.2} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
