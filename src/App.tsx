import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TripPlanner } from './components/TripPlanner';
import { HighlightsStrip } from './components/HighlightsStrip';
import { Destinations } from './components/Destinations';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { JourneyCollage } from './components/JourneyCollage';
import { ClientReviews } from './components/ClientReviews';
import { Faqs } from './components/Faqs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import type { DestinationValue } from './data/content';
import { buildEnquirySummary, type PlannerState } from './utils/planner';

const SECTION_IDS = ['destinations', 'about', 'gallery', 'reviews', 'faqs', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [plannerState, setPlannerState] = useState<PlannerState>({
    destination: 'Help me choose',
    travelMonth: 'Flexible',
    travelDate: '',
    travellers: 2,
    travellerName: '',
  });
  const [isEnquiryPrepared, setIsEnquiryPrepared] = useState(false);
  const [preparedText, setPreparedText] = useState(() =>
    buildEnquirySummary({
      destination: 'Help me choose',
      travelMonth: 'Flexible',
      travelDate: '',
      travellers: 2,
      travellerName: '',
    })
  );
  const [hasManuallyEditedSummary, setHasManuallyEditedSummary] = useState(false);

  const destinationSelectRef = useRef<HTMLSelectElement>(null);
  const contactHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        } else if (window.scrollY < 320) {
          setActiveSection('');
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopCheck = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopCheck);
    };
  }, []);

  // Scroll-driven section entrance transitions (Yonderfield inspired)
  useEffect(() => {
    const stages = Array.from(document.querySelectorAll('.scroll-stage'));
    if (stages.length === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stages.forEach((el) => el.classList.add('is-inview'));
      return;
    }

    const stageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            stageObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
    );

    stages.forEach((el) => stageObserver.observe(el));
    return () => stageObserver.disconnect();
  }, []);

  const updatePlannerState = (patch: Partial<PlannerState>) => {
    setPlannerState((prev) => {
      const next = { ...prev, ...patch };
      if (!hasManuallyEditedSummary) {
        setPreparedText(buildEnquirySummary(next));
      }
      return next;
    });
  };

  const handleMonthChange = (travelMonth: string) => {
    if (travelMonth === 'Flexible') {
      updatePlannerState({ travelMonth, travelDate: '' });
    } else {
      updatePlannerState({ travelMonth });
    }
  };

  const handleDateChange = (travelDate: string, syncedMonth?: string) => {
    if (syncedMonth) {
      updatePlannerState({ travelDate, travelMonth: syncedMonth });
    } else {
      updatePlannerState({ travelDate });
    }
  };

  const scrollToPlannerAndFocus = () => {
    const planEl = document.getElementById('plan');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (planEl) {
      planEl.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
    window.setTimeout(
      () => {
        destinationSelectRef.current?.focus({ preventScroll: true });
      },
      reduced ? 10 : 320
    );
  };

  const scrollToContactAndFocus = () => {
    const contactEl = document.getElementById('contact');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    window.setTimeout(
      () => {
        contactHeadingRef.current?.focus({ preventScroll: true });
      },
      reduced ? 10 : 360
    );
  };

  const handleSelectDestinationFromPage = (destination: DestinationValue) => {
    updatePlannerState({ destination });
    scrollToPlannerAndFocus();
  };

  const handlePrepareEnquiry = () => {
    setPreparedText(buildEnquirySummary(plannerState));
    setHasManuallyEditedSummary(false);
    setIsEnquiryPrepared(true);
    scrollToContactAndFocus();
  };

  const handleEnquireHotel = (hotelNote: string) => {
    const nextState: PlannerState = { ...plannerState, destination: 'Thailand' };
    setPlannerState(nextState);
    setPreparedText(
      `${buildEnquirySummary(nextState)} Please include special contracted rates for ${hotelNote}.`
    );
    setHasManuallyEditedSummary(true);
    setIsEnquiryPrepared(true);
    scrollToContactAndFocus();
  };

  const handleSelectSightseeing = (
    destination: DestinationValue,
    attractionTitle: string
  ) => {
    const nextState: PlannerState = { ...plannerState, destination };
    setPlannerState(nextState);
    const base = buildEnquirySummary(nextState);
    setPreparedText(
      `${base} Please include sightseeing: ${attractionTitle}.`
    );
    setHasManuallyEditedSummary(true);
    setIsEnquiryPrepared(true);
    scrollToContactAndFocus();
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header
        activeSection={activeSection}
        onPlanClick={scrollToPlannerAndFocus}
      />

      <main id="main-content">
        <Hero onPlanClick={scrollToPlannerAndFocus} />

        <TripPlanner
          plannerState={plannerState}
          onChangeDestination={(destination) => updatePlannerState({ destination })}
          onChangeMonth={handleMonthChange}
          onChangeDate={handleDateChange}
          onChangeTravellers={(travellers) => updatePlannerState({ travellers })}
          onPrepareEnquiry={handlePrepareEnquiry}
          destinationSelectRef={destinationSelectRef}
        />

        <HighlightsStrip onSelectDestination={handleSelectDestinationFromPage} />

        <Destinations onSelectDestination={handleSelectDestinationFromPage} />

        <About onEnquireHotel={handleEnquireHotel} />

        <Gallery
          onPlanGujarat={handleSelectDestinationFromPage}
          onSelectSightseeing={handleSelectSightseeing}
        />

        <JourneyCollage onPlanClick={scrollToPlannerAndFocus} />

        <ClientReviews />

        <Faqs />

        <Contact
          plannerState={plannerState}
          isEnquiryPrepared={isEnquiryPrepared}
          preparedText={preparedText}
          onChangeDestination={(destination) => updatePlannerState({ destination })}
          onChangeMonth={handleMonthChange}
          onChangeDate={handleDateChange}
          onChangeTravellers={(travellers) => updatePlannerState({ travellers })}
          onChangeTravellerName={(travellerName) =>
            updatePlannerState({ travellerName })
          }
          onUpdatePreparedText={(text) => {
            setHasManuallyEditedSummary(true);
            setPreparedText(text);
          }}
          onEditTrip={scrollToPlannerAndFocus}
          contactHeadingRef={contactHeadingRef}
        />
      </main>

      <Footer onSelectDestination={handleSelectDestinationFromPage} />
    </>
  );
}

export default App;
