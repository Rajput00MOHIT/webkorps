'use client';

import React, { useEffect } from 'react';
import { Header } from '../../sections/home/Header/Header';
import { TechnologiesHero } from '../../sections/technologies/TechnologiesHero/TechnologiesHero';
import { CoreTechnologies } from '../../sections/technologies/CoreTechnologies/CoreTechnologies';
import { DevelopmentApproach } from '../../sections/technologies/DevelopmentApproach/DevelopmentApproach';
import { OurOfferings } from '../../sections/technologies/OurOfferings/OurOfferings';
import { TechnologyExpertise } from '../../sections/technologies/TechnologyExpertise/TechnologyExpertise';
import { NeedPartnerCallout } from '../../sections/home/NeedPartnerCallout/NeedPartnerCallout';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { FAQ } from '../../sections/home/FAQ/FAQ';
import { FAQItemData } from '../../sections/home/FAQ/faqData';
import { Footer } from '../../sections/home/Footer/Footer';
import { BottomNavigation } from '../../components/BottomNavigation';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';
import './TechnologiesPage.css';

const TECHNOLOGY_FAQ_ITEMS: FAQItemData[] = [
  {
    id: 'tech-faq-which',
    question: 'Which technologies do you use for development?',
    answer:
      'We work with modern technologies and frameworks, including React, Node.js, Ruby on Rails, Python, .NET, Java, Android, iOS, and cloud platforms. The technology stack is selected based on your project requirements and business objectives.',
    isApproved: true,
  },
  {
    id: 'tech-faq-decide',
    question: 'How do you decide which technology is right for a project?',
    answer:
      'We evaluate your business goals, project complexity, performance requirements, scalability needs, and budget. Based on these factors, we recommend technologies that best support your current requirements and future growth.',
    isApproved: true,
  },
  {
    id: 'tech-faq-legacy',
    question: 'Can you work with legacy or outdated technologies?',
    answer:
      'Yes. We can work with existing and legacy systems to improve functionality, address technical limitations, integrate modern technologies, and support system modernization.',
    isApproved: true,
  },
  {
    id: 'tech-faq-fullstack',
    question: 'Do you provide full-stack development services?',
    answer:
      'Yes. We provide end-to-end development services covering frontend, backend, database architecture, API development, testing, and deployment.',
    isApproved: true,
  },
  {
    id: 'tech-faq-integrate',
    question: 'Can you integrate new technology into an existing system?',
    answer:
      'Yes. We help integrate new technologies, third-party applications, APIs, and platforms into existing systems to improve connectivity, streamline workflows, and enhance operational efficiency.',
    isApproved: true,
  },
];

export const TechnologiesPage: React.FC = () => {
  useEffect(() => {
    updateSEOMetadata({
      title: 'Modern Tech Stacks & Engineering Solutions | Webkorps',
      description:
        'From frontend experiences to backend systems and cloud infrastructure, we leverage modern technologies to build secure, scalable, and future-ready digital solutions that support business growth.',
      canonicalUrl: 'https://www.webkorps.com/technologies'
    });
  }, []);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className="wk-technologies-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href="#technologies-main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main id="technologies-main-content" tabIndex={-1} className="wk-technologies-page__main">
        {/* Technologies Hero Section (Figma node 2253-1234) */}
        <TechnologiesHero />

        {/* Core Technologies We Work With (Figma node 2255-1410) */}
        <CoreTechnologies />

        {/* Development Approach (Phase 6) */}
        <DevelopmentApproach
          title={
            <>
              Our <span className="wk-dev-appr__title-blue">Development Approach</span>
            </>
          }
          subtitle="Our structured development approach ensures quality, speed, and long-term maintainability while keeping every solution aligned with your business objectives."
          stepOverrides={[
            {
              title: '01. Discovery and Strategy',
              description:
                'We understand project requirements, identify business challenges, and define clear development goals.',
            },
            {
              title: '02. Design and Prototyping',
              description:
                'Establish the technical architecture, select the right technology stack, and create a structured development roadmap.',
            },
            {
              title: '03. Development and Integration',
              description:
                'Build scalable and reliable applications using modern technologies and agile development practices.',
            },
            {
              title: '04. Testing and Quality Assurance',
              description:
                'Validate functionality, performance, security, and reliability through continuous testing and quality assurance.',
            },
            {
              title: '05. Deployment and Launch',
              description:
                'Launch stable and production-ready applications with proper configuration and monitoring.',
            },
            {
              title: '06. Ongoing Support and Maintenance',
              description:
                'Continuously optimize, maintain, and enhance applications to meet evolving business and technology requirements.',
            },
          ]}
        />

        {/* Our Offerings */}
        <OurOfferings />

        {/* Technology Expertise (Figma node 2262-1423) */}
        <TechnologyExpertise
          titlePart1="Our Technology"
          titlePart2="Expertise"
          subtitle="Our diverse technology capabilities help businesses build innovative web, mobile, and enterprise applications with the right combination of tools, platforms, and frameworks."
        />

        {/* Need the Right Tech Stack CTA */}
        <NeedPartnerCallout
          title={
            <>
              Need the Right{' '}
              <span className="wk-tech-partner__title-accent">Tech Stack?</span>
            </>
          }
          subtitle="Choosing the right technology can shape your product's performance and future growth. Our experts help you select, build, and scale solutions that align with your business goals."
          buttonText="Let's Talk"
          buttonHref="/contact-us"
          buttonAriaLabel="Let's Talk - Technology Consultation"
        />

        {/* Reused: Trusted by Fast Growing */}
        <BrandTrustStrip variant="services" />

        {/* Reused: What Our Clients Say About Us */}
        <ClientTestimonials />

        {/* Reused: FAQ & Still Have Questions */}
        <FAQ
          subtitle="Have questions about our technology stack or development capabilities? Explore answers to common questions and understand how we approach technology-driven projects."
          items={TECHNOLOGY_FAQ_ITEMS}
          ctaProps={{
            title: 'Still Have Questions?',
            desc: 'Not sure which technology or development approach is right for your project? Our experts are here to understand your requirements and help you find the right solution.',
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
