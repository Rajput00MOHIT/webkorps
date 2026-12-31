'use client';

import React, { useEffect } from 'react';
import { Header } from '../../sections/home/Header/Header';
import { Footer } from '../../sections/home/Footer/Footer';
import { BottomNavigation } from '../../components/BottomNavigation';
import { ServiceHero } from '../../components/ServiceHero';
import { ServiceCapabilities } from '../../components/ServiceCapabilities';
import { DomainSpecificSolutions } from '../../components/DomainSpecificSolutions';
import { ProvenDeliveryProcess } from '../../sections/custom-software/ProvenDeliveryProcess';
import { ServiceOutcomes } from '../../components/ServiceOutcomes';
import { TechnologyExpertise } from '../../sections/technologies/TechnologyExpertise/TechnologyExpertise';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { FAQ } from '../../sections/home/FAQ/FAQ';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';

// Reusing Universal Logistics Components
import {
  LogisticsIndustryStats,
  LogisticsEcosystem,
  LogisticsChallenges,
  LogisticsAISection,
  LogisticsPartner,
} from '../LogisticsSoftwareDevelopment/components';

// Retail Data
import {
  RETAIL_CAPABILITIES,
  RETAIL_BUSINESS_DOMAINS,
  RETAIL_OUTCOMES,
  RETAIL_FAQS,
  RETAIL_STATS,
  RETAIL_ECOSYSTEM_STAGES,
  RETAIL_CHALLENGES,
  RETAIL_AI_USE_CASES,
  RETAIL_PARTNER_CAPABILITIES,
  RETAIL_DELIVERY_STEPS,
  catalogSearchImg,
  storefrontImg,
} from './retailEcommerceData';

import './RetailEcommercePage.css';

