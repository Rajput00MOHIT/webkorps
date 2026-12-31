'use client';

import React from 'react';
import { FAQ } from '../../home/FAQ/FAQ';
import { FAQItemData } from '../../home/FAQ/faqData';

export const CUSTOM_SOFTWARE_FAQ_ITEMS: FAQItemData[] = [
  {
    id: 'cs-what-is',
    question: 'What is custom software development?',
    answer:
      "Custom software development is the process of designing and building software specifically around an organization's business requirements, workflows, and operational needs. Unlike off-the-shelf products, custom solutions can be tailored to existing systems and evolving business objectives.",
    isApproved: true,
  },
  {
    id: 'cs-types',
    question: 'What types of custom software does Webkorps develop?',
    answer:
      'We develop custom web and mobile applications, enterprise platforms, business management systems, customer portals, SaaS products, workflow automation solutions, and integrated software applications.',
    isApproved: true,
  },
  {
    id: 'cs-cost',
    question: 'How much does custom software development cost?',
    answer:
      'The cost depends on project complexity, features, integrations, technology requirements, development scope, and timeline. We evaluate your requirements to recommend a suitable solution and provide a project estimate.',
    isApproved: true,
  },
  {
    id: 'cs-timeline',
    question: 'How long does it take to develop custom software?',
    answer:
      "Development timelines depend on the project's functionality, complexity, integrations, and technical requirements. We establish a realistic roadmap with defined milestones after understanding the project scope.",
    isApproved: true,
  },
  {
    id: 'cs-integrations',
    question: 'Can custom software integrate with our existing business systems?',
    answer:
      'Yes. We develop API-based integrations that connect custom software with existing CRM, ERP, accounting, payment, database, and third-party business systems.',
    isApproved: true,
  },
  {
    id: 'cs-modernize-legacy',
    question: 'Can you modernize our existing or legacy software?',
    answer:
      'Yes. We help businesses modernize legacy applications through technology upgrades, architecture improvements, cloud migration, API integrations, and application performance optimization.',
    isApproved: true,
  },
  {
    id: 'cs-security-scalability',
    question: 'How do you ensure software security and scalability?',
    answer:
      'We consider security, performance, and scalability throughout the development lifecycle. This includes secure architecture, access controls, data protection, testing, and infrastructure planning based on project requirements.',
    isApproved: true,
  },
  {
    id: 'cs-maintenance',
    question: 'Do you provide ongoing software maintenance and support?',
    answer:
      'Yes. We provide ongoing maintenance, bug fixes, technical support, security updates, performance improvements, and feature enhancements to help your software remain reliable as business needs evolve.',
    isApproved: true,
  },
  {
    id: 'cs-idea-to-launch',
    question: 'Do you provide complete software development from idea to launch?',
    answer:
      'Yes. We support the complete development lifecycle, including product discovery, requirement analysis, UI/UX design, development, testing, deployment, and ongoing maintenance.',
    isApproved: true,
  },
];

export const CustomSoftwareFAQ: React.FC = () => {
  return (
    <FAQ
      id="custom-software-faq"
      title={
        <>
          Frequently Asked <span className="wk-faq__title-accent">Questions</span>
        </>
      }
      subtitle="Explore answers to common questions about software development, technology selection, project timelines, integrations, and ongoing support."
      items={CUSTOM_SOFTWARE_FAQ_ITEMS}
      showCta={true}
      ctaProps={{
        title: 'Ready to Build Software Around Your Business?',
        desc: 'Turn your business challenges into digital opportunities with Webkorps. We develop secure, scalable, and customized software solutions that streamline operations, connect systems, and support business growth.',
        buttonText: 'Book a Consultation',
        buttonHref: '/contact-us',
        buttonAriaLabel: 'Book a Consultation with Webkorps',
      }}
    />
  );
};

export default CustomSoftwareFAQ;
