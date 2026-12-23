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
  WEB_DEV_OUTCOMES,
  WEB_DEV_CAPABILITIES,
  WEB_DEV_SOLUTIONS,
  WEB_DEV_PROCESS_STEPS,
  WEB_DEV_DOMAINS,
  WEB_DEV_FAQS,
} from './webDevelopmentData';
import './WebDevelopmentPage.css';

export const WebDevelopmentPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Build Scalable Web Solutions That Accelerate Business Growth | Webkorps',
      description:
        'Transform your business requirements into powerful digital experiences with custom web development solutions.',
      canonicalUrl: 'https://www.webkorps.com/services/web-development',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-web-dev-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#web-dev-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="web-dev-main-content"
        tabIndex={-1}
        className="wk-web-dev-page__main"
      >
        {/* Section 01: Hero Section */}
        <ServiceHero
          badge="Web Development"
          titleLine1="Build Scalable Web Solutions"
          titleLine2={
            <>
              That Accelerate{' '}
              <span className="wk-service-hero__title-accent">Business Growth</span>
            </>
          }
          description="Transform your business requirements into powerful digital experiences with custom web development solutions. We build secure, responsive, and scalable web applications that streamline operations, improve customer engagement, and support long-term business growth."
          ctaText="Discuss Your Web Project"
          ctaHref="/contact-us"
        />

        {/* Section 02: What Modern Web Engineering Delivers */}
        <ServiceOutcomes
          id="web-dev-outcomes"
          title={
            <>
              Web Solutions Designed for{' '}
              <span className="wk-service-outcomes__title-accent">Performance, Security, and Growth</span>
            </>
          }
          subtitle="Create better digital experiences with modern web architecture that improves performance, simplifies user journeys, and supports evolving business requirements."
          items={WEB_DEV_OUTCOMES}
        />

        {/* Section 03: Web Development Capabilities */}
        <ServiceCapabilities
          id="web-dev-capabilities"
          title={
            <>
              End-to-End{' '}
              <span className="wk-capabilities__title-accent">Web Development Solutions</span>{' '}
              for Modern Businesses
            </>
          }
          subtitle="From custom applications to enterprise platforms, we develop web solutions that align with your business goals, simplify complex workflows, and create opportunities for growth."
          items={WEB_DEV_CAPABILITIES}
        />

        {/* Section 04: Web Solutions for Every Business */}
        <SoftwareForEveryBusiness
          id="web-solutions-every-business"
          titleAccent="Custom Web Platforms"
          titleRest="Built Around Your Business Model"
          subtitle="Every business has different operational requirements. We develop web platforms that support your workflows, improve digital experiences, and help you manage business operations more effectively."
          items={WEB_DEV_SOLUTIONS}
        />

        {/* Section 05: Development Process */}
        <ProvenDeliveryProcess
          title={
            <>
              A Structured Approach to Building{' '}
              <span className="wk-delivery-proc__title-accent">Successful Web Applications</span>
            </>
          }
          subtitle="We follow a collaborative and transparent development process to turn your business requirements into reliable web solutions while maintaining quality, performance, and scalability."
          steps={WEB_DEV_PROCESS_STEPS}
        />

        {/* Section 06: Technology Stack */}
        <TechnologyExpertise
          titlePart1="Modern Technologies for"
          titlePart2="Scalable Web Development"
          subtitle="We leverage reliable programming languages, frameworks, databases, and cloud technologies to develop high-performing web applications that support business growth and changing technical requirements."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          title={
            <>
              Web Solutions That Address{' '}
              <span className="wk-real-impact__title-accent">Real Business Challenges</span>
            </>
          }
          subtitle="We build custom web applications that help organizations simplify complex processes, improve customer experiences, and create more connected business operations."
        />

        {/* Section 08: Industry Section */}
        <DomainSpecificSolutions
          id="web-domain-solutions"
          title={
            <>
              Industry-Focused{' '}
              <span className="wk-domain-sol__title-accent">Web Applications</span>{' '}
              for Complex Business Needs
            </>
          }
          subtitle="Different industries require different digital capabilities. We develop web applications tailored to industry-specific workflows, operational requirements, customer expectations, and security needs."
          engineeringLabel="Webkorps Web Engineering"
          domains={WEB_DEV_DOMAINS}
        />

        {/* Section 09: Trusted by Fast-Growing Companies */}
        <BrandTrustStrip variant="services" />

        {/* Section 10: Client Testimonials */}
        <ClientTestimonials subtitle="Our client partnerships reflect our commitment to technical expertise, transparent communication, and delivering digital solutions that create meaningful business value." />

        {/* Section 11 & 12: Frequently Asked Questions & CTA */}
        <FAQ
          id="web-dev-faq"
          title={
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          }
          subtitle="Explore answers to common questions about custom web development, technology selection, project timelines, application security, and ongoing support."
          items={WEB_DEV_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Have a Web Development Project in Mind?',
            desc: 'Not sure which technology or development approach is right for your business? Connect with our experts to discuss your requirements, evaluate possibilities, and identify the right solution for your goals.',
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
