import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { GALLERY_CONTENT, type DestinationValue } from '../data/content';
import galleryRann from '../assets/photos/gallery-rann.webp';
import galleryTextiles from '../assets/photos/gallery-textiles.webp';
import galleryDwarka from '../assets/photos/gallery-dwarka.webp';

interface GalleryProps {
  onPlanGujarat: (dest: DestinationValue) => void;
}

export function Gallery({ onPlanGujarat }: GalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isStaticLayout, setIsStaticLayout] = useState(false);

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

      // Expand as the stage centre travels from 85% down to 48% of viewport height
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

  return (
    <section
      id="gallery"
      className="gallery-section"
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
      </div>
    </section>
  );
}
