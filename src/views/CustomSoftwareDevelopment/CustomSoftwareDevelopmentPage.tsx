'use client';

import React, { useEffect } from 'react';
import { Header } from '../../sections/home/Header/Header';
import { Footer } from '../../sections/home/Footer/Footer';
import { BottomNavigation } from '../../components/BottomNavigation';
import { CustomSoftwareHero } from '../../sections/custom-software/CustomSoftwareHero';
import { OurChallenge } from '../../sections/custom-software/OurChallenge';
import { CustomSoftwareServices } from '../../sections/custom-software/CustomSoftwareServices';
import { SoftwareForEveryBusiness } from '../../sections/custom-software/SoftwareForEveryBusiness';
import { ProvenDeliveryProcess } from '../../sections/custom-software/ProvenDeliveryProcess';
import { TechnologyExpertise } from '../../sections/technologies/TechnologyExpertise/TechnologyExpertise';
import { RealBusinessesRealImpact } from '../../sections/custom-software/RealBusinessesRealImpact';
import { DomainSpecificSolutions } from '../../components/DomainSpecificSolutions';
import {
  CUSTOM_SOFTWARE_DOMAINS,
  CUSTOM_SOFTWARE_PROCESS_STEPS,
} from './customSoftwareDomainData';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { CustomSoftwareFAQ } from '../../sections/custom-software/CustomSoftwareFAQ';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';
import './CustomSoftwareDevelopmentPage.css';

export const CustomSoftwareDevelopmentPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Custom Software That Solves Real Business Challenges | Webkorps',
      description:
        'Turn complex business requirements into powerful digital solutions with secure, scalable, and customized software.',
      canonicalUrl: 'https://www.webkorps.com/services/custom-software-development',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-custom-software-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#custom-software-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="custom-software-main-content"
        tabIndex={-1}
        className="wk-custom-software-page__main"
      >
        {/* Hero Section with Reused HeroBackground */}
        <CustomSoftwareHero />

        {/* Section 02: Our Challenge */}
        <OurChallenge />

        {/* Section 03: Custom Software Development Services */}
        <CustomSoftwareServices />

        {/* Section 04: Software for Every Business */}
        <SoftwareForEveryBusiness
          titleAccent="Tailored Software Solutions"
          titleRest="for Different Business Requirements"
          subtitle="Every organization operates differently. We develop customized software that addresses specific operational challenges, improves collaboration, and helps businesses manage their processes more effectively."
        />

        {/* Section 05: A Proven Delivery Process */}
        <ProvenDeliveryProcess
          title={
            <>
              A Proven Approach to Delivering{' '}
              <span className="wk-delivery-proc__title-accent">Business-Focused Software</span>
            </>
          }
          subtitle="We follow a structured and collaborative development process to ensure your software aligns with business requirements, technical expectations, and long-term growth objectives."
          steps={CUSTOM_SOFTWARE_PROCESS_STEPS}
        />

        {/* Section 06: Future-Ready Technology */}
        <TechnologyExpertise
          titlePart1="Modern Technologies for"
          titlePart2="Scalable Software Solutions"
          subtitle="We use reliable programming languages, development frameworks, databases, and cloud platforms to build secure, flexible, and high-performing software applications."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          title={
            <>
              Custom Software That Delivers{' '}
              <span className="wk-real-impact__title-accent">Meaningful Business Value</span>
            </>
          }
          subtitle="We build software solutions that address real operational challenges, simplify complex processes, and help organizations create more connected digital experiences."
        />

        {/* Section 08: Domain-Specific Solutions */}
        <DomainSpecificSolutions
          id="custom-software-domain-solutions"
          title={
            <>
              Industry-Focused Software Built Around{' '}
              <span className="wk-domain-sol__title-accent">Real Operational Challenges</span>
            </>
          }
          subtitle="Different industries require different software capabilities. We combine technology expertise with an understanding of business workflows to develop solutions that address specific industry requirements."
          engineeringLabel="Webkorps Software Engineering"
          domains={CUSTOM_SOFTWARE_DOMAINS}
        />

        {/* Section 09: Trusted by Fast-Growing Companies Around the World */}
        <BrandTrustStrip variant="services" />

        {/* Section 10: What Our Clients Say About Us */}
        <ClientTestimonials subtitle="Our client partnerships reflect our commitment to technical expertise, transparent communication, and delivering software solutions that address real business requirements." />

        {/* Section 11 & 12: Frequently Asked Questions & Still Have Questions? */}
        <CustomSoftwareFAQ />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Bottom Mega-Menu Navigation */}
      <BottomNavigation />
    </div>
  );
};

