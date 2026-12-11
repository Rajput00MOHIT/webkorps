'use client';

import React, { useEffect } from 'react';
import { Header } from '../../sections/home/Header/Header';
import { ServicesHero } from '../../sections/services/ServicesHero/ServicesHero';
import { ServicesGrid } from '../../sections/services/ServicesGrid/ServicesGrid';
import { AgileWorkflow } from '../../sections/services/AgileWorkflow/AgileWorkflow';
import { NeedPartnerCallout } from '../../sections/home/NeedPartnerCallout/NeedPartnerCallout';
import { ServicesIndustries } from '../../sections/services/ServicesIndustries/ServicesIndustries';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { FAQ } from '../../sections/home/FAQ/FAQ';
import { FAQItemData } from '../../sections/home/FAQ/faqData';
import { Footer } from '../../sections/home/Footer/Footer';
import { BottomNavigation } from '../../components/BottomNavigation';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';
import './ServicesPage.css';

const SERVICES_FAQ_ITEMS: FAQItemData[] = [
  {
    id: 'faq-services-provide',
    question: 'What services do you actually provide?',
    answer:
      'We focus on building and scaling digital products, including custom software, web applications, mobile apps, AI and machine learning solutions, cloud applications, enterprise systems, and IoT platforms. We also provide IT staff augmentation and managed IT services. We first understand your business requirements and define the right scope before recommending an approach.',
    isApproved: true,
  },
  {
    id: 'faq-project-cost',
    question: 'How do you decide project cost?',
    answer:
      'Project costs depend on factors such as complexity, features, technology requirements, integrations, development timeline, and resource needs. After understanding your requirements, we define the scope and provide a tailored estimate aligned with your business objectives.',
    isApproved: true,
  },
  {
    id: 'faq-project-timeline',
    question: 'How long does a typical project take?',
    answer:
      'Project timelines vary depending on the scope, functionality, and technical complexity. Smaller projects may take a few weeks, while larger enterprise solutions can require several months. We establish a realistic roadmap and milestones before development begins.',
    isApproved: true,
  },
  {
    id: 'faq-post-delivery-support',
    question: 'Do you provide support after project delivery?',
    answer:
      'Yes. We can provide ongoing maintenance, technical support, performance monitoring, updates, and enhancements to help keep your solution secure, reliable, and aligned with evolving business needs.',
    isApproved: true,
  },
  {
    id: 'faq-handle-changes',
    question: 'How do you handle changes during the project?',
    answer:
      'We follow an agile development approach that allows requirements to evolve as the project progresses. Changes are reviewed with your team, evaluated for scope and impact, and prioritized within the development roadmap.',
    isApproved: true,
  },
];

export const ServicesPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Digital Services & Engineering Solutions | Webkorps',
      description:
        'Powering Your Business with Digital Solutions Built for Growth and Innovation. Custom software, AI & ML, cloud applications, mobile, cybersecurity, and enterprise development.',
      canonicalUrl: 'https://www.webkorps.com/services'
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-services-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#services-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main id="services-main-content" tabIndex={-1} className="wk-services-page__main">
        {/* Phase 1: Services Hero Section */}
        <ServicesHero />
        {/* Phase 2: Services Grid Section */}
        <ServicesGrid />
        {/* Phase 3: Agile Workflows Section */}
        <AgileWorkflow />
        {/* Technology Partner CTA Banner */}
        <NeedPartnerCallout
          title={
            <>
              Need the Right{' '}
              <span className="wk-tech-partner__title-accent">Technology Partner?</span>
            </>
          }
          subtitle="Turn complex business challenges into practical digital solutions. Partner with Webkorps to build faster, innovate smarter, and scale with confidence."
          buttonText="Let's Talk"
          buttonHref="/contact-us"
          buttonAriaLabel="Let's Talk - Contact Webkorps"
        />
        {/* Phase 4: Industries We Empower Section */}
        <ServicesIndustries />
        {/* Phase 4 Reused: Trusted By Fast Growing */}
        <BrandTrustStrip variant="services" />
        {/* Phase 4 Reused: What Our Clients Say About Us */}
        <ClientTestimonials subtitle="Our partnerships are built on collaboration, transparency, and a shared commitment to delivering meaningful results." />
        {/* Phase 4 Reused: FAQ & Still Have Questions */}
        <FAQ
          subtitle="Have questions about our services or development process? Find answers to common questions and learn how we can help bring your next digital initiative to life."
          items={SERVICES_FAQ_ITEMS}
          ctaProps={{
            title: 'Still Have Questions?',
            desc: "Can't find the information you're looking for? Our team is here to understand your requirements, answer your questions, and guide you toward the right technology solution.",
            buttonText: 'Book a Consultation',
            buttonHref: '/contact-us',
            buttonAriaLabel: 'Book a Consultation with Webkorps',
          }}
        />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Bottom Mega-Menu Navigation */}
      <BottomNavigation />
    </div>
  );
};
