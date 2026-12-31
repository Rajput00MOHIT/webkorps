'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Shared GSAP word-by-word blur reveal + cursor slide-in animation hook
 * for landing page Hero sections (Services, Industries, Technologies, Insights).
 */
export function useHeroWordReveal() {
  const heroRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const cursorWrapRef = useRef<HTMLSpanElement>(null);
  const cursorSvgRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([badgeRef.current, wordsRef.current, subtitleRef.current].filter(Boolean), {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
        });
        if (cursorSvgRef.current) {
          gsap.set(cursorSvgRef.current, { opacity: 1, x: 0 });
        }
        return;
      }

      if (badgeRef.current) gsap.set(badgeRef.current, { opacity: 0, y: 10 });
      if (wordsRef.current.length > 0) {
        gsap.set(wordsRef.current, { opacity: 0, y: 10, filter: 'blur(6px)' });
      }
      if (subtitleRef.current) {
        gsap.set(subtitleRef.current, { opacity: 0, y: 10, filter: 'blur(6px)' });
      }

      let cursorStartX = 600;
      if (cursorWrapRef.current) {
        const wrapRect = cursorWrapRef.current.getBoundingClientRect();
        cursorStartX = Math.max(window.innerWidth - wrapRect.left + 80, 500);
      }
      if (cursorSvgRef.current) {
        gsap.set(cursorSvgRef.current, { x: cursorStartX, opacity: 0 });
      }

      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      if (badgeRef.current) {
        tl.to(badgeRef.current, { opacity: 1, y: 0, duration: 0.45 });
      }

      if (wordsRef.current.length > 0) {
        tl.to(
          wordsRef.current,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.55,
            stagger: 0.045,
            ease: 'power2.out',
          },
          '-=0.2'
        );
      }

      if (cursorSvgRef.current) {
        tl.to(
          cursorSvgRef.current,
          {
            x: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.35
        );
      }

      if (subtitleRef.current) {
        tl.to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.65,
            ease: 'power2.out',
          },
          '-=0.3'
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const addWordRef = (el: HTMLSpanElement | null) => {
    if (el && !wordsRef.current.includes(el)) {
      wordsRef.current.push(el);
    }
  };

  return {
    heroRef,
    badgeRef,
    cursorWrapRef,
    cursorSvgRef,
    subtitleRef,
    addWordRef,
  };
}
