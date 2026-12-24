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
  ECOMMERCE_OUTCOMES,
  ECOMMERCE_CAPABILITIES,
  ECOMMERCE_SOLUTIONS,
  ECOMMERCE_PROCESS_STEPS,
  ECOMMERCE_DOMAINS,
  ECOMMERCE_FAQS,
} from './ecommerceSolutionsData';
import './EcommerceSolutionsPage.css';

export const EcommerceSolutionsPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'E-Commerce Platforms Built to Convert, Scale, and Grow | Webkorps',
      description:
        'Build a seamless online shopping experience with scalable e-commerce solutions tailored to your business.',
      canonicalUrl: 'https://www.webkorps.com/services/ecommerce-solutions',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-ecommerce-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#ecommerce-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="ecommerce-main-content"
        tabIndex={-1}
        className="wk-ecommerce-page__main"
      >
        {/* Section 01: Hero Section */}
        <ServiceHero
          badge="E-Commerce Solutions"
          titleLine1="E-Commerce Platforms Built to"
          titleLine2={
            <>
              <span className="wk-service-hero__title-accent">Convert, Scale,</span>{' '}
              and Grow
            </>
          }
          description="Build a seamless online shopping experience with scalable e-commerce solutions tailored to your business. From custom storefronts and headless commerce to B2B portals, payment integrations, and enterprise platforms, we help businesses simplify operations and create better customer experiences."
          ctaText="Discuss Your E-Commerce Project"
          ctaHref="/contact-us"
        />

        {/* Section 02: E-Commerce Architecture Delivers */}
        <ServiceOutcomes
          id="ecommerce-outcomes"
          title={
            <>
              What Modern <span className="wk-service-outcomes__title-accent">E-Commerce Architecture</span> Delivers
            </>
          }
          subtitle="Create better shopping experiences while improving operational efficiency, customer engagement, and business scalability."
          items={ECOMMERCE_OUTCOMES}
        />

        {/* Section 03: Service Section */}
        <ServiceCapabilities
          id="ecommerce-capabilities"
          title={
            <>
              Our Full-Spectrum{' '}
              <span className="wk-capabilities__title-accent">E-Commerce Development</span>{' '}
              Services
            </>
          }
          subtitle="From headless storefronts to ERP warehouse synchronization, we engineer shopping experiences that scale effortlessly."
          items={ECOMMERCE_CAPABILITIES}
        />

        {/* Section 04: Commerce Solutions for Every Business */}
        <SoftwareForEveryBusiness
          id="ecommerce-solutions-every-business"
          titleAccent="Commerce Solutions"
          titleRest="for Every Business"
          subtitle="Choose an e-commerce solution designed around your customers, products, sales model, and operational requirements."
          items={ECOMMERCE_SOLUTIONS}
        />

        {/* Section 05: Process Section */}
        <ProvenDeliveryProcess
          title={
            <>
              Our E-Commerce{' '}
              <span className="wk-delivery-proc__title-accent">Development Process</span>
            </>
          }
          subtitle="A structured approach helps us build commerce platforms that align with your business objectives, customer expectations, and technical requirements."
          steps={ECOMMERCE_PROCESS_STEPS}
        />

        {/* Section 06: Technology Stack */}
        <TechnologyExpertise
          titlePart1="E-Commerce"
          titlePart2="Technology Stack"
          subtitle="We work with modern commerce platforms, development frameworks, and integration technologies to build reliable and scalable digital commerce solutions."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          subtitle="We build digital platforms that address operational challenges, improve customer experiences, and support measurable business outcomes."
        />

        {/* Section 08: Digital Commerce Built for Specific Verticals */}
        <DomainSpecificSolutions
          id="ecommerce-domain-solutions"
          title={
            <>
              Digital Commerce Built for{' '}
              <span className="wk-domain-sol__title-accent">Specific Verticals</span>
            </>
          }
          subtitle="We develop commerce solutions around the unique purchasing behavior, customer expectations, and operational requirements of different industries."
          engineeringLabel="Webkorps Commerce Engineering"
          domains={ECOMMERCE_DOMAINS}
        />

        {/* Section 09: Trusted by Fast-Growing Companies */}
        <BrandTrustStrip variant="services" />

        {/* Section 10: Client Testimonials */}
        <ClientTestimonials subtitle="Hear from businesses that have worked with Webkorps to develop and improve their digital platforms." />

        {/* Section 11 & 12: Frequently Asked Questions & CTA */}
        <FAQ
          id="ecommerce-faq"
          title={
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          }
          subtitle="Find answers to common questions about e-commerce development, platform selection, integrations, and ongoing support."
          items={ECOMMERCE_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Ready to Build Your Next E-Commerce Platform?',
            desc: "Turn your commerce vision into a scalable digital experience. Let's discuss your business model, platform requirements, integrations, and opportunities to improve your online customer journey.",
            buttonText: 'Book an E-Commerce Consultation',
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
