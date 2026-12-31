'use client';

import React, { useEffect } from 'react';
import { Header } from '../../sections/home/Header/Header';
import { Footer } from '../../sections/home/Footer/Footer';
import { BottomNavigation } from '../../components/BottomNavigation';
import { ServiceHero } from '../../components/ServiceHero';
import { ServiceOutcomes } from '../../components/ServiceOutcomes';
import { ServiceCapabilities } from '../../components/ServiceCapabilities';
import { SoftwareForEveryBusiness } from '../../sections/custom-software/SoftwareForEveryBusiness';
import { ProvenDeliveryProcess } from '../../sections/custom-software/ProvenDeliveryProcess';
import { TechnologyExpertise } from '../../sections/technologies/TechnologyExpertise/TechnologyExpertise';
import { RealBusinessesRealImpact } from '../../sections/custom-software/RealBusinessesRealImpact';
import { DomainSpecificSolutions } from '../../components/DomainSpecificSolutions';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { FAQ } from '../../sections/home/FAQ/FAQ';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';
import {
  MOBILE_DEV_OUTCOMES,
  MOBILE_DEV_CAPABILITIES,
  MOBILE_DEV_SOLUTIONS,
  MOBILE_DEV_PROCESS_STEPS,
  MOBILE_DEV_DOMAINS,
  MOBILE_DEV_FAQS,
} from './mobileAppDevelopmentData';
import './MobileAppDevelopmentPage.css';

export const MobileAppDevelopmentPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Build Powerful Mobile Apps That Drive Business Growth | Webkorps',
      description:
        'Transform your business ideas into intuitive, high-performing mobile applications across iOS and Android platforms.',
      canonicalUrl: 'https://www.webkorps.com/services/mobile-app-development',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-mobile-dev-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#mobile-dev-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="mobile-dev-main-content"
        tabIndex={-1}
        className="wk-mobile-dev-page__main"
      >
        {/* Section 01: Hero Section */}
        <ServiceHero
          badge="Mobile App Development"
          titleLine1="Build Powerful Mobile Apps"
          titleLine2={
            <>
              That Drive{' '}
              <span className="wk-service-hero__title-accent">Business Growth</span>
            </>
          }
          description="Transform your business ideas into intuitive, high-performing mobile applications. We develop secure, scalable, and feature-rich mobile solutions that improve user experiences, streamline operations, and help businesses grow across iOS and Android platforms."
          ctaText="Discuss Your App Project"
          ctaHref="/contact-us"
        />

        {/* Section 02: What the Right Mobile App Delivers */}
        <ServiceOutcomes
          id="mobile-dev-outcomes"
          title={
            <>
              Mobile Experiences Designed Around{' '}
              <span className="wk-service-outcomes__title-accent">Your Business Goals</span>
            </>
          }
          subtitle="Build meaningful customer experiences and improve business performance with mobile applications designed for speed, usability, security, and scalability."
          items={MOBILE_DEV_OUTCOMES}
        />

        {/* Section 03: Services */}
        <ServiceCapabilities
          id="mobile-dev-capabilities"
          title={
            <>
              Our End-to-End{' '}
              <span className="wk-capabilities__title-accent">Mobile App Development</span>{' '}
              Services
            </>
          }
          subtitle="From initial planning and interface design to development, deployment, and ongoing maintenance, we deliver mobile applications built around your business requirements."
          items={MOBILE_DEV_CAPABILITIES}
        />

        {/* Section 04: Mobile Apps for Every Business */}
        <SoftwareForEveryBusiness
          id="mobile-solutions-every-business"
          titleAccent="Custom Mobile Applications"
          titleRest="for Different Business Models"
          subtitle="We develop mobile applications that address specific business requirements, improve customer experiences, and support digital operations across industries."
          items={MOBILE_DEV_SOLUTIONS}
        />

        {/* Section 05: Process */}
        <ProvenDeliveryProcess
          title={
            <>
              A Structured Approach to Building{' '}
              <span className="wk-delivery-proc__title-accent">Successful Mobile Applications</span>
            </>
          }
          subtitle="We follow a collaborative mobile app development process that transforms your idea into a reliable mobile application while maintaining quality, transparency, and alignment with your business objectives."
          steps={MOBILE_DEV_PROCESS_STEPS}
        />

        {/* Section 06: Technology Stack */}
        <TechnologyExpertise
          titlePart1="Technologies That Power"
          titlePart2="High-Performance Mobile Applications"
          subtitle="We use modern development frameworks, programming languages, cloud technologies, and integration tools to build secure, scalable, and reliable mobile applications."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          title={
            <>
              Mobile Applications That Solve{' '}
              <span className="wk-real-impact__title-accent">Real Business Challenges</span>
            </>
          }
          subtitle="We develop custom digital solutions that help organizations improve customer experiences, streamline operations, and achieve measurable business outcomes."
        />

        {/* Section 08: Industries */}
        <DomainSpecificSolutions
          id="mobile-domain-solutions"
          title={
            <>
              Industry-Focused{' '}
              <span className="wk-domain-sol__title-accent">Mobile App Development</span>{' '}
              Solutions
            </>
          }
          subtitle="Different industries require different mobile experiences. We build applications tailored to specific operational workflows, customer expectations, and business requirements."
          engineeringLabel="Webkorps Mobile Engineering"
          domains={MOBILE_DEV_DOMAINS}
        />

        {/* Section 09: Trusted by Fast-Growing Companies */}
        <BrandTrustStrip variant="services" />

        {/* Section 10: Client Testimonials */}
        <ClientTestimonials subtitle="Our client relationships reflect our commitment to technical expertise, transparent collaboration, and delivering solutions that address real business requirements." />

        {/* Section 11 & 12: Frequently Asked Questions & CTA */}
        <FAQ
          id="mobile-dev-faq"
          title={
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          }
          subtitle="Explore answers to common questions about mobile application development, technology choices, project timelines, and ongoing support."
          items={MOBILE_DEV_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Have an Idea for Your Next Mobile Application?',
            desc: 'Not sure how to get started? Connect with our mobile app development experts to discuss your idea, explore suitable technologies, and understand the right development approach.',
            buttonText: 'Book a Consultation',
            buttonHref: '/contact-us',
          }}
        />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Bottom Mega-Menu Navigation */}
      <BottomNavigation />
    </div>
  );
};
