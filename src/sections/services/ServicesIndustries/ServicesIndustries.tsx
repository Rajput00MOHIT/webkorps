'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ServicesIndustries.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface IndustryCardItem {
  id: string;
  titlePart1: string;
  titlePart2?: string;
  description: string;
}

const INDUSTRIES_DATA: IndustryCardItem[] = [
  {
    id: 'logistics-supply-chain',
    titlePart1: 'Logistics &',
    titlePart2: 'Supply Chain',
    description:
      'Streamline supply chain operations with real-time tracking, connected systems, and smarter workflow management.',
  },
  {
    id: 'healthcare',
    titlePart1: 'Healthcare',
    description:
      'Improve care delivery and operational efficiency with digital healthcare solutions that support better patient experiences and data management.',
  },
  {
    id: 'banking-finance',
    titlePart1: 'Banking &',
    titlePart2: 'Finance',
    description:
      'Build secure, scalable financial platforms that simplify transactions, strengthen data protection, and improve digital banking experiences.',
  },
  {
    id: 'real-estate',
    titlePart1: 'Real Estate',
    description:
      'Simplify property management, sales, and customer interactions with technology-driven real estate platforms.',
  },
  {
    id: 'retail-ecommerce',
    titlePart1: 'Retail &',
    titlePart2: 'E-commerce',
    description:
      'Create seamless digital shopping experiences with scalable e-commerce platforms that improve customer engagement and support business growth.',
  },
  {
    id: 'travel-hospitality',
    titlePart1: 'Travel & Hospitality',
    description:
      'Enhance guest experiences and operational efficiency with digital booking, management, and customer engagement solutions.',
  },
  {
    id: 'warehouse',
    titlePart1: 'Warehouse',
    description:
      'Streamline warehouse operations with smarter inventory tracking, automated workflows, and improved operational efficiency.',
  },
];

export const ServicesIndustries: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // 1. Header Reveal
      if (headerRef.current) {
        const title = headerRef.current.querySelector('.wk-services-industries__title');
        const subtitle = headerRef.current.querySelector('.wk-services-industries__subtitle');

        gsap.fromTo(
          [title, subtitle],
          { opacity: 0, y: 10, filter: 'blur(5px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      // 2. 9 Industry Cards Staggered Reveal
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.fromTo(
          validCards,
          { opacity: 0, y: 20, filter: 'blur(4px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.6,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,filter',
            scrollTrigger: {
              trigger: validCards[0],
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="wk-services-industries" aria-labelledby="services-industries-heading">
      <div className="wk-services-industries__container">
        {/* Section Heading */}
        <div ref={headerRef} className="wk-services-industries__header">
          <h2 id="services-industries-heading" className="wk-services-industries__title">
            <span className="wk-services-industries__title-blue">Industries</span> We Empower
          </h2>
          <p className="wk-services-industries__subtitle">
            We combine technology expertise with industry understanding to build solutions that
            address real business challenges and create lasting value.
          </p>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="wk-services-industries__grid" role="list">
          {INDUSTRIES_DATA.map((industry, index) => (
            <article
              key={industry.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              role="listitem"
              className="wk-services-industries__card"
            >
              <h3 className="wk-services-industries__card-title">
                {industry.titlePart1}
                {industry.titlePart2 && (
                  <>
                    <br />
                    {industry.titlePart2}
                  </>
                )}
              </h3>
              <p className="wk-services-industries__card-desc">{industry.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
