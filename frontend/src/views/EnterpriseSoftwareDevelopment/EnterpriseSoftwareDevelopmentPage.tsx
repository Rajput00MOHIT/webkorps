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
  ENTERPRISE_SOFTWARE_OUTCOMES,
  ENTERPRISE_SOFTWARE_CAPABILITIES,
  ENTERPRISE_SOFTWARE_SOLUTIONS,
  ENTERPRISE_SOFTWARE_PROCESS_STEPS,
  ENTERPRISE_SOFTWARE_DOMAINS,
  ENTERPRISE_SOFTWARE_FAQS,
} from './enterpriseSoftwareData';
import './EnterpriseSoftwareDevelopmentPage.css';

export const EnterpriseSoftwareDevelopmentPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Enterprise Software Built for Complex Operations and Business Growth | Webkorps',
      description:
        'Modernize enterprise operations with secure, scalable, and integrated software solutions.',
      canonicalUrl: 'https://www.webkorps.com/services/enterprise-software-development',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-enterprise-software-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#enterprise-software-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="enterprise-software-main-content"
        tabIndex={-1}
        className="wk-enterprise-software-page__main"
      >
        {/* Section 01: Hero Section */}
        <ServiceHero
          badge="Enterprise Software"
          titleLine1="Enterprise Software Built for"
          titleLine2={
            <>
              Complex Operations and{' '}
              <span className="wk-service-hero__title-accent">Business Growth</span>
            </>
          }
          description="Modernize enterprise operations with secure, scalable, and integrated software solutions. We develop enterprise platforms that connect business systems, automate critical workflows, improve operational visibility, and support organizations as they grow."
          ctaText="Discuss Enterprise Needs"
          ctaHref="/contact-us"
        />

        {/* Section 02: What the Right Enterprise Software Delivers */}
        <ServiceOutcomes
          id="enterprise-outcomes"
          title={
            <>
              Transform Enterprise Operations with{' '}
              <span className="wk-service-outcomes__title-accent">Connected Technology</span>
            </>
          }
          subtitle="Empower your organization with intelligent systems that simplify complex processes, improve collaboration, and create greater visibility across business operations."
          items={ENTERPRISE_SOFTWARE_OUTCOMES}
        />

        {/* Section 03: Enterprise-Grade Software Engineering */}
        <ServiceCapabilities
          id="enterprise-capabilities"
          title={
            <>
              Comprehensive{' '}
              <span className="wk-capabilities__title-accent">Enterprise Software</span>{' '}
              Development Services
            </>
          }
          subtitle="From enterprise resource planning to complex system integrations, we build software solutions that help organizations manage critical operations, improve productivity, and modernize their technology infrastructure."
          items={ENTERPRISE_SOFTWARE_CAPABILITIES}
        />

        {/* Section 04: Enterprise Systems for Every Business */}
        <SoftwareForEveryBusiness
          id="enterprise-systems-every-business"
          titleAccent="Mission-Critical Software"
          titleRest="Designed Around Enterprise Operations"
          subtitle="We develop customized enterprise systems that connect business functions, simplify complex processes, and improve visibility across departments and operations."
          items={ENTERPRISE_SOFTWARE_SOLUTIONS}
        />

        {/* Section 05: Development Process */}
        <ProvenDeliveryProcess
          title={
            <>
              A Structured Approach to{' '}
              <span className="wk-delivery-proc__title-accent">Enterprise Software Delivery</span>
            </>
          }
          subtitle="We follow a collaborative and structured development process to ensure enterprise solutions align with business objectives, technical requirements, security expectations, and long-term operational needs."
          steps={ENTERPRISE_SOFTWARE_PROCESS_STEPS}
        />

        {/* Section 06: Technology Stack */}
        <TechnologyExpertise
          titlePart1="Technologies That Power"
          titlePart2="Scalable Enterprise Platforms"
          subtitle="We leverage modern enterprise frameworks, programming languages, databases, cloud platforms, and integration technologies to build reliable software solutions for complex business environments."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          title={
            <>
              Enterprise Software That Solves{' '}
              <span className="wk-real-impact__title-accent">Complex Business Challenges</span>
            </>
          }
          subtitle="We develop enterprise platforms that help organizations improve operational visibility, connect business systems, and make critical processes more efficient."
        />

        {/* Section 08: Enterprise Platforms for Sector-Specific Operations */}
        <DomainSpecificSolutions
          id="enterprise-domain-solutions"
          title={
            <>
              Industry-Focused{' '}
              <span className="wk-domain-sol__title-accent">Enterprise Software</span>{' '}
              for Complex Business Requirements
            </>
          }
          subtitle="Every industry has unique operational workflows, data requirements, and compliance considerations. We develop enterprise software solutions designed to support industry-specific processes and large-scale business operations."
          engineeringLabel="Webkorps Enterprise Engineering"
          domains={ENTERPRISE_SOFTWARE_DOMAINS}
        />

        {/* Section 09: Trusted by Fast-Growing Companies */}
        <BrandTrustStrip variant="services" />

        {/* Section 10: Client Testimonials */}
        <ClientTestimonials subtitle="Our client partnerships reflect our commitment to technical excellence, transparent collaboration, and delivering solutions that address real business requirements." />

        {/* Section 11 & 12: Frequently Asked Questions & CTA */}
        <FAQ
          id="enterprise-software-faq"
          title={
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          }
          subtitle="Explore answers to common questions about enterprise architecture, system integrations, security, scalability, project timelines, and ongoing support."
          items={ENTERPRISE_SOFTWARE_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Ready to Modernize Your Enterprise Operations?',
            desc: 'Build connected, secure, and scalable enterprise software with Webkorps. From custom ERP platforms to complex enterprise integrations, we help organizations simplify operations, improve visibility, and prepare their technology infrastructure for future growth.',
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
