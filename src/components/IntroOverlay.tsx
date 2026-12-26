import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';

export const INTRO_STORAGE_KEY = 'vandan_intro_seen_v1';

export function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return true;

  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }

    const navEntries = window.performance?.getEntriesByType?.('navigation') as
      | PerformanceNavigationTiming[]
      | undefined;
    const navType = navEntries?.[0]?.type;
    if (navType === 'reload' || navType === 'back_forward') {
      return true;
    }

    const hash = window.location.hash;
    if (hash && hash !== '#home' && hash !== '#top') {
      return true;
    }

    if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') {
      return true;
    }

    // Fail open if storage write fails in restricted browsing modes
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    return false;
  } catch {
    return true;
  }
}

interface IntroOverlayProps {
  onFinish: (manualSkip: boolean) => void;
}

export function IntroOverlay({ onFinish }: IntroOverlayProps) {
  const [exiting, setExiting] = useState(false);
  const finishedRef = useRef(false);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  const dismiss = useCallback(
    (manualSkip: boolean) => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      try {
        window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch {
        // Storage unavailable; still dismiss cleanly
      }

      setExiting(true);
      const exitDuration = manualSkip ? 180 : 350;
      window.setTimeout(() => {
        onFinish(manualSkip);
      }, exitDuration);
    },
    [onFinish]
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Keep keyboard access centered on the Skip intro control cleanly
    skipBtnRef.current?.focus({ preventScroll: true });

    const startExitTimer = window.setTimeout(() => {
      if (!finishedRef.current) {
        dismiss(false);
      }
    }, 1450);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismiss(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(startExitTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [dismiss]);

  return (
    <div
      className={`intro-overlay${exiting ? ' is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Vandan Holidays introduction"
    >
      <div className="intro-overlay__top">
        <button
          ref={skipBtnRef}
          type="button"
          className="intro-overlay__skip"
          onClick={() => dismiss(true)}
        >
          <span>Skip intro</span>
          <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>

      <div className="intro-overlay__center">
        <p className="intro-overlay__brand display-heading">
          <span className="intro-overlay__brand-word">Vandan</span>{' '}
          <span className="intro-overlay__brand-word">Holidays</span>
        </p>
        <p className="intro-overlay__tagline">{CONTACT_CONFIG.tagline}</p>
      </div>

      <div className="intro-overlay__skyline" aria-hidden="true">
        <svg
          className="intro-overlay__svg"
          viewBox="0 0 1200 180"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            className="intro-overlay__wave-bg"
            d="M 40 144 Q 420 172 780 96 T 1160 36"
            stroke="#CDEEFF"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            className="intro-overlay__arc"
            d="M 80 132 C 340 154, 680 112, 1086 38"
            stroke="#0968B4"
            strokeWidth="2.4"
            strokeDasharray="7 8"
            strokeLinecap="round"
          />
          <g className="intro-overlay__plane">
            <animateMotion
              dur="1.25s"
              begin="0.1s"
              fill="freeze"
              rotate="auto"
              path="M 80 132 C 340 154, 680 112, 1086 38"
            />
            <path
              d="M -11 -4.5 L 11 0 L -11 4.5 L -6.5 0 Z"
              fill="#082D55"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
