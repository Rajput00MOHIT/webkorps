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

// Healthcare Data
import {
  HEALTHCARE_CAPABILITIES,
  HEALTHCARE_BUSINESS_DOMAINS,
  HEALTHCARE_OUTCOMES,
  HEALTHCARE_FAQS,
  HEALTHCARE_STATS,
  HEALTHCARE_ECOSYSTEM_STAGES,
  HEALTHCARE_CHALLENGES,
  HEALTHCARE_AI_USE_CASES,
  HEALTHCARE_PARTNER_CAPABILITIES,
  HEALTHCARE_PROCESS_STEPS,
  aiHealthImg,
  hospitalImg,
} from './healthcareData';

import './HealthcarePage.css';

export const HealthcarePage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Healthcare Software Development & EHR Integration | Webkorps',
      description:
        'Build patient portals, telehealth apps and remote monitoring software that connect with your existing healthcare systems.',
      canonicalUrl: 'https://www.webkorps.com/industries/healthcare',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-health-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#health-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main id="health-main-content" tabIndex={-1} className="wk-health-page__main">
        {/* SECTION 01: Hero Section */}
        <ServiceHero
          badge="Healthcare Software Development"
          titleLine1={
            <span className="wk-health-hero-title">
              Connect Patients and{' '}
              <span className="wk-health-hero-word">
                C
                <span className="wk-health-hero-svg-badge" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="47"
                    height="47"
                    viewBox="0 0 47 47"
                    fill="none"
                    className="wk-health-hero-svg-img"
                  >
                    <rect width="47" height="47" rx="23.5" fill="white" />
                    <path
                      d="M23.5 16V31M16 23.5H31"
                      stroke="#1887C9"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                are Teams
              </span>
            </span>
          }
          titleLine2={
            <>
              Across <span className="wk-service-hero__title-accent">Every Visit</span>
            </>
          }
          description="Webkorps develops patient portals, telehealth applications and connected health records. Help patients book care and give clinicians the information they need for follow-up."
          ctaText="Discuss Your Healthcare Project"
          ctaHref="/contact-us"
        />

        {/* SECTION 02: Where Patients Encounter Delays */}
        <LogisticsIndustryStats
          id="healthcare-stats"
          title={
            <>
              Where Patients <span className="wk-logistics-stats__title-accent">Encounter Delays</span>
            </>
          }
          subtitle="Follow an example clinic through a day of appointments, from registration to follow-up."
          featured={HEALTHCARE_STATS.featured}
          items={HEALTHCARE_STATS.secondary}
        />

        {/* SECTION 03: From Patient Registration to Follow-Up Care */}
        <LogisticsEcosystem
          id="healthcare-ecosystem"
          title={
            <>
              From Patient Registration to{' '}
              <span className="wk-logistics-eco__title-accent">Follow-Up Care</span>
            </>
          }
          subtitle="Connect appointments, clinical records and care team tasks so patients can move between services without repeating their history."
          stages={HEALTHCARE_ECOSYSTEM_STAGES}
        />

        {/* SECTION 04: What Slows Down Care Delivery */}
        <LogisticsChallenges
          id="healthcare-challenges"
          title={
            <>
              What Slows Down <span className="wk-logistics-ch__title-accent">Care Delivery</span>
            </>
          }
          subtitle="Delays often begin when records, responsibilities or appointment details fail to follow the patient."
          items={HEALTHCARE_CHALLENGES}
        />

        {/* SECTION 05: Our Comprehensive End-to-End Custom Healthcare Software Solutions for The Healthcare Industry */}
        <ServiceCapabilities
          id="healthcare-solutions"
          title={
            <>
              Our Comprehensive End-to-End Custom Healthcare{' '}
              <span className="wk-capabilities__title-accent">
                Software Solutions for The Healthcare Industry
              </span>
            </>
          }
          subtitle="Webkorps specializes in custom healthcare software development, providing AI-driven, scalable, and secure solutions for healthcare providers. From telemedicine to patient engagement, our cutting-edge technology optimizes operational efficiency, ensures regulatory compliance, and enhances patient care, enabling seamless digital transformation in the healthcare industry."
          items={HEALTHCARE_CAPABILITIES}
        />

        {/* SECTION 06: How AI Supports Clinical and Administrative Teams */}
        <LogisticsAISection
          id="healthcare-ai"
          title={
            <>
              How AI Supports{' '}
              <span className="wk-logistics-ai__title-accent">Clinical and Administrative Teams</span>
            </>
          }
          subtitle="Use AI to prepare drafts, prioritize work and find missing information. Clinicians retain responsibility for care decisions."
          image={aiHealthImg}
          useCases={HEALTHCARE_AI_USE_CASES}
        />

        {/* SECTION 07: Healthcare Software for Different Care Settings */}
        <DomainSpecificSolutions
          id="healthcare-business-models"
          title={
            <>
              Healthcare Software for{' '}
              <span className="wk-domain-sol__title-accent">Different Care Settings</span>
            </>
          }
          subtitle="Choose the setting that best reflects your patients, clinical staff and operational needs."
          engineeringLabel="How Webkorps Helps"
          domains={HEALTHCARE_BUSINESS_DOMAINS}
        />

        {/* SECTION 08: Why Webkorps Is Your Trusted Partner */}
        <LogisticsPartner
          id="healthcare-partner"
          title={
            <>
              Why Webkorps Is Your Trusted Partner for{' '}
              <span className="wk-logistics-pt__title-accent">
                Cutting-Edge Healthcare Software Development Solutions
              </span>
            </>
          }
          subtitle="Webkorps specializes in custom healthcare software development, providing AI-powered, scalable, and secure solutions for hospitals, clinics, and healthcare enterprises. Our expertise ensures seamless integration, enhanced operational efficiency, real-time data access, and strict compliance with global healthcare regulations, empowering providers to deliver superior patient care."
          image={hospitalImg}
          capabilities={HEALTHCARE_PARTNER_CAPABILITIES}
        />

        {/* SECTION 09: Healthcare Delivery Process */}
        <ProvenDeliveryProcess
          title={
            <>
              Building Secure and Compliant Solutions:{' '}
              <span className="wk-process__title-accent">
                Our Healthcare Software Development Process
              </span>
            </>
          }
          subtitle="At Webkorps, we follow a structured, agile-driven healthcare software development process to ensure compliance, scalability, and seamless integration. Our expertise in custom healthcare software development services enables us to deliver secure, AI-powered, and HIPAA-compliant healthcare solutions tailored to providers' needs."
          steps={HEALTHCARE_PROCESS_STEPS}
        />

        {/* SECTION 10: Measuring Improvements in Care Delivery */}
        <ServiceOutcomes
          id="healthcare-outcomes"
          title={
            <>
              Measuring Improvements in{' '}
              <span className="wk-service-outcomes__title-accent">Care Delivery</span>
            </>
          }
          subtitle="Compare workflows before and after rollout while checking safety and access across patient groups."
          items={HEALTHCARE_OUTCOMES}
        />

        {/* SECTION 11: Technology Behind Our Healthcare Solutions */}
        <TechnologyExpertise
          id="healthcare-tech-stack"
          titlePart1="Technology Behind"
          titlePart2="Our Healthcare Solutions"
          subtitle="We select tools to fit your current systems, user needs and operating environment."
        />

        {/* SECTION 12: Client Logo Strip & Client Feedback */}
        <BrandTrustStrip variant="services" />
        <ClientTestimonials
          title={
            <>
              What Our Clients Say About <span className="wk-testimonials__title-accent">Webkorps</span>
            </>
          }
          subtitle="Clients share how their teams use the software we built together."
        />

        {/* SECTION 13: Everything You Need to Know: Healthcare Software Development FAQs & CTA */}
        <FAQ
          id="healthcare-faq"
          title={
            <>
              Everything You Need to Know:{' '}
              <span className="wk-faq__title-accent">Healthcare Software Development FAQs</span>
            </>
          }
          subtitle="Find answers to common questions about custom healthcare software development, HIPAA compliance, integrations, and costs."
          items={HEALTHCARE_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Plan Your Next Healthcare Application',
            desc: 'Tell us which part of the patient journey you want to improve and which clinical systems it needs to connect with.',
            buttonText: 'Discuss Your Healthcare Project',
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
