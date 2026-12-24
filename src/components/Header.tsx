import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import vandanLogo from '../assets/vandan-holidays.webp';
import { NAV_ITEMS } from '../data/content';

interface HeaderProps {
  activeSection: string;
  onPlanClick: () => void;
}

export function Header({ activeSection, onPlanClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      firstDrawerLinkRef.current?.focus();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMenuOpen(false);
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [menuOpen]);

  const handlePlan = () => {
    setMenuOpen(false);
    onPlanClick();
  };

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a href="#home" className="site-logo">
          <img
            src={vandanLogo}
            alt="Vandan Holidays"
            width={373}
            height={218}
            className="site-logo__img"
            decoding="sync"
          />
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`site-nav__link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            onClick={handlePlan}
            className="btn-primary interactive-action site-header__cta-desktop"
          >
            <span>Plan my trip</span>
            <span className="btn-icon-badge btn-icon-badge--light" aria-hidden="true">
              <span className="action-arrow">
                <ArrowRight size={14} strokeWidth={2.3} />
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={handlePlan}
            className="btn-primary interactive-action site-header__cta-mobile"
          >
            <span>Plan trip</span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="mobile-drawer__backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav className="mobile-drawer__panel" aria-label="Mobile">
            <div className="mobile-drawer__top">
              <span className="mobile-drawer__title">Menu</span>
              <button
                type="button"
                className="menu-toggle"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={22} strokeWidth={2} />
              </button>
            </div>
            <ul className="mobile-drawer__list">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      ref={idx === 0 ? firstDrawerLinkRef : undefined}
                      href={item.href}
                      className={`mobile-drawer__link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={handlePlan}
              className="btn-primary interactive-action mobile-drawer__cta"
            >
              <span>Plan my trip</span>
              <span className="action-arrow" aria-hidden="true">
                <ArrowRight size={17} strokeWidth={2.2} />
              </span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
