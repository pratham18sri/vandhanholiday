import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';
import {
  HERO_CONTENT,
  HERO_SCENES,
  HERO_SCENE_ORDER,
  type HeroSceneId,
} from '../data/content';
import heroKrabiLg from '../assets/photos/hero-krabi.webp';
import heroKrabiSm from '../assets/photos/hero-krabi-sm.webp';
import heroHoianLg from '../assets/photos/hero-hoian.webp';
import heroHoianSm from '../assets/photos/hero-hoian-sm.webp';
import sightPattaya from '../assets/photos/sight-pattaya.webp';
import galleryRann from '../assets/photos/gallery-rann.webp';

interface HeroProps {
  onPlanClick: () => void;
}

const SCENE_ASSETS: Record<HeroSceneId, { lg: string; sm: string }> = {
  krabi: { lg: heroKrabiLg, sm: heroKrabiSm },
  hoian: { lg: heroHoianLg, sm: heroHoianSm },
  pattaya: { lg: sightPattaya, sm: sightPattaya },
  gujarat: { lg: galleryRann, sm: galleryRann },
};

export function Hero({ onPlanClick }: HeroProps) {
  const [activeSceneId, setActiveSceneId] = useState<HeroSceneId>('krabi');
  const [preloadOthers, setPreloadOthers] = useState(false);
  const [routeAnimated, setRouteAnimated] = useState(false);
  const heroFrameRef = useRef<HTMLDivElement>(null);
  const manualLockScrollYRef = useRef<number | null>(null);

  // Load secondary scenes after first paint so the opening Krabi image renders immediately.
  useEffect(() => {
    const timer = window.setTimeout(() => setPreloadOthers(true), 120);
    const routeTimer = window.setTimeout(() => setRouteAnimated(true), 60);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(routeTimer);
    };
  }, []);

  // Auto-change hero destination scene smoothly as the visitor scrolls down.
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    let rafId = 0;

    const syncSceneToScroll = () => {
      rafId = 0;
      const y = window.scrollY;

      if (manualLockScrollYRef.current !== null) {
        if (Math.abs(y - manualLockScrollYRef.current) < 40) {
          return;
        }
        manualLockScrollYRef.current = null;
      }

      const heroHeight = heroFrameRef.current?.offsetHeight ?? 620;
      const step = Math.max(55, Math.min(95, Math.round(heroHeight * 0.14)));
      const sceneIndex = Math.min(
        HERO_SCENE_ORDER.length - 1,
        Math.max(0, Math.floor(y / step))
      );
      const nextSceneId = HERO_SCENE_ORDER[sceneIndex];

      setActiveSceneId((prev) => (prev === nextSceneId ? prev : nextSceneId));
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncSceneToScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleManualSceneSelect = (sceneId: HeroSceneId) => {
    manualLockScrollYRef.current = window.scrollY;
    setActiveSceneId(sceneId);
  };

  const currentScene = HERO_SCENES[activeSceneId];

  return (
    <section id="home" className="hero-section">
      <div className="hero-outer">
        <div ref={heroFrameRef} className="hero-frame">
          <div className="hero-media" aria-hidden="true">
            {HERO_SCENE_ORDER.map((sceneId) => {
              if (sceneId !== 'krabi' && sceneId !== activeSceneId && !preloadOthers) {
                return null;
              }
              const scene = HERO_SCENES[sceneId];
              const assets = SCENE_ASSETS[sceneId];
              const isActive = activeSceneId === sceneId;
              return (
                <picture
                  key={sceneId}
                  className={`hero-scene-layer${isActive ? ' is-active' : ''}`}
                >
                  <source media="(max-width: 767px)" srcSet={assets.sm} />
                  <img
                    src={assets.lg}
                    alt={scene.alt}
                    width={1600}
                    height={960}
                    loading={sceneId === 'krabi' ? 'eager' : 'lazy'}
                    decoding={sceneId === 'krabi' ? 'sync' : 'async'}
                    fetchPriority={sceneId === 'krabi' ? 'high' : 'auto'}
                    className="hero-scene-img"
                  />
                </picture>
              );
            })}

            <div className="hero-scrim" />
          </div>

          <div className="hero-inner hero-inner--yonder">
            <div className="hero-top-row">
              <div className="hero-copy">
                <div className="hero-brand-lockup reveal-line">
                  <p className="hero-brand-name display-heading">
                    {HERO_CONTENT.brandName}
                  </p>
                  <p className="hero-brand-location">{HERO_CONTENT.location}</p>
                </div>

                <h1 className="display-heading hero-title">
                  <span className="hero-title__line reveal-line reveal-line--delay-1">
                    {HERO_CONTENT.headlineLine1}
                  </span>
                  <span className="hero-title__line hero-title__line--sky reveal-line reveal-line--delay-2">
                    {HERO_CONTENT.headlineLine2}
                  </span>
                </h1>

                <p className="hero-supporting reveal-line reveal-line--delay-3">
                  {HERO_CONTENT.supportingCopy}
                </p>

                <div className="hero-actions reveal-line reveal-line--delay-3">
                  <button
                    type="button"
                    onClick={onPlanClick}
                    className="btn-hero-primary interactive-action"
                  >
                    <span>{HERO_CONTENT.primaryAction}</span>
                    <span className="btn-icon-badge btn-icon-badge--navy" aria-hidden="true">
                      <span className="action-arrow">
                        <ArrowRight size={15} strokeWidth={2.3} />
                      </span>
                    </span>
                  </button>

                  <a
                    href="#destinations"
                    className="btn-hero-secondary interactive-action"
                  >
                    <span>{HERO_CONTENT.secondaryAction}</span>
                    <span className="btn-icon-badge btn-icon-badge--light" aria-hidden="true">
                      <span className="action-arrow action-arrow--down">
                        <ArrowDown size={15} strokeWidth={2.3} />
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Stage: Yonderfield Postcard + Multi-Country Circular Switcher + Flight Arc */}
              <div className="hero-right-stage hero-right-stage--rich">
                <svg
                  className={`hero-flight-arc${routeAnimated ? ' is-drawn' : ''}`}
                  viewBox="0 0 360 120"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    id="hero-flight-path"
                    className="hero-flight-arc__stroke"
                    d="M 10 105 C 105 95, 195 45, 292 22"
                  />
                  <g className="hero-flight-arc__plane">
                    <path
                      d="M -7 -1.5 L -1 -1.5 L 2 -7 L 4 -7 L 2.2 -1.5 L 6.5 -1.5 L 8 -3.8 L 9.4 -3.8 L 8.3 0 L 9.4 3.8 L 8 3.8 L 6.5 1.5 L 2.2 1.5 L 4 7 L 2 7 L -1 1.5 L -7 1.5 Z"
                      fill="#FFFFFF"
                    />
                  </g>
                </svg>

                {/* Postcard card inspired by Yonderfield */}
                <div className="hero-postcard" aria-live="polite">
                  <div key={activeSceneId} className="hero-postcard__body">
                    <div className="hero-postcard__top">
                      <span className="hero-postcard__label">
                        POSTCARD FROM · NO. {currentScene.indexLabel}
                      </span>
                      <span className="hero-postcard__stamp" aria-hidden="true">
                        <Compass size={14} strokeWidth={2} />
                      </span>
                    </div>
                    <div className="hero-postcard__photo">
                      <img
                        src={SCENE_ASSETS[activeSceneId].sm}
                        alt=""
                        width={320}
                        height={190}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="hero-postcard__place">
                      {currentScene.place}, {currentScene.country}
                    </p>
                    <p className="hero-postcard__coords">{currentScene.coords}</p>
                  </div>
                </div>

                {/* Multi-destination circular preview strip (requested in client screenshot) */}
                <div
                  className="hero-circles-row"
                  role="group"
                  aria-label="Preview destinations in hero"
                >
                  {HERO_SCENE_ORDER.map((sceneId) => {
                    const scene = HERO_SCENES[sceneId];
                    const isActive = activeSceneId === sceneId;
                    return (
                      <button
                        key={sceneId}
                        type="button"
                        onClick={() => handleManualSceneSelect(sceneId)}
                        className={`hero-circle-chip${isActive ? ' is-active' : ''}`}
                        aria-pressed={isActive}
                        aria-label={`View ${scene.place}, ${scene.country}`}
                        title={`${scene.place}, ${scene.country}`}
                      >
                        <span className="hero-circle-chip__ring">
                          <img
                            src={SCENE_ASSETS[sceneId].sm}
                            alt=""
                            width={88}
                            height={88}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="hero-circle-chip__name">{scene.place}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Yonderfield-style 01..04 Destination Switcher Cards along Hero Bottom */}
            <div className="hero-deck-wrap">
              <div className="hero-deck" role="group" aria-label="Switch hero destination scene">
                {HERO_SCENE_ORDER.map((sceneId) => {
                  const scene = HERO_SCENES[sceneId];
                  const isActive = activeSceneId === sceneId;
                  return (
                    <button
                      key={sceneId}
                      type="button"
                      onClick={() => handleManualSceneSelect(sceneId)}
                      className={`hero-deck-card${isActive ? ' is-active' : ''}`}
                      aria-pressed={isActive}
                    >
                      <span className="hero-deck-card__thumb" aria-hidden="true">
                        <img
                          src={SCENE_ASSETS[sceneId].sm}
                          alt=""
                          width={120}
                          height={84}
                        />
                      </span>
                      <span className="hero-deck-card__meta">
                        <span className="hero-deck-card__num">
                          {scene.indexLabel} / {isActive ? 'EXPLORING' : 'DISCOVER'}
                        </span>
                        <span className="hero-deck-card__title">
                          {scene.place}
                        </span>
                        <span className="hero-deck-card__sub">
                          {scene.country}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
