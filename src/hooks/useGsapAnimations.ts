import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates GSAP entrance staggers, ScrollTrigger section reveals,
 * and gentle parallax depth while respecting prefers-reduced-motion.
 */
export function useGsapAnimations(filterKey: string) {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Hero & Quick Trip Planner entrance choreography
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.hero-postcard', {
          y: 26,
          opacity: 0,
          rotation: 8,
          duration: 0.72,
          clearProps: 'transform,opacity',
        })
        .from(
          '.hero-circle-chip',
          {
            y: 14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.hero-deck-card',
          {
            y: 18,
            opacity: 0,
            duration: 0.5,
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        .from(
          '.planner-panel',
          {
            y: 24,
            opacity: 0,
            duration: 0.65,
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        );

      const animateSectionStagger = (
        triggerSelector: string,
        targetsSelector: string,
        options: { y?: number; stagger?: number; duration?: number } = {}
      ) => {
        const trigger = document.querySelector(triggerSelector);
        const targets = gsap.utils.toArray<HTMLElement>(targetsSelector);
        if (!trigger || targets.length === 0) return;

        gsap.from(targets, {
          y: options.y ?? 26,
          opacity: 0,
          duration: options.duration ?? 0.68,
          stagger: options.stagger ?? 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger,
            start: 'top 88%',
            once: true,
          },
        });
      };

      // 2. Destination Groups (International & Explore Gujarat + Domestic)
      animateSectionStagger(
        '#intl-group',
        '#intl-group .dest-editorial, #intl-group .dest-secondary',
        { y: 28, stagger: 0.1 }
      );
      animateSectionStagger(
        '#domestic-group',
        '#dest-gujarat, .gujarat-highlight-card, #domestic-group .escape-card',
        { y: 26, stagger: 0.07 }
      );

      // 3. Travel Styles section
      animateSectionStagger(
        '#services',
        '#services .travel-style-lead, #services .travel-style-card',
        { y: 22, stagger: 0.06 }
      );

      // 4. Signature Sightseeings
      animateSectionStagger('#gallery', '#gallery .featured-sight-grid .sight-card', {
        y: 28,
        stagger: 0.11,
      });

      // 5. About parallax + services + LK Miracle Suite spotlight + 3 steps
      const aboutMain = document.querySelector('.about-media__main');
      const aboutDetail = document.querySelector('.about-media__detail');
      if (aboutMain && aboutDetail) {
        gsap.to(aboutMain, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
        gsap.to(aboutDetail, {
          y: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }

      animateSectionStagger(
        '#about',
        '#about .agency-service-item, #about .hotel-spotlight, #about .about-step',
        { y: 24, stagger: 0.09 }
      );

      // 6. Customer Feedbacks
      animateSectionStagger('#reviews', '#reviews .story-card', {
        y: 28,
        stagger: 0.12,
      });

      // 7. FAQs & Contact
      animateSectionStagger('#faqs', '#faqs .faq-item', {
        y: 18,
        stagger: 0.06,
      });

      animateSectionStagger('#contact', '#contact .contact-details, #contact .summary-card', {
        y: 26,
        stagger: 0.12,
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Re-sync ScrollTrigger coordinates whenever destination filter changes page height
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, [filterKey]);
}
