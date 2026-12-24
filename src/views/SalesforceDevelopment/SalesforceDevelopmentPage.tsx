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
  SALESFORCE_OUTCOMES,
  SALESFORCE_CAPABILITIES,
  SALESFORCE_SOLUTIONS,
  SALESFORCE_PROCESS_STEPS,
  SALESFORCE_DOMAINS,
  SALESFORCE_FAQS,
} from './salesforceDevelopmentData';
import './SalesforceDevelopmentPage.css';

export const SalesforceDevelopmentPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Build Smarter Salesforce Solutions That Drive Business Growth | Webkorps',
      description:
        'Transform your CRM into a connected business platform with customized Salesforce development, workflow automation, and enterprise integrations.',
      canonicalUrl: 'https://www.webkorps.com/services/salesforce-development',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-salesforce-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#salesforce-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="salesforce-main-content"
        tabIndex={-1}
        className="wk-salesforce-page__main"
      >
        {/* Section 01: Hero Section */}
        <ServiceHero
          badge="Salesforce Solutions"
          titleLine1="Build Smarter Salesforce Solutions"
          titleLine2={
            <>
              That Drive{' '}
              <span className="wk-service-hero__title-accent">Business Growth</span>
            </>
          }
          description="Transform your CRM into a connected business platform with customized Salesforce development, workflow automation, and enterprise integrations. We help businesses streamline sales, improve customer experiences, and connect critical systems through scalable Salesforce solutions."
          ctaText="Discuss Your Salesforce Needs"
          ctaHref="/contact-us"
        />

        {/* Section 02: Salesforce Architecture Delivers */}
        <ServiceOutcomes
          id="salesforce-outcomes"
          title={
            <>
              Turn Your Salesforce CRM Into a{' '}
              <span className="wk-service-outcomes__title-accent">Business Growth Engine</span>
            </>
          }
          subtitle="A well-designed Salesforce ecosystem helps businesses connect customer information, simplify operations, and make better decisions across departments."
          items={SALESFORCE_OUTCOMES}
        />

        {/* Section 03: Development Services */}
        <ServiceCapabilities
          id="salesforce-capabilities"
          title={
            <>
              Salesforce Solutions Built Around{' '}
              <span className="wk-capabilities__title-accent">Your Business Workflows</span>
            </>
          }
          subtitle="We help businesses customize, extend, and optimize Salesforce through application development, platform configuration, system integration, and ongoing support."
          items={SALESFORCE_CAPABILITIES}
        />

        {/* Section 04: Software for Every Business */}
        <SoftwareForEveryBusiness
          id="salesforce-solutions-every-business"
          titleAccent="Salesforce Solutions"
          titleRest="for Every Business."
          subtitle="Tailored Salesforce ecosystems that accelerate sales velocity and customer retention."
          items={SALESFORCE_SOLUTIONS}
        />

        {/* Section 05: Development Process */}
        <ProvenDeliveryProcess
          title={
            <>
              From CRM Strategy to{' '}
              <span className="wk-delivery-proc__title-accent">Implementation and Continuous Improvement</span>
            </>
          }
          subtitle="We follow a structured approach to ensure your Salesforce solution aligns with business workflows, technical requirements, and long-term growth objectives."
          steps={SALESFORCE_PROCESS_STEPS}
        />

        {/* Section 06: Technology Section */}
        <TechnologyExpertise
          titlePart1="Expertise Across the"
          titlePart2="Salesforce Platform and Integration Landscape"
          subtitle="We work with Salesforce products, developer technologies, APIs, and supporting tools to build connected CRM environments."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          title={
            <>
              Building Digital Solutions That{' '}
              <span className="wk-real-impact__title-accent">Deliver Business Value</span>
            </>
          }
          subtitle="We help organizations solve complex business challenges through custom software development, system integrations, and connected digital platforms."
        />

        {/* Section 08: Industry Section */}
        <DomainSpecificSolutions
          id="salesforce-domain-solutions"
          title={
            <>
              CRM Platforms Designed Around{' '}
              <span className="wk-domain-sol__title-accent">Industry Workflows</span>
            </>
          }
          subtitle="Every industry has different customer management, operational, and data requirements. We customize Salesforce environments to support the workflows and business priorities of each sector."
          engineeringLabel="Webkorps Salesforce Engineering"
          domains={SALESFORCE_DOMAINS}
        />

        {/* Section 09: Trusted by Fast-Growing Companies */}
        <BrandTrustStrip variant="services" />

        {/* Section 10: Client Testimonials */}
        <ClientTestimonials
          title={
            <>
              Building Long-Term Partnerships{' '}
              <span className="wk-testimonials__title-accent">Through Technology</span>
            </>
          }
          subtitle="Our client relationships reflect our commitment to understanding business requirements, delivering practical technology solutions, and supporting long-term digital initiatives."
        />

        {/* Section 11 & 12: Frequently Asked Questions & CTA */}
        <FAQ
          id="salesforce-faq"
          title={
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          }
          subtitle="Clear answers about developer certifications, governor limit design, migrations, and support."
          items={SALESFORCE_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Ready to Get More From Your Salesforce Investment?',
            desc: 'Whether you need CRM customization, enterprise integrations, platform modernization, or ongoing Salesforce support, our team can help you plan the right solution.',
            buttonText: 'Talk to Our Salesforce Experts',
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
