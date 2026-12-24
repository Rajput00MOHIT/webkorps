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
import { FlexibleEngagementModels } from '../../sections/about/FlexibleEngagementModels/FlexibleEngagementModels';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { FAQ } from '../../sections/home/FAQ/FAQ';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';
import {
  IT_STAFF_OUTCOMES,
  IT_STAFF_CAPABILITIES,
  IT_STAFF_SOLUTIONS,
  IT_STAFF_PROCESS_STEPS,
  IT_STAFF_ENGAGEMENT_MODELS,
  IT_STAFF_FAQS,
} from './itStaffAugmentationData';
import './ITStaffAugmentationPage.css';

export const ITStaffAugmentationPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Extend Your Engineering Team With Skilled IT Professionals | Webkorps',
      description:
        'Scale your development team faster with experienced developers, engineers, and QA specialists who integrate seamlessly with your workflows.',
      canonicalUrl: 'https://www.webkorps.com/services/it-staff-augmentation',
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-it-staff-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#it-staff-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main
        id="it-staff-main-content"
        tabIndex={-1}
        className="wk-it-staff-page__main"
      >
        {/* Section 01: Hero Section */}
        <ServiceHero
          badge="IT Staff Augmentation"
          titleLine1="Extend Your Engineering Team"
          titleLine2={
            <>
              With{' '}
              <span className="wk-service-hero__title-accent">Skilled IT Professionals</span>
            </>
          }
          description="Scale your development team faster with experienced developers, engineers, and QA specialists who integrate seamlessly with your workflows. Get the right technical talent to accelerate delivery while maintaining control over your projects."
          ctaText="Hire Dedicated Developers"
          ctaHref="/contact-us"
        />

        {/* Section 02: Why Businesses Choose Webkorps */}
        <ServiceOutcomes
          id="it-staff-outcomes"
          title={
            <>
              Get the Right Technical Talent{' '}
              <span className="wk-service-outcomes__title-accent">Without Traditional Hiring Delays</span>
            </>
          }
          subtitle="Finding experienced technical professionals takes time. Staff augmentation gives your business access to the skills you need while allowing your internal team to maintain ownership of product direction, priorities, and delivery."
          items={IT_STAFF_OUTCOMES}
        />

        {/* Section 03: On-Demand IT Talent Specializations */}
        <ServiceCapabilities
          id="it-staff-capabilities"
          title={
            <>
              Find the Right{' '}
              <span className="wk-capabilities__title-accent">Technical Expertise</span>{' '}
              for Your Project
            </>
          }
          subtitle="Access experienced professionals across key technology domains. Whether you need to fill a specific skill gap or expand your engineering capabilities, we help you identify the right talent for your requirements."
          items={IT_STAFF_CAPABILITIES}
        />

        {/* Section 04: IT Talent for Every Business Requirement */}
        <SoftwareForEveryBusiness
          id="it-staff-every-business"
          titleAccent="Flexible Engineering Resources"
          titleRest="to Support Your Growth"
          subtitle="Every project has different technical requirements and resource challenges. We help businesses access the right professionals to strengthen existing teams, fill critical skill gaps, and support evolving development priorities."
          items={IT_STAFF_SOLUTIONS}
        />

        {/* Section 05: Process */}
        <ProvenDeliveryProcess
          title={
            <>
              From Resource Requirements to{' '}
              <span className="wk-delivery-proc__title-accent">Productive Team Integration</span>
            </>
          }
          subtitle="We follow a streamlined engagement process to help you identify, evaluate, and onboard professionals who match your project requirements."
          steps={IT_STAFF_PROCESS_STEPS}
        />

        {/* Section 06: Technologies */}
        <TechnologyExpertise
          titlePart1="Access Talent Across"
          titlePart2="Modern Technology Stacks"
          subtitle="Our augmented professionals bring experience across a broad range of development technologies and engineering tools. We align candidate selection with your existing architecture, project requirements, and preferred technology stack."
        />

        {/* Section 07: Real Businesses. Real Impact. */}
        <RealBusinessesRealImpact
          title={
            <>
              Engineering Expertise That{' '}
              <span className="wk-real-impact__title-accent">Supports Business Outcomes</span>
            </>
          }
          subtitle="Our technology professionals help businesses build digital products, modernize applications, streamline operations, and strengthen development capabilities."
        />

        {/* Section 08: Flexible Engagement Models */}
        <FlexibleEngagementModels
          title={
            <>
              Advanced <span className="wk-engagement-models__title-accent">IT Staff Augmentation Models</span>{' '}
              for Seamless Business Growth
            </>
          }
          subtitle="At Webkorps, we offer adaptable IT staff augmentation solutions that empower businesses with skilled talent, flexibility, and cost-efficiency. Our structured engagement models ensure seamless collaboration, faster execution, and sustained innovation."
          models={IT_STAFF_ENGAGEMENT_MODELS}
        />

        {/* Section 09: Trusted by Fast-Growing Companies */}
        <BrandTrustStrip variant="services" />

        {/* Section 10: Client Testimonials */}
        <ClientTestimonials
          title={
            <>
              Partnerships Built on{' '}
              <span className="wk-testimonials__title-accent">Trust and Technical Excellence</span>
            </>
          }
          subtitle="Our client relationships reflect our commitment to understanding business requirements, collaborating with internal teams, and delivering dependable technology solutions."
        />

        {/* Section 11 & 12: Frequently Asked Questions & CTA */}
        <FAQ
          id="it-staff-faq"
          title={
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          }
          subtitle="Find answers to common questions about our IT staff augmentation services, hiring process, engagement models, and how our developers integrate with your existing team."
          items={IT_STAFF_FAQS}
          showCta={true}
          ctaProps={{
            title: 'Build a Stronger Engineering Team Without Hiring Limitations',
            desc: 'Get access to skilled software developers, technical specialists, and dedicated engineering teams who can work alongside your business and support your development goals. Scale your technology capabilities with the flexibility your projects demand.',
            buttonText: 'Hire Dedicated Developers',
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
