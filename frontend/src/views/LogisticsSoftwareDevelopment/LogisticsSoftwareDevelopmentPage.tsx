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
  LOGISTICS_STATS_DATA,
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
      title: 'Logistics Software Development & Fleet Tracking | Webkorps',
      description:
        'Connect dispatch, fleet tracking, warehouses and proof of delivery with custom logistics software from Webkorps.',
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
          badge="Logistics Software Development"
          titleLine1="Connect Every Shipment"
          titleLine2={
            <>
              From Pickup to <span className="wk-service-hero__title-accent">Delivery</span>
            </>
          }
          description="Webkorps builds logistics software that connects orders, fleet operations and warehouse teams. Give dispatchers an early warning when a delivery is at risk and customers a reliable arrival time."
          ctaText="Discuss Your Logistics Project"
          ctaHref="/contact-us"
        />

        {/* SECTION 02: What a Day on the Road Can Tell You */}
        <LogisticsIndustryStats
          id="logistics-stats"
          title={
            <>
              What a Day on the Road{' '}
              <span className="wk-logistics-stats__title-accent">Can Tell You</span>
            </>
          }
          subtitle="Follow a sample fleet through one shift to see where delivery capacity goes."
          featured={LOGISTICS_STATS_DATA.featured}
          items={LOGISTICS_STATS_DATA.secondary}
        />

        {/* SECTION 03: From Procurement to Proof of Delivery */}
        <LogisticsEcosystem
          title={
            <>
              From Procurement to{' '}
              <span className="wk-logistics-eco__title-accent">Proof of Delivery</span>
            </>
          }
          subtitle="Give every team the same shipment reference so a change at the dock reaches the dispatcher and the customer."
          stages={LOGISTICS_ECOSYSTEM_CARDS}
        />

        {/* SECTION 04: Where Logistics Teams Lose Time and Margin */}
        <LogisticsChallenges
          title={
            <>
              Where Logistics Teams{' '}
              <span className="wk-logistics-ch__title-accent">Lose Time and Margin</span>
            </>
          }
          subtitle="A missed pickup can affect every stop that follows. These gaps make it harder to recover the schedule."
        />

        {/* SECTION 05: Our Comprehensive End-to-End Logistics Management Software for the Logistics Sector */}
        <ServiceCapabilities
          id="logistics-solutions"
          title={
            <>
              Our Comprehensive End-to-End Logistics{' '}
              <span className="wk-capabilities__title-accent">
                Management Software for the Logistics Sector
              </span>
            </>
          }
          subtitle="At Webkorps, a premier logistics software development company specializing in logistics software development, we offer custom logistics solutions designed to optimize transportation, fleet, warehouse, and supply chain management. Our AI-driven technology enhances route optimization, real-time tracking, and inventory control, while IoT-enabled asset tracking and predictive analytics drive efficiency, scalability, and data-driven decision-making."
          items={LOGISTICS_CAPABILITIES}
        />

        {/* SECTION 06: AI for Dispatch and Supply Chain Planning */}
        <LogisticsAISection
          title={
            <>
              AI for Dispatch and{' '}
              <span className="wk-logistics-ai__title-accent">Supply Chain Planning</span>
            </>
          }
          subtitle="Use operating history to anticipate delays and decide which shipment needs attention first."
        />

        {/* SECTION 07: Software for Every Logistics Business Model */}
        <DomainSpecificSolutions
          id="logistics-business-models"
          title={
            <>
              Software for Every{' '}
              <span className="wk-domain-sol__title-accent">Logistics Business Model</span>
            </>
          }
          subtitle="See how Webkorps adapts the same shipment data to the work each team owns."
          engineeringLabel="How We Help"
          domains={LOGISTICS_BUSINESS_DOMAINS}
        />

        {/* SECTION 08: Connect Your Logistics Systems */}
        <LogisticsIntegrations
          title={
            <>
              Connect Your{' '}
              <span className="wk-logistics-int__title-accent">Logistics Systems</span>
            </>
          }
          subtitle="Keep orders, inventory and shipment status consistent across the applications your teams already use."
        />

        {/* SECTION 09: Why Webkorps is Your Trusted Partner */}
        <LogisticsPartner
          title={
            <>
              Why Webkorps is Your Trusted Partner for{' '}
              <span className="wk-logistics-pt__title-accent">
                Innovative Logistics Software Development Solutions
              </span>
            </>
          }
          subtitle="Webkorps excels in customized logistics software development, providing advanced supply chain solutions that streamline operations, enhance efficiency, and facilitate business growth. Our innovative technology enables real-time tracking, automates workflows, and ensures cost-effective logistics management, promoting seamless coordination and optimized performance for organizations of varying sizes."
          capabilities={LOGISTICS_PARTNER_CAPABILITIES}
        />

        {/* SECTION 10: Our End-to-End Logistics Software Development Process */}
        <ProvenDeliveryProcess
          title={
            <>
              Our End-to-End{' '}
              <span className="wk-process__title-accent">
                Logistics Software Development Process
              </span>{' '}
              for Seamless Operations
            </>
          }
          subtitle="At Webkorps, we adopt a strategic, agile-driven methodology for the development of logistics software, guaranteeing high performance, scalability, and real-time efficacy. Our specialization in logistics and transportation software development empowers us to create robust, future-oriented logistics solutions that optimize operations and improve supply chain visibility."
          steps={LOGISTICS_PROCESS_STEPS}
        />

        {/* SECTION 11: How Connected Logistics Operations Perform */}
        <ServiceOutcomes
          id="logistics-outcomes"
          title={
            <>
              How Connected{' '}
              <span className="wk-service-outcomes__title-accent">Logistics Operations Perform</span>
            </>
          }
          subtitle="Follow each measure by lane, customer or depot to see where a change is working."
          items={LOGISTICS_OUTCOMES}
        />

        {/* SECTION 12: Technology Behind Our Logistics Solutions */}
        <TechnologyExpertise
          id="logistics-tech-stack"
          titlePart1="Technology Behind"
          titlePart2="Our Logistics Solutions"
          subtitle="We select tools to fit your current systems, user needs and operating environment."
        />

        {/* SECTION 13: Client Logo Strip & Client Feedback */}
        <BrandTrustStrip variant="services" />
        <ClientTestimonials
          title={
            <>
              What Our Clients Say About <span className="wk-testimonials__title-accent">Webkorps</span>
            </>
          }
          subtitle="Clients share how their teams use the software we built together."
        />

        {/* SECTION 14 & 15: Logistics Software Development FAQs & Final CTA */}
        <FAQ
          id="logistics-faq"
          title={
            <>
              Everything You Need to Know:{' '}
              <span className="wk-faq__title-accent">Logistics Software Development FAQs</span>
            </>
          }
          subtitle="Find answers to common questions about AI-powered logistics software, fleet management, last-mile delivery, and compliance."
          items={LOGISTICS_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Connect Your Logistics Operations',
            desc: "Bring us a route, a fulfillment process or a carrier integration that needs attention. We'll help map the first release.",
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
