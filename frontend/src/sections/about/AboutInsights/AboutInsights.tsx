'use client';

import React from 'react';
import inclusiveCultureImg from '../../../assets/about/inclusive_culture.png';
import ourLeadershipImg from '../../../assets/about/Our_leadership.png';
import infrastructureImg from '../../../assets/about/infrastructre.png';
import corporateImg from '../../../assets/about/corporate.png';
import { getImgSrc } from '../../../utils/image';
import './AboutInsights.css';

const ArrowIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 29 29"
    fill="none"
    aria-hidden="true"
  >
    <g clipPath="url(#clip0_1233_9059)">
      <path
        d="M0 14.0968H22.7971L13.5186 23.3753L15.5009 25.3714L28.1935 12.6926L15.5009 0L13.5186 1.99613L22.7971 11.2747H0V14.0968Z"
        fill="currentColor"
      />
    </g>
    <defs>
      <clipPath id="clip0_1233_9059">
        <rect
          width="28.1935"
          height="28.1935"
          fill="white"
          transform="matrix(-1 0 0 1 28.1935 0)"
        />
      </clipPath>
    </defs>
  </svg>
);

export interface AboutInsightsProps {
  id?: string;
}

export const AboutInsights: React.FC<AboutInsightsProps> = ({ id }) => {
  return (
    <section id={id} className="wk-about-insights" aria-labelledby="about-insights-heading">
      <div className="site-container wk-about-insights__container">
        {/* Section Header */}
        <div className="wk-about-insights__header">
          <h2 id="about-insights-heading" className="wk-about-insights__title">
            Curious Minds. Bold Ideas.{' '}
            <span className="wk-about-insights__title-accent">One Shared Vision</span>
          </h2>
          <p className="wk-about-insights__subtitle">
            Behind every great technology solution are the people, passion, and ideas that make it
            possible. Get to know the minds that drive Webkorps, the culture that brings us
            together, the values that shape how we work, and the expertise and infrastructure that
            turn ambitious ideas into meaningful digital experiences.
          </p>
        </div>

        {/* Asymmetrical 2-Row Grid */}
        <div className="wk-about-insights__grid">
          {/* Row 1: Infrastructure (39% small) + Inclusive Culture (61% big) */}
          <div className="wk-about-insights__row wk-about-insights__row--top">
            {/* Card 1: Infrastructure */}
            <article className="wk-about-insights__card wk-about-insights__card--infrastructure">
              <div className="wk-about-insights__card-content">
                <h3 className="wk-about-insights__card-title">Infrastructure</h3>
                <p className="wk-about-insights__card-desc">
                  Where great ideas get the tools to take shape. Take a look inside the technology,
                  development environments, and engineering capabilities that power our work,
                  strengthen collaboration, and help us deliver reliable, scalable solutions.
                </p>
              </div>

              <div className="wk-about-insights__card-visual" aria-hidden="true">
                <img
                  src={getImgSrc(infrastructureImg)}
                  alt="Webkorps workspace infrastructure"
                  className="wk-about-insights__img wk-about-insights__img--infrastructure"
                  loading="lazy"
                />
              </div>

              <a
                href="/technologies"
                className="wk-about-insights__arrow-btn"
                aria-label="Explore Infrastructure"
              >
                <ArrowIcon />
              </a>
            </article>

            {/* Card 2: Inclusive Culture */}
            <article className="wk-about-insights__card wk-about-insights__card--culture">
              <div className="wk-about-insights__card-content">
                <h3 className="wk-about-insights__card-title">Inclusive Culture</h3>
                <p className="wk-about-insights__card-desc">
                  Great ideas don&apos;t come from thinking alike; they come from bringing different
                  perspectives together. At Webkorps, we foster an inclusive workplace culture built
                  on diversity, mutual respect, open communication, and equal opportunities. By
                  encouraging collaboration, continuous learning, and individual expression, we
                  create an environment where people feel valued, empowered, and confident to
                  contribute their best while growing together.
                </p>
              </div>

              <div className="wk-about-insights__card-visual" aria-hidden="true">
                <img
                  src={getImgSrc(inclusiveCultureImg)}
                  alt="Inclusive Culture puzzle collaboration"
                  className="wk-about-insights__img wk-about-insights__img--culture"
                  loading="lazy"
                />
              </div>

              <a
                href="/careers"
                className="wk-about-insights__arrow-btn"
                aria-label="Explore Inclusive Culture"
              >
                <ArrowIcon />
              </a>
            </article>
          </div>

          {/* Row 2: Our Leadership (61% big) + Corporate Social Responsibility (39% small) */}
          <div className="wk-about-insights__row wk-about-insights__row--bottom">
            {/* Card 3: Our Leadership */}
            <article className="wk-about-insights__card wk-about-insights__card--leadership">
              <div className="wk-about-insights__card-content">
                <h3 className="wk-about-insights__card-title">Our Leadership</h3>
                <p className="wk-about-insights__card-desc">
                  Strong leadership turns possibilities into progress. Meet the leaders guiding
                  Webkorps&apos; vision, empowering our teams, and bringing together strategic
                  insight, technical expertise, and execution excellence to drive innovation and
                  technology-led business advancement.
                </p>
              </div>

              <div className="wk-about-insights__card-visual" aria-hidden="true">
                <img
                  src={getImgSrc(ourLeadershipImg)}
                  alt="Webkorps executive leadership team"
                  className="wk-about-insights__img wk-about-insights__img--leadership"
                  loading="lazy"
                />
              </div>

              <a
                href="/insights"
                className="wk-about-insights__arrow-btn"
                aria-label="Explore Our Leadership"
              >
                <ArrowIcon />
              </a>
            </article>

            {/* Card 4: Corporate Social Responsibility */}
            <article className="wk-about-insights__card wk-about-insights__card--csr">
              <div className="wk-about-insights__card-content">
                <h3 className="wk-about-insights__card-title">Corporate Social Responsibility</h3>
                <p className="wk-about-insights__card-desc">
                  Building a better future goes beyond building great technology. We believe in
                  creating an impact that reaches beyond business, through responsible practices,
                  meaningful community initiatives, and a commitment to making a positive difference
                  wherever we can.
                </p>
              </div>

              <div className="wk-about-insights__card-visual" aria-hidden="true">
                <img
                  src={getImgSrc(corporateImg)}
                  alt="Corporate Social Responsibility smile badge"
                  className="wk-about-insights__img wk-about-insights__img--csr"
                  loading="lazy"
                />
              </div>

              <a
                href="/insights"
                className="wk-about-insights__arrow-btn"
                aria-label="Explore Corporate Social Responsibility"
              >
                <ArrowIcon />
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