export const RetailEcommercePage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Retail & E-Commerce Software Development | Webkorps',
      description:
        'Build connected storefronts, retail apps and order management software for online sales, store pickup, inventory and returns.',
      canonicalUrl: 'https://www.webkorps.com/industries/retail-ecommerce',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-retail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#retail-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main id="retail-main-content" tabIndex={-1} className="wk-retail-page__main">
        {/* SECTION 01: Hero Section */}
        <ServiceHero
          badge="Retail & E-Commerce Development"
          titleLine1={
            <span className="wk-retail-hero-title">
              Connect Online{' '}
              <span className="wk-retail-hero-word">
                Sh
                <span className="wk-retail-hero-svg-badge" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="47"
                    height="47"
                    viewBox="0 0 47 47"
                    fill="none"
                    className="wk-retail-hero-svg-img"
                  >
                    <rect width="47" height="47" rx="23.5" fill="white" />
                    <path
                      d="M16 19H31L29 29H18L16 19Z"
                      stroke="#1887C9"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20 19V16C20 14.8954 20.8954 14 22 14H25C26.1046 14 27 14.8954 27 16V19"
                      stroke="#1887C9"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                pping
              </span>
            </span>
          }
          titleLine2={
            <>
              With <span className="wk-service-hero__title-accent">In-Store Service</span>
            </>
          }
          description="Webkorps develops storefronts, retail apps and order management systems that keep product availability, payments and returns consistent across every sales channel."
          ctaText="Discuss Your Retail Project"
          ctaHref="/contact-us"
        />

        {/* SECTION 02: Market Intelligence & Stats */}
        <LogisticsIndustryStats
          id="retail-stats"
          title={
            <>
              What Happens Between{' '}
              <span className="wk-logistics-stats__title-accent">Search and Delivery?</span>
            </>
          }
          subtitle="Explore a sample retail order funnel to see where shoppers need help and where staff need better stock information."
          featured={RETAIL_STATS.featured}
          items={RETAIL_STATS.secondary}
        />

        {/* SECTION 03: How the Retail Ecosystem Works (GSAP Horizontal Scroll) */}
        <LogisticsEcosystem
          id="retail-ecosystem"
          title={
            <>
              From Product Search to{' '}
              <span className="wk-logistics-eco__title-accent">Repeat Purchase</span>
            </>
          }
          subtitle="Keep product, order and loyalty information available whether customers shop online, in an app or at the counter."
          stages={RETAIL_ECOSYSTEM_STAGES}
        />

        {/* SECTION 04: Real Challenges in Retail & E-Commerce */}
        <LogisticsChallenges
          id="retail-challenges"
          title={
            <>
              What Gets in the Way{' '}
              <span className="wk-logistics-ch__title-accent">of a Sale?</span>
            </>
          }
          subtitle="A shopper may find the right product online and still leave when the delivery date or price changes at checkout."
          items={RETAIL_CHALLENGES}
        />

        {/* SECTION 05: Achieve Operational Excellence with Our Tailored Retail Software Solutions */}
        <ServiceCapabilities
          id="retail-solutions"
          title={
            <>
              Achieve Operational Excellence with Our{' '}
              <span className="wk-capabilities__title-accent">
                Tailored Retail Software Solutions
              </span>
            </>
          }
          subtitle="At Webkorps, a leading retail software development company, we specialize in delivering innovative retail software solutions that enhance operational efficiency, boost customer engagement, and optimize inventory management. Our custom retail solutions enable seamless omnichannel integration, real-time data insights, and personalized customer experiences to drive business growth."
          items={RETAIL_CAPABILITIES}
        />

        {/* SECTION 06: How AI Is Transforming Retail */}
        <LogisticsAISection
          id="retail-ai"
          title={
            <>
              How AI Supports{' '}
              <span className="wk-logistics-ai__title-accent">Retail Decisions</span>
            </>
          }
          subtitle="Help merchandising teams understand demand, improve product discovery and handle common service requests."
          image={catalogSearchImg}
          useCases={RETAIL_AI_USE_CASES}
        />

        {/* SECTION 07: Solutions for Different Retail Business Models */}
        <DomainSpecificSolutions
          id="retail-business-models"
          title={
            <>
              Commerce Platforms for{' '}
              <span className="wk-domain-sol__title-accent">Different Sales Models</span>
            </>
          }
          subtitle="Choose how you sell to see the workflows Webkorps can connect."
          engineeringLabel="How We Help"
          domains={RETAIL_BUSINESS_DOMAINS}
        />

        {/* SECTION 08: Your Technology Partner for Retail */}
        <LogisticsPartner
          id="retail-partner"
          title={
            <>
              Why Choose Webkorps for{' '}
              <span className="wk-logistics-pt__title-accent">
                Custom Retail Software Development Solutions
              </span>
            </>
          }
          subtitle="Webkorps specializes in delivering innovative retail software development solutions that streamline business operations, boost efficiency, and improve customer engagement. Our tailored solutions optimize inventory management, enhance decision-making, and drive business growth, ensuring long-term profitability in a highly competitive retail environment."
          image={storefrontImg}
          capabilities={RETAIL_PARTNER_CAPABILITIES}
        />

        {/* SECTION 09: Commerce Delivery Process */}
        <ProvenDeliveryProcess
          title={
            <>
              Step-by-Step Retail Software{' '}
              <span className="wk-delivery-proc__title-accent">
                Development Process for Maximum Efficiency
              </span>
            </>
          }
          subtitle="At Webkorps, our structured retail software development process ensures seamless development, deployment, and optimization of scalable retail solutions. We deliver innovative, AI-driven retail software that enhances demand forecasting, product placement, and operational efficiency, driving business growth and improved customer experiences."
          steps={RETAIL_DELIVERY_STEPS}
        />

        {/* SECTION 10: Measurable Commerce Outcomes */}
        <ServiceOutcomes
          id="retail-outcomes"
          title={
            <>
              Measure Retail{' '}
              <span className="wk-service-outcomes__title-accent">Performance Across Channels</span>
            </>
          }
          subtitle="Track the customer journey from product search to successful delivery."
          items={RETAIL_OUTCOMES}
        />

        {/* SECTION 11: Future-Ready Retail Tech Stack */}
        <TechnologyExpertise
          id="retail-tech-stack"
          titlePart1="Technology Behind Our"
          titlePart2="Retail & E-Commerce Solutions"
          subtitle="We select tools to fit your current systems, user needs and operating environment."
        />

        {/* SECTION 12: Relevant Case Studies & Client Trust */}
        <BrandTrustStrip variant="services" />
        <ClientTestimonials
          title={
            <>
              What <span className="wk-testimonials__title-accent">Our Clients</span> Say About
              Webkorps
            </>
          }
          subtitle="Clients share how their teams use the software we built together."
        />

        {/* SECTION 13: Frequently Asked Questions & Primary CTA */}
        <FAQ
          id="retail-faq"
          title={
            <>
              Everything You Need to Know:{' '}
              <span className="wk-faq__title-accent">Retail Software Development FAQs</span>
            </>
          }
          subtitle="Clear answers to common questions about custom retail software, omnichannel integration, and post-launch support."
          items={RETAIL_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Plan Your Next Retail Release',
            desc: 'Share the channels you sell through and the order, inventory or checkout problem you want to solve first.',
            buttonText: 'Discuss Your Retail Project',
            buttonHref: '/contact-us',
          }}
        />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};
