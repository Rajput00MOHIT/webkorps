'use client';

import React, { useEffect } from 'react';
import { Header } from '../../sections/home/Header/Header';
import { AboutHero } from '../../sections/about/AboutHero/AboutHero';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { AboutOverview } from '../../sections/about/AboutOverview/AboutOverview';
import { TrustedPartner } from '../../sections/about/TrustedPartner/TrustedPartner';
import { HowWeWork } from '../../sections/about/HowWeWork/HowWeWork';
import { FlexibleEngagementModels } from '../../sections/about/FlexibleEngagementModels/FlexibleEngagementModels';
import { AboutInsights } from '../../sections/about/AboutInsights/AboutInsights';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { GlobalPresence } from '../../sections/contact/GlobalPresence/GlobalPresence';
import { FAQ } from '../../sections/home/FAQ/FAQ';
import { FAQItemData } from '../../sections/home/FAQ/faqData';
import { Milestones } from '../../sections/about/Milestones/Milestones';
import { OurValues } from '../../sections/about/OurValues/OurValues';
import { AboutCTA } from '../../sections/about/AboutCTA/AboutCTA';
import { Footer } from '../../sections/home/Footer/Footer';
import { BottomNavigation } from '../../components/BottomNavigation';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';
import './AboutUsPage.css';

const ABOUT_FAQ_ITEMS: FAQItemData[] = [
  {
    id: 'about-faq-founded',
    question: 'When was Webkorps founded?',
    answer:
      'Webkorps was founded with a vision to deliver excellence in IT services. We have been empowering businesses with innovative solutions for over 10 years.',
    isApproved: true,
  },
  {
    id: 'about-faq-offices',
    question: "Where are Webkorps' offices located?",
    answer:
      'Our headquarters is in Indore, India. We also have offices in Pune and Bengaluru, India, as well as international locations in Frisco, TX, and Sheridan, WY, USA.',
    isApproved: true,
  },
  {
    id: 'about-faq-mission',
    question: "What is Webkorps' mission?",
    answer:
      'Our mission is to empower businesses worldwide with cutting-edge technology solutions that drive growth, efficiency, and digital transformation.',
    isApproved: true,
  },
  {
    id: 'about-faq-team-size',
    question: 'How large is the Webkorps team?',
    answer:
      'We have a dedicated team of over 250+ skilled IT professionals, including developers, designers, project managers, and quality analysts.',
    isApproved: true,
  },
];

export const AboutUsPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'About Us | Webkorps - Engineering Digital Transformation',
      description:
        'At Webkorps, we transform ideas into digital solutions that help businesses innovate, overcome challenges, and unlock new growth opportunities.',
      canonicalUrl: 'https://www.webkorps.com/about-us'
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#about-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main id="about-main-content" tabIndex={-1} className="wk-about-page__main">
        {/* 1. About Us Hero */}
        <AboutHero />
        {/* 2. Trusted Technology Partner */}
        <TrustedPartner />
        {/* 3. About Webkorps Media Animation */}
        <AboutOverview />
        {/* 4. Interactive Milestones Timeline */}
        <Milestones />
        {/* 5. Ready to Build What's Next (Let's Talk CTA Card) */}
        <AboutCTA />
        {/* 6. Our Values, Our Foundation */}
        <OurValues />
        {/* 7. How We Work Interactive Wizard */}
        <HowWeWork />
        {/* 8. Flexible Engagement Models */}
        <FlexibleEngagementModels />
        {/* 9. Our Insights */}
        <AboutInsights />
        {/* 9. Trusted Technology Brands Strip */}
        <BrandTrustStrip />
        {/* 10. Client Testimonials 3-Row Infinite Marquee */}
        <ClientTestimonials subtitle="Our strongest partnerships are built on trust, shared ambition, and a common vision for progress. Together, we tackle complex business challenges, streamline workflows, embrace new possibilities, and create smarter digital experiences that deliver lasting value." />
        {/* 11. Webkorps Office Locations */}
        <GlobalPresence />
        {/* 12. Frequently Asked Questions */}
        <FAQ items={ABOUT_FAQ_ITEMS} />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Bottom Mega-Menu Navigation */}
      <BottomNavigation />
    </div>
  );
};
