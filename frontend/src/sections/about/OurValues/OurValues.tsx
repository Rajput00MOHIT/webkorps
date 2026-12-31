'use client';

import React, { useEffect, useRef, useState } from 'react';
import customerCentricImg from '../../../assets/about/customer_centric.png';
import innovationExcellenceImg from '../../../assets/about/innovation_exelence.png';
import integrityImg from '../../../assets/about/integrity.png';
import collaborationImg from '../../../assets/about/collebration.png';
import learningGrowthImg from '../../../assets/about/learning_groawth.png';
import commitmentImg from '../../../assets/about/commitment.png';
import { getImgSrc } from '../../../utils/image';
import './OurValues.css';

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  image: any;
  imageAlt: string;
  imagePosition: 'left' | 'right';
}

const VALUES_DATA: ValueItem[] = [
  {
    id: 'customer-centric',
    title: 'Customer-Centric Approach',
    description:
      'We prioritize our clients’ success by understanding their unique challenges and delivering tailored, high-impact solutions that drive long-term business momentum.',
    image: customerCentricImg,
    imageAlt: 'Customer-Centric Approach circular technology illustration',
    imagePosition: 'right',
  },
  {
    id: 'innovation-excellence',
    title: 'Innovation & Excellence',
    description:
      'Embracing emerging technologies and industry best practices, we continuously push boundaries to create cutting-edge, scalable, and future-ready solutions.',
    image: innovationExcellenceImg,
    imageAlt: 'Innovation and Excellence layered geometric illustration',
    imagePosition: 'left',
  },
  {
    id: 'integrity-transparency',
    title: 'Integrity & Transparency',
    description:
      'Honesty, ethics, and openness guide our work, fostering trust, accountability, and lasting relationships with clients, partners, and stakeholders.',
    image: integrityImg,
    imageAlt: 'Integrity and Transparency symmetrical diamond illustration',
    imagePosition: 'right',
  },
  {
    id: 'collaboration-teamwork',
    title: 'Collaboration & Teamwork',
    description:
      'We thrive on teamwork, creating a supportive and inclusive environment where diverse ideas fuel innovation and creative problem-solving.',
    image: collaborationImg,
    imageAlt: 'Collaboration and Teamwork interconnected circular forms illustration',
    imagePosition: 'left',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning & Growth',
    description:
      'We continuously strengthen our expertise through learning, research, and technological innovation, staying future-ready in an ever-changing digital landscape.',
    image: learningGrowthImg,
    imageAlt: 'Continuous Learning and Growth ascending steps with upward arrow illustration',
    imagePosition: 'right',
  },
  {
    id: 'commitment-quality',
    title: 'Commitment to Quality',
    description:
      'Excellence is at our core - we follow rigorous standards to deliver reliable, efficient, and impactful solutions that exceed expectations.',
    image: commitmentImg,
    imageAlt: 'Commitment to Quality precise architectural blocks illustration',
    imagePosition: 'left',
  },
];

export const OurValues: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleRows, setVisibleRows] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const rowElements = el.querySelectorAll<HTMLElement>('.wk-our-values__row');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-value-id');
            if (id) {
              setVisibleRows((prev) => ({ ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    rowElements.forEach((row) => observer.observe(row));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="wk-our-values" aria-labelledby="our-values-heading">
      <div className="site-container wk-our-values__container">
        {/* Section Header */}
        <div className="wk-our-values__header">
          <h2 id="our-values-heading" className="wk-our-values__title">
            Our <span className="wk-our-values__title-brand">Values</span>, Our{' '}
            <span className="wk-our-values__title-brand">Foundation</span>
          </h2>
          <p className="wk-our-values__subtitle">
            Our values go beyond words; they shape our mindset, fuel collaboration, guide every
            decision, and turn the way we work into the way we deliver meaningful impact for our
            clients.
          </p>
        </div>

        {/* Alternating Value Rows */}
        <div className="wk-our-values__list">
          {VALUES_DATA.map((item, index) => {
            const isRowVisible = !!visibleRows[item.id];
            const isImageRight = item.imagePosition === 'right';

            return (
              <article
                key={item.id}
                data-value-id={item.id}
                className={`wk-our-values__row ${
                  isImageRight ? 'wk-our-values__row--image-right' : 'wk-our-values__row--image-left'
                } ${isRowVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                {/* Text Block */}
                <div className="wk-our-values__text-col">
                  <h3 className="wk-our-values__value-title">{item.title}</h3>
                  <p className="wk-our-values__value-desc">{item.description}</p>
                </div>

                {/* Illustration Block */}
                <div className="wk-our-values__image-col">
                  <div className="wk-our-values__image-wrapper">
                    <img
                      src={getImgSrc(item.image)}
                      alt={item.imageAlt}
                      className="wk-our-values__image"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
