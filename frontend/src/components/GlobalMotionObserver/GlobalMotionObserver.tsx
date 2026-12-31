'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * GlobalMotionObserver ensures consistent, accessible entrance animations
 * for main hero headings (h1) and scroll-reveal animations for page sections
 * across all routes without duplicating IntersectionObserver boilerplate.
 */
export const GlobalMotionObserver: React.FC = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // 1. Animate hero h1 headings that don't already have their own CSS keyframe animation
    const headings = document.querySelectorAll<HTMLElement>('main h1');
    headings.forEach((h1) => {
      if (!h1.classList.contains('wk-hero__title')) {
        h1.classList.remove('wk-hero-heading-in');
        // Force reflow so route transitions replay cleanly
        void h1.offsetWidth;
        h1.classList.add('wk-hero-heading-in');
      }
    });

    // 2. Scroll-reveal sections across the page (skipping the above-the-fold hero section)
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section'));
    const revealTargets: HTMLElement[] = [];

    sections.forEach((section, index) => {
      if (index === 0) return;
      if (
        section.classList.contains('wk-capabilities') ||
        section.classList.contains('wk-outcomes') ||
        section.classList.contains('wk-challenge') ||
        section.classList.contains('is-visible')
      ) {
        return;
      }

      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        section.classList.add('wk-section-reveal', 'is-revealed');
      } else {
        section.classList.add('wk-section-reveal');
        revealTargets.push(section);
      }
    });

    if (revealTargets.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealTargets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
};
