import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HERO_CONTENT, HERO_SCENES } from '../data/content';
import heroKrabiLg from '../assets/photos/hero-krabi.webp';
import heroKrabiSm from '../assets/photos/hero-krabi-sm.webp';
import heroHoianLg from '../assets/photos/hero-hoian.webp';
import heroHoianSm from '../assets/photos/hero-hoian-sm.webp';

interface HeroProps {
  onPlanClick: () => void;
}

const SCENE_ASSETS = {
  krabi: {
    lg: heroKrabiLg,
    sm: heroKrabiSm,
  },
  hoian: {
    lg: heroHoianLg,
    sm: heroHoianSm,
  },
} as const;

export function Hero({ onPlanClick }: HeroProps) {
  const [activeSceneId, setActiveSceneId] = useState<'krabi' | 'hoian'>('krabi');
  const [preloadSecondScene, setPreloadSecondScene] = useState(false);
  const [secondSceneDecoded, setSecondSceneDecoded] = useState(false);
  const [routeAnimated, setRouteAnimated] = useState(false);

  // Load the second scene after first paint to prioritize the opening Krabi image.
  useEffect(() => {
    let cancelled = false;
    const triggerPreload = () => {
      if (cancelled) return;
      setPreloadSecondScene(true);
      const img = new Image();
      img.src = SCENE_ASSETS.hoian.lg;
      const markReady = () => {
        if (!cancelled) setSecondSceneDecoded(true);
      };
      if (typeof img.decode === 'function') {
        img.decode().then(markReady).catch(markReady);
      } else {
        img.onload = markReady;
      }
    };

    const timer = window.setTimeout(triggerPreload, 120);
    const routeTimer = window.setTimeout(() => setRouteAnimated(true), 60);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(routeTimer);
    };
  }, []);

  const currentScene = HERO_SCENES[activeSceneId];
  const alternateSceneId = activeSceneId === 'krabi' ? 'hoian' : 'krabi';
  const alternateScene = HERO_SCENES[alternateSceneId];
  const switchActionLabel = `View ${alternateScene.place}, ${alternateScene.country}`;

  const handleToggleScene = () => {
    if (alternateSceneId === 'hoian' && !secondSceneDecoded) {
      setPreloadSecondScene(true);
      const img = new Image();
      img.src = SCENE_ASSETS.hoian.lg;
      const commit = () => {
        setSecondSceneDecoded(true);
        setActiveSceneId('hoian');
      };
      if (typeof img.decode === 'function') {
        img.decode().then(commit).catch(commit);
      } else {
        img.onload = commit;
      }
      return;
    }
    setActiveSceneId(alternateSceneId);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-outer">
        <div className="hero-frame">
          <div className="hero-media" aria-hidden="true">
            <picture
              className={`hero-scene-layer${activeSceneId === 'krabi' ? ' is-active' : ''}`}
            >
              <source
                media="(max-width: 767px)"
                srcSet={SCENE_ASSETS.krabi.sm}
              />
              <img
                src={SCENE_ASSETS.krabi.lg}
                alt={HERO_SCENES.krabi.alt}
                width={1600}
                height={960}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="hero-scene-img hero-scene-img--krabi"
              />
            </picture>

            {preloadSecondScene && (
              <picture
                className={`hero-scene-layer${activeSceneId === 'hoian' ? ' is-active' : ''}`}
              >
                <source
                  media="(max-width: 767px)"
                  srcSet={SCENE_ASSETS.hoian.sm}
                />
                <img
                  src={SCENE_ASSETS.hoian.lg}
                  alt={HERO_SCENES.hoian.alt}
                  width={1600}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setSecondSceneDecoded(true)}
                  className="hero-scene-img hero-scene-img--hoian"
                />
              </picture>
            )}

            <div className="hero-scrim" />
          </div>

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-eyebrow reveal-line">
                {HERO_CONTENT.eyebrow}
              </p>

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

              {/* Mobile inline scene switcher */}
              <div className="hero-mobile-switcher">
                <button
                  type="button"
                  onClick={handleToggleScene}
                  className="hero-preview-btn hero-preview-btn--mobile"
                  aria-label={`${switchActionLabel}. Currently showing ${currentScene.place}, ${currentScene.country}.`}
                >
                  <img
                    src={SCENE_ASSETS[alternateSceneId].sm}
                    alt=""
                    width={96}
                    height={96}
                    className="hero-preview-btn__thumb"
                    aria-hidden="true"
                  />
                  <span className="hero-preview-btn__text">
                    {switchActionLabel}
                  </span>
                </button>
              </div>
            </div>

            {/* Desktop curved flight path + circular destination preview */}
            <div className="hero-right-stage">
              <svg
                className={`hero-flight-arc${routeAnimated ? ' is-drawn' : ''}`}
                viewBox="0 0 360 150"
                fill="none"
                aria-hidden="true"
              >
                <path
                  id="hero-flight-path"
                  className="hero-flight-arc__stroke"
                  d="M 14 134 C 110 124, 198 64, 294 34"
                />
                <g className="hero-flight-arc__plane">
                  <path
                    d="M -7 -1.5 L -1 -1.5 L 2 -7 L 4 -7 L 2.2 -1.5 L 6.5 -1.5 L 8 -3.8 L 9.4 -3.8 L 8.3 0 L 9.4 3.8 L 8 3.8 L 6.5 1.5 L 2.2 1.5 L 4 7 L 2 7 L -1 1.5 L -7 1.5 Z"
                    fill="#FFFFFF"
                  />
                </g>
              </svg>

              <div className="hero-scene-caption" aria-live="polite">
                <span className="hero-scene-caption__dot" aria-hidden="true" />
                <span>
                  {currentScene.place}, {currentScene.country}
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleScene}
                className="hero-preview-btn hero-preview-btn--desktop"
                aria-label={`${switchActionLabel}. Currently showing ${currentScene.place}, ${currentScene.country}.`}
              >
                <span className="hero-preview-btn__circle">
                  <img
                    src={SCENE_ASSETS[alternateSceneId].sm}
                    alt=""
                    width={184}
                    height={184}
                    className="hero-preview-btn__img"
                    aria-hidden="true"
                  />
                </span>
                <span className="hero-preview-btn__pill">
                  {switchActionLabel}
                </span>
              </button>
            </div>

            <a
              href="#destinations"
              className="hero-scroll-cue interactive-action"
              aria-label="Scroll to destinations"
            >
              <span className="action-arrow action-arrow--down" aria-hidden="true">
                <ArrowDown size={18} strokeWidth={2} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
