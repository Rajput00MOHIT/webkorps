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

// FinTech Data
import {
  FINTECH_CAPABILITIES,
  FINTECH_BUSINESS_DOMAINS,
  FINTECH_OUTCOMES,
  FINTECH_FAQS,
  FINTECH_STATS,
  FINTECH_ECOSYSTEM_STAGES,
  FINTECH_CHALLENGES,
  FINTECH_AI_USE_CASES,
  FINTECH_PARTNER_CAPABILITIES,
  FINTECH_PROCESS_STEPS,
  aiPreviewImg,
  partnerVisualImg,
} from './fintechData';

import './FintechPage.css';

export const FintechPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'FinTech Software Development & Banking Solutions | Webkorps',
      description:
        'Webkorps develops custom banking apps, digital wallets, payment gateways and lending platforms with real-time transaction tracking and fraud detection.',
      canonicalUrl: 'https://www.webkorps.com/industries/fintech',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-fintech-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#fintech-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main id="fintech-main-content" tabIndex={-1} className="wk-fintech-page__main">
        {/* SECTION 01: Hero Section */}
        <ServiceHero
          badge="FinTech & Banking Solutions"
          titleLine1={
            <span className="wk-fintech-hero-title">
              Build Smarter{' '}
              <span className="wk-fintech-hero-word">
                F
                <span className="wk-fintech-hero-svg-badge" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="47"
                    height="47"
                    viewBox="0 0 47 47"
                    fill="none"
                    className="wk-fintech-hero-svg-img"
                  >
                    <rect width="47" height="47" rx="23.5" fill="white" />
                    <path
                      d="M14 20L23.5 14L33 20V32C33 32.5304 32.7893 33.0391 32.4142 33.4142C32.0391 33.7893 31.5304 34 31 34H16C15.4696 34 14.9609 33.7893 14.5858 33.4142C14.2107 33.0391 14 32.5304 14 32V20Z"
                      stroke="#1887C9"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M20 34V24H27V34"
                      stroke="#1887C9"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                inTech
              </span>
            </span>
          }
          titleLine2={
            <>
              Solutions for <span className="wk-service-hero__title-accent">Digital Banking</span>
            </>
          }
          description="Simplify payments, automate financial operations and deliver a better digital banking experience. Webkorps develops custom software for banks, payment providers and digital lenders."
          ctaText="Discuss Your Project"
          ctaHref="/contact-us"
        />

        {/* SECTION 02: The Numbers Shaping Digital Financial Services */}
        <LogisticsIndustryStats
          id="fintech-stats"
          title={
            <>
              The Numbers Shaping{' '}
              <span className="wk-logistics-stats__title-accent">Digital Financial Services</span>
            </>
          }
          subtitle="As more customers bank, save and pay on their phones, financial institutions need to connect mobile experiences with the systems that manage accounts and transactions."
          featured={FINTECH_STATS.featured}
          items={FINTECH_STATS.secondary}
        />

        {/* SECTION 03: From Account Opening to Connected Financial Services */}
        <LogisticsEcosystem
          id="fintech-ecosystem"
          title={
            <>
              From Account Opening to{' '}
              <span className="wk-logistics-eco__title-accent">Connected Financial Services</span>
            </>
          }
          subtitle="Connect customer onboarding, banking operations, payments and partner applications so customers can manage their finances in one place."
          stages={FINTECH_ECOSYSTEM_STAGES}
        />

        {/* SECTION 04: Operational Challenges Slowing Down Financial Institutions */}
        <LogisticsChallenges
          id="fintech-challenges"
          title={
            <>
              Operational Challenges Slowing Down{' '}
              <span className="wk-logistics-ch__title-accent">Financial Institutions</span>
            </>
          }
          subtitle="As transaction volumes grow, disconnected banking systems and manual processes make it harder to serve customers and manage financial risk."
          items={FINTECH_CHALLENGES}
        />

        {/* SECTION 05: Empowering Financial Services with Innovative FinTech Software Development Solutions */}
        <ServiceCapabilities
          id="fintech-solutions"
          title={
            <>
              Empowering Financial Services with Innovative{' '}
              <span className="wk-capabilities__title-accent">
                FinTech Software Development Solutions
              </span>
            </>
          }
          subtitle="At Webkorps, we specialize in FinTech software development, delivering secure, scalable, and custom solutions. Our FinTech software development services optimize financial operations, enhance user experiences, and ensure regulatory compliance, empowering businesses to streamline processes, reduce risks, and drive long-term growth."
          items={FINTECH_CAPABILITIES}
        />

        {/* SECTION 06: Smarter Financial Operations with AI */}
        <LogisticsAISection
          id="fintech-ai"
          title={
            <>
              Smarter Financial Operations <span className="wk-logistics-ai__title-accent">with AI</span>
            </>
          }
          subtitle="Help your teams identify emerging risks, review applications and resolve payment discrepancies with insights from the financial data they already use."
          image={aiPreviewImg}
          useCases={FINTECH_AI_USE_CASES}
        />

        {/* SECTION 07: FinTech Solutions Built Around Your Business Model */}
        <DomainSpecificSolutions
          id="fintech-business-models"
          title={
            <>
              FinTech Solutions Built Around{' '}
              <span className="wk-domain-sol__title-accent">Your Business Model</span>
            </>
          }
          subtitle="We tailor banking, payment and lending platforms to the customers you serve, the partners you work with and the way your teams operate."
          engineeringLabel="How Webkorps Helps"
          domains={FINTECH_BUSINESS_DOMAINS}
        />

        {/* SECTION 08: Why Webkorps is Your Trusted Partner */}
        <LogisticsPartner
          id="fintech-partner"
          title={
            <>
              Why Webkorps is Your Trusted Partner for{' '}
              <span className="wk-logistics-pt__title-accent">
                FinTech Software Development Solutions
              </span>
            </>
          }
          subtitle="At Webkorps, we specialize in delivering custom FinTech software solutions designed to enhance financial operations, ensure regulatory compliance, and drive business growth. Leveraging AI, blockchain, and cloud technologies, we empower financial institutions to optimize processes, mitigate risks, and deliver superior customer experiences."
          image={partnerVisualImg}
          capabilities={FINTECH_PARTNER_CAPABILITIES}
        />

        {/* SECTION 09: FinTech Delivery Process */}
        <ProvenDeliveryProcess
          title={
            <>
              Our End-to-End{' '}
              <span className="wk-process__title-accent">
                FinTech Software Development Process
              </span>{' '}
              for High-Performance Solutions
            </>
          }
          subtitle="At Webkorps, we follow an agile-driven approach to FinTech software development, ensuring secure, scalable, and high-performing financial solutions. Our streamlined development process leverages advanced technologies and regulatory compliance to deliver innovative FinTech software that enhances operational efficiency, drives business growth, and ensures seamless financial management."
          steps={FINTECH_PROCESS_STEPS}
        />

        {/* SECTION 10: How Connected Financial Software Supports Business Growth */}
        <ServiceOutcomes
          id="fintech-outcomes"
          title={
            <>
              How Connected Financial Software{' '}
              <span className="wk-service-outcomes__title-accent">Supports Business Growth</span>
            </>
          }
          subtitle="Give customers a smoother payment experience and help operations teams manage higher transaction volumes with less manual effort."
          items={FINTECH_OUTCOMES}
        />

        {/* SECTION 11: Technologies Behind Our FinTech Solutions */}
        <TechnologyExpertise
          id="fintech-tech-stack"
          titlePart1="Technologies Behind"
          titlePart2="Our FinTech Solutions"
          subtitle="We select frameworks, cloud services and integration tools based on your banking infrastructure, transaction volumes and data protection requirements."
        />

        {/* SECTION 12: Client Logo Strip & Client Feedback */}
        <BrandTrustStrip variant="services" />
        <ClientTestimonials
          subtitle="Hear from clients about their experience working with Webkorps on customer checkout, digital payments and business operations."
        />

        {/* SECTION 13: Everything You Need to Know: FinTech Software Development FAQs & CTA */}
        <FAQ
          id="fintech-faq"
          title={
            <>
              Everything You Need to Know:{' '}
              <span className="wk-faq__title-accent">FinTech Software Development FAQs</span>
            </>
          }
          subtitle="Find answers to common questions about FinTech software security, integrations, compliance, and scalability."
          items={FINTECH_FAQS}
          showCta={true}
          ctaProps={{
            title: "Let's Build Your Next FinTech Solution",
            desc: "Whether you're launching a digital wallet, expanding payment options or upgrading your core banking software, our team can help you plan the next release.",
            buttonText: 'Discuss Your FinTech Project',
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
