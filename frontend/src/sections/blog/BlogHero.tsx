'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import heroElementImg from '../../assets/insights/Hero_element.png';
import { getImgSrc } from '../../utils/image';
import { HeroBackground } from '../../components/HeroBackground';
import '../insights/InsightsHero/InsightsHero.css';

export const BlogHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const cursorWrapRef = useRef<HTMLSpanElement>(null);
  const cursorSvgRef = useRef<SVGSVGElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([badgeRef.current, wordsRef.current, subtitleRef.current], {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
        });
        if (cursorSvgRef.current) {
          gsap.set(cursorSvgRef.current, { opacity: 1, x: 0 });
        }
        return;
      }

      gsap.set(badgeRef.current, { opacity: 0, y: 10 });
      gsap.set(wordsRef.current, {
        opacity: 0,
        y: 10,
        filter: 'blur(6px)',
      });
      gsap.set(subtitleRef.current, {
        opacity: 0,
        y: 10,
        filter: 'blur(6px)',
      });

      let cursorStartX = 600;
      if (cursorWrapRef.current) {
        const wrapRect = cursorWrapRef.current.getBoundingClientRect();
        cursorStartX = Math.max(window.innerWidth - wrapRect.left + 80, 500);
      }
      if (cursorSvgRef.current) {
        gsap.set(cursorSvgRef.current, {
          x: cursorStartX,
          opacity: 0,
        });
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
      });

      tl.to(badgeRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.45,
      });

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

      if (cursorSvgRef.current) {
        tl.to(
          cursorSvgRef.current,
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
          },
          '-=0.3'
        );
      }

      tl.to(
        subtitleRef.current,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.55,
        },
        '-=0.45'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const addWordRef = (el: HTMLSpanElement | null) => {
    if (el && !wordsRef.current.includes(el)) {
      wordsRef.current.push(el);
    }
  };

  return (
    <section
      ref={heroRef}
      className="wk-insights-hero"
      aria-labelledby="blog-hero-heading"
    >
      <HeroBackground />

      <div className="site-container wk-insights-hero__container">
        <div ref={badgeRef} className="wk-insights-hero__badge-wrapper">
          <span className="wk-insights-hero__badge">Blog</span>
        </div>

        <h1 id="blog-hero-heading" className="wk-insights-hero__title">
          <span className="wk-insights-hero__title-line">
            <span ref={addWordRef}>Engineering</span>{' '}
            <span ref={addWordRef}>Guides</span>{' '}
            <span ref={addWordRef}>&amp;</span>
          </span>

          <span className="wk-insights-hero__title-line wk-insights-hero__title-line--second">
            <span ref={addWordRef} className="wk-insights-hero__element-img-wrap" aria-hidden="true">
              <img
                src={getImgSrc(heroElementImg)}
                alt=""
                className="wk-insights-hero__element-img"
                width={64}
                height={64}
                loading="eager"
              />
            </span>
            <span ref={addWordRef}>Digital</span>{' '}
            <span ref={addWordRef} className="wk-insights-hero__insights-word">
              Perspectives
              <span ref={cursorWrapRef} className="wk-insights-hero__cursor-wrap" aria-hidden="true">
                <svg
                  ref={cursorSvgRef}
                  viewBox="0 0 70 73"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="wk-insights-hero__cursor-svg"
                >
                  <circle cx="19" cy="19" r="19" fill="black" />
                  <g filter="url(#filter0_d_blog_cursor)">
                    <path
                      d="M31.1231 62.5755L22.7611 22.9035C22.593 22.1059 23.3985 21.453 24.1439 21.7826L62.3686 38.6819C63.2209 39.0587 63.14 40.2937 62.2458 40.556L42.7065 46.2882C42.4575 46.3612 42.2466 46.5282 42.1184 46.7539L32.9712 62.863C32.5165 63.6637 31.313 63.4764 31.1231 62.5755Z"
                      fill="black"
                      strokeWidth="3"
                      stroke="white"
                    />
                  </g>
                  <defs>
                    <filter
                      id="filter0_d_blog_cursor"
                      x="17.2373"
                      y="20.1923"
                      width="51.2275"
                      height="52.6781"
                      filterUnits="userSpaceOnUse"
                      colorInterpolationFilters="sRGB"
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                      />
                      <feOffset dy="4" />
                      <feGaussianBlur stdDeviation="2" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                      />
                      <feBlend
                        mode="normal"
                        in2="BackgroundImageFix"
                        result="effect1_dropShadow_blog"
                      />
                      <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="effect1_dropShadow_blog"
                        result="shape"
                      />
                    </filter>
                  </defs>
                </svg>
              </span>
            </span>
          </span>
        </h1>

        <p ref={subtitleRef} className="wk-insights-hero__subtitle">
          Practical articles on AI systems, cloud modernization, enterprise software, and product engineering from our teams.
        </p>
      </div>
    </section>
  );
};
