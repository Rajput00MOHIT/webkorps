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
  CLOUD_APP_OUTCOMES,
  CLOUD_APP_CAPABILITIES,
  CLOUD_APP_SOLUTIONS,
  CLOUD_APP_PROCESS_STEPS,
  CLOUD_APP_DOMAINS,
  CLOUD_APP_FAQS,
} from './cloudApplicationDevelopmentData';
import './CloudApplicationDevelopmentPage.css';

export const CloudApplicationDevelopmentPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Build Scalable, Secure, and Future-Ready Cloud Applications | Webkorps',
      description:
        'Modernize your infrastructure and accelerate business growth with cloud application development services built around performance, flexibility, and reliability.',
      canonicalUrl: 'https://www.webkorps.com/services/cloud-application-development',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-cloud-app-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#cloud-app-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="cloud-app-main-content"
        tabIndex={-1}
        className="wk-cloud-app-page__main"
      >
        {/* Section 01: Hero Section */}
        <ServiceHero
          badge="Cloud Solutions"
          titleLine1="Build Scalable, Secure, and"
          titleLine2={
            <>
              Future-Ready{' '}
              <span className="wk-service-hero__title-accent">Cloud Applications</span>
            </>
          }
          description="Modernize your infrastructure and accelerate business growth with cloud application development services built around performance, flexibility, and reliability. From cloud-native application development to migration and DevOps automation, we help businesses build cloud environments that adapt as their needs evolve."
          ctaText="Discuss Your Cloud Strategy"
          ctaHref="/contact-us"
        />

        {/* Section 02: What Modern Cloud Architecture Delivers */}
        <ServiceOutcomes
          id="cloud-app-outcomes"
          title={
            <>
              Make Your Infrastructure More{' '}
              <span className="wk-service-outcomes__title-accent">Agile, Efficient, and Resilient</span>
            </>
          }
          subtitle="A well-designed cloud environment helps businesses respond faster to changing demands, improve operational visibility, and manage technology costs more effectively."
          items={CLOUD_APP_OUTCOMES}
        />

        {/* Section 03: End-to-End Cloud & DevOps Capabilities */}
        <ServiceCapabilities
          id="cloud-app-capabilities"
          title={
            <>
              Cloud Engineering Services That{' '}
              <span className="wk-capabilities__title-accent">Support Business Growth</span>
            </>
          }
          subtitle="We design, develop, and manage cloud environments that help organizations modernize applications, improve deployment efficiency, and prepare their infrastructure for future demands."
          items={CLOUD_APP_CAPABILITIES}
        />

        {/* Section 04: Cloud Solutions for Every Business */}
        <SoftwareForEveryBusiness
          id="cloud-solutions-every-business"
          titleAccent="Cloud Infrastructure"
          titleRest="Designed Around Your Business Requirements"
          subtitle="Every organization has different infrastructure requirements. We develop cloud solutions that align with your application architecture, operational priorities, security needs, and long-term growth plans."
          items={CLOUD_APP_SOLUTIONS}
        />

        {/* Section 05: Delivery Process */}
        <ProvenDeliveryProcess
          title={
            <>
              From Cloud Strategy to{' '}
              <span className="wk-delivery-proc__title-accent">Deployment and Continuous Improvement</span>
            </>
          }
          subtitle="We follow a structured development approach to ensure your cloud environment is designed around business requirements, technical priorities, and long-term operational goals."
          steps={CLOUD_APP_PROCESS_STEPS}
        />

        {/* Section 06: Cloud & DevOps Ecosystem */}
        <TechnologyExpertise
          titlePart1="Technologies We Use to"
          titlePart2="Build Modern Cloud Environments"
          subtitle="We leverage established cloud platforms, development frameworks, automation tools, and monitoring technologies to create reliable and scalable cloud solutions."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          title={
            <>
              Technology Solutions That Deliver{' '}
              <span className="wk-real-impact__title-accent">Measurable Business Value</span>
            </>
          }
          subtitle="We help businesses solve complex operational challenges through scalable software, modern infrastructure, and connected digital platforms."
        />

        {/* Section 08: Industry Section */}
        <DomainSpecificSolutions
          id="cloud-domain-solutions"
          title={
            <>
              Cloud Solutions Built Around{' '}
              <span className="wk-domain-sol__title-accent">Industry Requirements</span>
            </>
          }
          subtitle="Different industries require different levels of scalability, security, availability, and data management. We develop cloud architectures that support industry-specific applications and operational demands."
          engineeringLabel="Webkorps Cloud Engineering"
          domains={CLOUD_APP_DOMAINS}
        />

        {/* Section 09: Trusted by Fast-Growing Companies */}
        <BrandTrustStrip variant="services" />

        {/* Section 10: Client Testimonials */}
        <ClientTestimonials subtitle="Our client relationships reflect our commitment to understanding business requirements, delivering practical technology solutions, and supporting digital growth." />

        {/* Section 11 & 12: Frequently Asked Questions & CTA */}
        <FAQ
          id="cloud-app-faq"
          title={
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          }
          subtitle="Clear answers about cloud migration, security architectures, cost optimization, and SLAs."
          items={CLOUD_APP_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Build a Cloud Foundation That Grows With Your Business',
            desc: "Move beyond infrastructure limitations with scalable cloud applications, automated delivery workflows, and secure cloud environments designed for evolving business needs. Let's discuss your requirements and build a cloud strategy that supports your next stage of growth.",
            buttonText: 'Talk to Our Cloud Experts',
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
