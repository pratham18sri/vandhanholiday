import { useCallback, useEffect, useRef, useState } from 'react';
import { IntroOverlay, shouldSkipIntroOnLoad } from './components/IntroOverlay';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TripPlanner } from './components/TripPlanner';
import { Destinations } from './components/Destinations';
import { TravelStyles } from './components/TravelStyles';
import { Gallery } from './components/Gallery';
import { About } from './components/About';
import { ClientReviews } from './components/ClientReviews';
import { Faqs } from './components/Faqs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import {
  SIGHTSEEING_GALLERY,
  type DestinationCategory,
  type DestinationFilter,
  type DestinationValue,
  type SightseeingItem,
  type TourTypeLabel,
} from './data/content';
import { buildEnquirySummary, type PlannerState } from './utils/planner';
import { useGsapAnimations } from './hooks/useGsapAnimations';

const SECTION_IDS = ['destinations', 'services', 'gallery', 'about', 'reviews', 'faqs', 'contact'];

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroOnLoad());
  const [activeSection, setActiveSection] = useState<string>('');
  const [destinationFilter, setDestinationFilter] = useState<DestinationFilter>('all');
  const [selectedSightseeingIds, setSelectedSightseeingIds] = useState<string[]>([]);

  useGsapAnimations(destinationFilter);

  const pageShellRef = useRef<HTMLDivElement>(null);
  const skipLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = pageShellRef.current;
    if (!el) return;
    if (showIntro) {
      el.setAttribute('inert', '');
    } else {
      el.removeAttribute('inert');
    }
  }, [showIntro]);

  const handleIntroFinish = useCallback((manualSkip: boolean) => {
    setShowIntro(false);
    if (manualSkip) {
      window.requestAnimationFrame(() => {
        skipLinkRef.current?.focus({ preventScroll: true });
      });
    }
  }, []);

  const [plannerState, setPlannerState] = useState<PlannerState>({
    destination: 'Help me choose',
    travelMonth: 'Flexible',
    travelDate: '',
    travellers: 2,
    travellerName: '',
    tourType: 'Customised Tours',
    selectedAttractions: [],
  });
  const [isEnquiryPrepared, setIsEnquiryPrepared] = useState(false);
  const [preparedText, setPreparedText] = useState(() =>
    buildEnquirySummary({
      destination: 'Help me choose',
      travelMonth: 'Flexible',
      travelDate: '',
      travellers: 2,
      travellerName: '',
      tourType: 'Customised Tours',
      selectedAttractions: [],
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

  const updatePlannerState = (patch: Partial<PlannerState>, forceSyncSummary = false) => {
    setPlannerState((prev) => {
      const next = { ...prev, ...patch };
      if (!hasManuallyEditedSummary || forceSyncSummary) {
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

  const handleSelectDestinationFromPage = (
    destination: DestinationValue,
    focusPlace?: string
  ) => {
    updatePlannerState(
      {
        destination,
        focusPlace: focusPlace ?? undefined,
      },
      true
    );
    scrollToPlannerAndFocus();
  };

  const handleSelectFooterDestination = (
    destination: DestinationValue,
    category: DestinationCategory,
    anchorId: string
  ) => {
    setDestinationFilter(category);
    updatePlannerState({ destination, focusPlace: undefined }, true);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      const target = document.getElementById(anchorId) ?? document.getElementById('destinations');
      if (target) {
        target.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    }, 60);
  };

  const handlePrepareEnquiry = () => {
    setPreparedText(buildEnquirySummary(plannerState));
    setHasManuallyEditedSummary(false);
    setIsEnquiryPrepared(true);
    scrollToContactAndFocus();
  };

  const handleEnquireHotel = (hotelNote: string) => {
    setHasManuallyEditedSummary(false);
    setIsEnquiryPrepared(true);
    updatePlannerState(
      {
        destination: 'Thailand',
        focusPlace: undefined,
        hotelStay: hotelNote,
      },
      true
    );
    scrollToContactAndFocus();
  };

  const syncSelectedSightseeings = (nextIds: string[], latestDest?: DestinationValue) => {
    setSelectedSightseeingIds(nextIds);
    const attractionLabels = nextIds
      .map((id) => SIGHTSEEING_GALLERY.find((s) => s.id === id))
      .filter((s): s is SightseeingItem => Boolean(s))
      .map((s) => (s.bookingLabel ? `${s.displayTitle} (${s.bookingLabel})` : s.displayTitle));

    setHasManuallyEditedSummary(false);
    setPlannerState((prev) => {
      const nextDest =
        prev.destination === 'Help me choose' && latestDest
          ? latestDest
          : prev.destination;
      const next: PlannerState = {
        ...prev,
        destination: nextDest,
        selectedAttractions: attractionLabels,
      };
      setPreparedText(buildEnquirySummary(next));
      return next;
    });
  };

  const handleToggleSightseeing = (item: SightseeingItem) => {
    const exists = selectedSightseeingIds.includes(item.id);
    const nextIds = exists
      ? selectedSightseeingIds.filter((id) => id !== item.id)
      : [...selectedSightseeingIds, item.id];
    syncSelectedSightseeings(nextIds, exists ? undefined : item.plannerValue);
  };

  const handleRemoveSightseeing = (id: string) => {
    const nextIds = selectedSightseeingIds.filter((existing) => existing !== id);
    syncSelectedSightseeings(nextIds);
  };

  const handleChangeTourType = (tourType: TourTypeLabel) => {
    setHasManuallyEditedSummary(false);
    updatePlannerState({ tourType }, true);
  };

  const selectedSightseeingsList = selectedSightseeingIds
    .map((id) => SIGHTSEEING_GALLERY.find((s) => s.id === id))
    .filter((s): s is SightseeingItem => Boolean(s));

  return (
    <>
      {showIntro && <IntroOverlay onFinish={handleIntroFinish} />}

      <div ref={pageShellRef} className="page-shell">
        <a ref={skipLinkRef} href="#main-content" className="skip-link">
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
          onChangeDestination={(destination) =>
            updatePlannerState({ destination, focusPlace: undefined })
          }
          onChangeMonth={handleMonthChange}
          onChangeDate={handleDateChange}
          onChangeTravellers={(travellers) => updatePlannerState({ travellers })}
          onPrepareEnquiry={handlePrepareEnquiry}
          destinationSelectRef={destinationSelectRef}
        />

        <Destinations
          filter={destinationFilter}
          onChangeFilter={setDestinationFilter}
          onSelectDestination={handleSelectDestinationFromPage}
          onEnquireHotel={handleEnquireHotel}
        />

        <TravelStyles
          selectedTourType={plannerState.tourType}
          onSelectTourType={handleChangeTourType}
          onPlanClick={scrollToPlannerAndFocus}
        />

        <Gallery
          selectedSightseeingIds={selectedSightseeingIds}
          onToggleSightseeing={handleToggleSightseeing}
          onRemoveSightseeing={handleRemoveSightseeing}
          onReviewEnquiry={() => {
            setIsEnquiryPrepared(true);
            scrollToContactAndFocus();
          }}
        />

        <About onEnquireHotel={handleEnquireHotel} />

        <ClientReviews onSelectDestination={handleSelectDestinationFromPage} />

        <Faqs />

        <Contact
          plannerState={plannerState}
          selectedSightseeings={selectedSightseeingsList}
          isEnquiryPrepared={isEnquiryPrepared}
          preparedText={preparedText}
          onChangeDestination={(destination) =>
            updatePlannerState({ destination, focusPlace: undefined })
          }
          onChangeMonth={handleMonthChange}
          onChangeDate={handleDateChange}
          onChangeTravellers={(travellers) => updatePlannerState({ travellers })}
          onChangeTourType={handleChangeTourType}
          onChangeTravellerName={(travellerName) =>
            updatePlannerState({ travellerName })
          }
          onRemoveSightseeing={handleRemoveSightseeing}
          onClearHotelStay={() => {
            setHasManuallyEditedSummary(false);
            updatePlannerState({ hotelStay: undefined }, true);
          }}
          onUpdatePreparedText={(text) => {
            setHasManuallyEditedSummary(true);
            setPreparedText(text);
          }}
          onEditTrip={scrollToPlannerAndFocus}
          contactHeadingRef={contactHeadingRef}
        />
      </main>

      <Footer onSelectFooterDestination={handleSelectFooterDestination} />
      </div>
    </>
  );
}

export default App;
