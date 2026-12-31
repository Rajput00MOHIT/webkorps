'use client';

import React, { useRef, useEffect } from 'react';
import './AboutOverview.css';

export const AboutOverview: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure muted autoplay is triggered reliably
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay policy fallback: video remains muted and ready
      });
    }
  }, []);

  return (
    <section className="wk-about-overview" aria-labelledby="about-overview-heading">
      <div className="site-container wk-about-overview__container">
        {/* Section Header */}
        <div className="wk-about-overview__header">
          <h2 id="about-overview-heading" className="wk-about-overview__title">
            Turning Technology Into
            <br />
            <span className="wk-about-overview__title-brand">Business Momentum</span>
          </h2>
          <p className="wk-about-overview__description">
            WebKorps is an IT consulting and software development company helping businesses turn
            ideas into practical, scalable, and future-ready technology solutions. We partner with
            organizations to solve complex business challenges, accelerate digital transformation,
            and create lasting value through technology.
          </p>
          <p className="wk-about-overview__description" style={{ marginTop: '14px' }}>
            Our expertise spans custom software development, web and mobile application
            development, artificial intelligence and machine learning, Forward Deployed Engineering,
            cloud solutions, data engineering, Salesforce, digital engineering, and technology
            staffing. Through our Forward Deployed Engineering capabilities, we bring AI into real
            business operations, while our Industry 4.0, Digital Twin, and intelligent automation
            solutions help businesses build smarter, more connected, and efficient operations.
          </p>
        </div>

        {/* Large Media Animation Container */}
        <div className="wk-about-overview__media-wrapper">
          <div className="wk-about-overview__media-card">
            <video
              ref={videoRef}
              className="wk-about-overview__video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            >
              <source src="/about/webkorps_logo_reveal.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};
