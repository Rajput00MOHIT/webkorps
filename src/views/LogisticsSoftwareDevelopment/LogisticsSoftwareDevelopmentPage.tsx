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

// Dedicated Logistics Sections
import {
  LogisticsIndustryStats,
  LogisticsEcosystem,
  LogisticsChallenges,
  LogisticsAISection,
  LogisticsIntegrations,
  LogisticsPartner,
} from './components';

// Logistics Data
import {
  LOGISTICS_ECOSYSTEM_CARDS,
  LOGISTICS_CAPABILITIES,
  LOGISTICS_BUSINESS_DOMAINS,
  LOGISTICS_PARTNER_CAPABILITIES,
  LOGISTICS_PROCESS_STEPS,
  LOGISTICS_OUTCOMES,
  LOGISTICS_FAQS,
} from './logisticsSoftwareData';

import './LogisticsSoftwareDevelopmentPage.css';

export const LogisticsSoftwareDevelopmentPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Powering the Future of Logistics Through Technology | Webkorps',
      description:
        'Transform logistics operations with custom software, real-time shipment tracking, connected systems, and intelligent automation. Webkorps helps logistics businesses improve visibility, streamline workflows, and build scalable supply chain solutions.',
      canonicalUrl: 'https://www.webkorps.com/industries/logistics',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-logistics-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#logistics-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="logistics-main-content"
        tabIndex={-1}
        className="wk-logistics-page__main"
      >
        {/* SECTION 01: Hero Section */}
        <ServiceHero
          badge="Logistics Technology Solutions"
          titleLine1={
            <span className="wk-logistics-hero-title">
              Powering the Future of{' '}
              <span className="wk-logistics-hero-word">
                L
                <span className="wk-logistics-hero-svg-badge" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="47"
                    height="47"
                    viewBox="0 0 47 47"
                    fill="none"
                    className="wk-logistics-hero-svg-img"
                  >
                    <rect width="47" height="47" rx="23.5" fill="white" />
                    <path
                      d="M20.2312 15.6929H33.7717C34.7914 15.6929 35.6181 16.5195 35.6181 17.5393V24.925C35.6181 25.9448 34.7914 26.7714 33.7717 26.7714H20.2312C19.2114 26.7714 18.3848 25.9448 18.3848 24.925V17.5393C18.3848 16.5195 19.2114 15.6929 20.2312 15.6929Z"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      stroke="#1A87C8"
                    />
                    <path
                      d="M23.3086 19.3857V23.0786M30.6943 19.3857V23.0786"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      stroke="#1A87C8"
                    />
                    <path
                      d="M30.6952 15.6929V12H23.3095V15.6929M35.619 30.4643H33.1571M33.1571 30.4643H29.4643M33.1571 30.4643V32.3107C33.1571 32.8004 32.9626 33.2701 32.6163 33.6163C32.2701 33.9626 31.8004 34.1571 31.3107 34.1571C30.821 34.1571 30.3514 33.9626 30.0051 33.6163C29.6588 33.2701 29.4643 32.8004 29.4643 32.3107V30.4643M29.4643 30.4643H22.0786M22.0786 30.4643H18.3857M22.0786 30.4643V32.3107C22.0786 32.8004 21.884 33.2701 21.5378 33.6163C21.1915 33.9626 20.7218 34.1571 20.2321 34.1571C19.7424 34.1571 19.2728 33.9626 18.9265 33.6163C18.5802 33.2701 18.3857 32.8004 18.3857 32.3107V30.4643M18.3857 30.4643H15.9238C15.5973 30.4643 15.2842 30.3346 15.0534 30.1037C14.8225 29.8729 14.6929 29.5598 14.6929 29.2333V15.0774C14.6929 14.7509 14.5632 14.4378 14.3323 14.207C14.1015 13.9761 13.7884 13.8464 13.4619 13.8464H11"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke="#1A87C8"
                    />
                  </svg>
                </span>
                gistics
              </span>
            </span>
          }
          titleLine2={
            <>
              Through <span className="wk-service-hero__title-accent">Technology</span>
            </>
          }
          description="Transform logistics operations with custom software, real-time shipment tracking, connected systems, and intelligent automation. Webkorps helps logistics businesses improve visibility, streamline workflows, and build scalable supply chain solutions."
          ctaText="Discuss Your Project"
          ctaHref="/contact-us"
        />

        {/* SECTION 02: The Numbers Shaping Today's Logistics Industry */}
        <LogisticsIndustryStats
          id="logistics-stats"
          title={
            <>
              The Numbers Shaping Today&apos;s{' '}
              <span className="wk-logistics-stats__title-accent">Logistics Industry</span>
            </>
          }
          subtitle="As supply chains become more complex, technology plays a critical role in improving operational visibility, reducing inefficiencies, and connecting logistics networks."
        />

        {/* SECTION 03: From Procurement to Delivery: One Connected Journey */}
        <LogisticsEcosystem
          title={
            <>
              From Procurement to Delivery:{' '}
              <span className="wk-logistics-eco__title-accent">One Connected Journey</span>
            </>
          }
          subtitle="Connect every stage of your logistics operations through integrated systems, real-time data, and automated workflows."
          stages={LOGISTICS_ECOSYSTEM_CARDS}
        />

        {/* SECTION 04: The Operational Challenges Holding Logistics Businesses Back */}
        <LogisticsChallenges
          title={
            <>
              The Operational Challenges Holding{' '}
              <span className="wk-logistics-ch__title-accent">Logistics Businesses Back</span>
            </>
          }
          subtitle="Growing shipment volumes, expanding carrier networks, and disconnected operational systems make it difficult to maintain efficiency and visibility across the supply chain."
        />

        {/* SECTION 05: Digital Solutions That Keep Your Logistics Moving */}
        <ServiceCapabilities
          id="logistics-solutions"
          title={
            <>
              Digital Solutions That Keep Your{' '}
              <span className="wk-capabilities__title-accent">Logistics Moving</span>
            </>
          }
          subtitle="We develop custom logistics software that connects transportation, warehousing, fleet operations, and freight management into a unified digital ecosystem."
          items={LOGISTICS_CAPABILITIES}
        />

        {/* SECTION 06: Bring Intelligence into Every Logistics Decision */}
        <LogisticsAISection
          title={
            <>
              Bring Intelligence into Every{' '}
              <span className="wk-logistics-ai__title-accent">Logistics Decision</span>
            </>
          }
          subtitle="Use artificial intelligence and predictive analytics to improve logistics planning, optimize resources, and make better operational decisions."
        />

        {/* SECTION 07: Technology Designed Around Your Logistics Business */}
        <DomainSpecificSolutions
          id="logistics-business-models"
          title={
            <>
              Technology Designed Around Your{' '}
              <span className="wk-domain-sol__title-accent">Logistics Business</span>
            </>
          }
          subtitle="Every logistics business operates differently. We build digital platforms around your transportation model, fulfillment requirements, customer workflows, and operational structure."
          engineeringLabel="Webkorps Logistics Engineering"
          domains={LOGISTICS_BUSINESS_DOMAINS}
        />

        {/* SECTION 08: Bring Every Logistics System Together */}
        <LogisticsIntegrations
          title={
            <>
              Bring Every{' '}
              <span className="wk-logistics-int__title-accent">Logistics System</span> Together
            </>
          }
          subtitle="Bring your existing business applications, transportation systems, connected devices, and external service providers together through reliable integration architecture."
        />

        {/* SECTION 09: Engineering Better Outcomes for Logistics Businesses */}
        <LogisticsPartner
          title={
            <>
              Engineering Better Outcomes for{' '}
              <span className="wk-logistics-pt__title-accent">Logistics Businesses</span>
            </>
          }
          subtitle="Build logistics platforms that align with your operational requirements, integrate with your existing systems, and support long-term business growth."
          capabilities={LOGISTICS_PARTNER_CAPABILITIES}
        />

        {/* SECTION 10: From Business Requirements to Successful Deployment */}
        <ProvenDeliveryProcess
          title={
            <>
              From Business Requirements to{' '}
              <span className="wk-process__title-accent">Successful Deployment</span>
            </>
          }
          subtitle="We follow a structured development process to turn logistics challenges into reliable digital solutions."
          steps={LOGISTICS_PROCESS_STEPS}
        />

        {/* SECTION 11: Turn Operational Complexity into Business Efficiency */}
        <ServiceOutcomes
          id="logistics-outcomes"
          title={
            <>
              Turn Operational Complexity into{' '}
              <span className="wk-service-outcomes__title-accent">Business Efficiency</span>
            </>
          }
          subtitle="Improve operational coordination, strengthen shipment visibility, and make logistics decisions with better access to business data."
          items={LOGISTICS_OUTCOMES}
        />

        {/* SECTION 12: The Technology Behind Smarter Supply Chains */}
        <TechnologyExpertise
          id="logistics-tech-stack"
          titlePart1="The Technology Behind"
          titlePart2="Smarter Supply Chains"
          subtitle="We use modern development frameworks, cloud infrastructure, connected-device technologies, and integration tools to build scalable logistics platforms."
        />

        {/* SECTION 13: Experiences That Reflect Our Commitment */}
        <BrandTrustStrip variant="services" />
        <ClientTestimonials subtitle="Hear from businesses that have worked with Webkorps to improve their technology infrastructure and digital operations." />

        {/* SECTION 14 & 15: Everything You Need to Know About Logistics Software & Final CTA */}
        <FAQ
          id="logistics-faq"
          title={
            <>
              Everything You Need to Know About{' '}
              <span className="wk-faq__title-accent">Logistics Software</span>
            </>
          }
          subtitle="Find answers to common questions about custom logistics development, transportation management, tracking, integrations, and ongoing support."
          items={LOGISTICS_FAQS}
          showCta={true}
          ctaProps={{
            title: "Let's Move Your Logistics Business Forward",
            desc: 'Connect your logistics workflows, improve operational visibility, and develop technology that supports your business as it grows.',
            buttonText: 'Discuss Your Logistics Project',
            buttonHref: '/contact-us',
          }}
        />
      </main>

      {/* SECTION 16: Global Footer & Bottom Navigation */}
      <Footer />
      <BottomNavigation />
    </div>
  );
};
