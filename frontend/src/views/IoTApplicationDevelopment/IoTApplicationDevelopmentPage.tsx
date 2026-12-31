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
  IOT_APP_OUTCOMES,
  IOT_APP_CAPABILITIES,
  IOT_APP_SOLUTIONS,
  IOT_APP_PROCESS_STEPS,
  IOT_APP_DOMAINS,
  IOT_APP_FAQS,
} from './iotApplicationDevelopmentData';
import './IoTApplicationDevelopmentPage.css';

export const IoTApplicationDevelopmentPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Build Smarter, Connected, and Scalable IoT Ecosystems | Webkorps',
      description:
        'Connect devices, collect real-time data, and transform physical operations into actionable business intelligence.',
      canonicalUrl: 'https://www.webkorps.com/services/iot-application-development',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-iot-app-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#iot-app-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="iot-app-main-content"
        tabIndex={-1}
        className="wk-iot-app-page__main"
      >
        {/* Section 01: Hero Section */}
        <ServiceHero
          badge="IoT Solutions"
          titleLine1="Build Smarter, Connected, and"
          titleLine2={
            <>
              Scalable{' '}
              <span className="wk-service-hero__title-accent">IoT Ecosystems</span>
            </>
          }
          description="Connect devices, collect real-time data, and transform physical operations into actionable business intelligence. Our IoT application development services help businesses build secure, connected ecosystems through smart device integration, edge computing, cloud platforms, and intelligent data analytics."
          ctaText="Discuss Your IoT Project"
          ctaHref="/contact-us"
        />

        {/* Section 02: What the Right IoT Solution Unlocks */}
        <ServiceOutcomes
          id="iot-app-outcomes"
          title={
            <>
              Turn Connected Devices Into{' '}
              <span className="wk-service-outcomes__title-accent">Measurable Business Value</span>
            </>
          }
          subtitle="An effective IoT ecosystem does more than connect devices. It helps businesses understand what's happening across their operations, spot potential issues, and respond faster and more accurately."
          items={IOT_APP_OUTCOMES}
        />

        {/* Section 03: Comprehensive IoT Engineering Capabilities */}
        <ServiceCapabilities
          id="iot-app-capabilities"
          title={
            <>
              End-to-End IoT Development{' '}
              <span className="wk-capabilities__title-accent">From Device to Cloud</span>
            </>
          }
          subtitle="We engineer complete IoT ecosystems that bring together hardware, embedded software, connectivity, cloud infrastructure, and application interfaces."
          items={IOT_APP_CAPABILITIES}
        />

        {/* Section 04: IoT Systems for Every Business */}
        <SoftwareForEveryBusiness
          id="iot-solutions-every-business"
          titleAccent="Connected Solutions"
          titleRest="Designed Around Real Operational Needs"
          subtitle="We develop IoT applications that connect physical assets with digital platforms, helping businesses improve monitoring, automation, and operational intelligence."
          items={IOT_APP_SOLUTIONS}
        />

        {/* Section 05: Development Process */}
        <ProvenDeliveryProcess
          title={
            <>
              From Product Concept to{' '}
              <span className="wk-delivery-proc__title-accent">Connected Deployment</span>
            </>
          }
          subtitle="We follow a structured engineering process to develop IoT solutions that align with your hardware requirements, connectivity needs, business goals, and deployment environment."
          steps={IOT_APP_PROCESS_STEPS}
        />

        {/* Section 06: Technology Stack */}
        <TechnologyExpertise
          titlePart1="The Technologies Behind"
          titlePart2="Connected Intelligence"
          subtitle="We use established IoT protocols, embedded development technologies, cloud platforms, and data management tools to build connected solutions suited to different hardware and operational environments."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          title={
            <>
              Building Digital Solutions That{' '}
              <span className="wk-real-impact__title-accent">Solve Business Challenges</span>
            </>
          }
          subtitle="We help organizations address operational challenges through connected applications, intelligent automation, and integrated digital platforms."
        />

        {/* Section 08: Industry Section */}
        <DomainSpecificSolutions
          id="iot-domain-solutions"
          title={
            <>
              Industry-Specific IoT Applications That{' '}
              <span className="wk-domain-sol__title-accent">Improve Operational Performance</span>
            </>
          }
          subtitle="From manufacturing facilities to connected healthcare environments, we build IoT solutions around industry-specific equipment, workflows, and data requirements."
          engineeringLabel="Webkorps IoT Engineering"
          domains={IOT_APP_DOMAINS}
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
          subtitle="Our client relationships reflect our focus on understanding business requirements, developing practical solutions, and supporting long-term digital initiatives."
        />

        {/* Section 11 & 12: Frequently Asked Questions & CTA */}
        <FAQ
          id="iot-app-faq"
          title={
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          }
          subtitle="Learn more about our IoT hardware protocols, cloud architectures, device security, and PoC delivery."
          items={IOT_APP_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Have an IoT Product or Connected Device Idea?',
            desc: "Let's explore how hardware, software, and cloud technologies can work together to bring your connected product or industrial IoT initiative to life.",
            buttonText: 'Book an IoT Strategy Session',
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
