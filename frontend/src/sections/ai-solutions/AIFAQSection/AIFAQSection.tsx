'use client';

import React from 'react';
import { FAQ } from '../../home/FAQ/FAQ';
import { FAQItemData } from '../../home/FAQ/faqData';

export const AI_FAQ_ITEMS: FAQItemData[] = [
  {
    id: 'ai-services-provide',
    question: 'What AI and machine learning services does Webkorps provide?',
    answer:
      'We develop a range of AI solutions, including Generative AI applications, enterprise LLMs, agentic AI systems, predictive analytics, machine learning models, computer vision applications, AI copilots, and enterprise AI governance solutions.',
    isApproved: true,
  },
  {
    id: 'ai-tech-decision',
    question: 'How do you decide which AI technology is right for a project?',
    answer:
      'We evaluate your business objectives, data availability, technical requirements, security needs, and scalability goals. Based on these factors, we recommend the right AI models, frameworks, and infrastructure for your project.',
    isApproved: true,
  },
  {
    id: 'ai-existing-integration',
    question: 'Can you integrate AI into an existing business application?',
    answer:
      'Yes. We can integrate AI capabilities into existing applications, SaaS platforms, and enterprise systems through APIs and other integration methods. This helps businesses introduce intelligent features without necessarily rebuilding their entire technology infrastructure.',
    isApproved: true,
  },
  {
    id: 'ai-project-duration',
    question: 'How long does an AI development project take?',
    answer:
      'Project timelines depend on the complexity, data requirements, integrations, and development scope. Initial MVP or discovery deliverables typically launch within 6–10 weeks, followed by iterative development and improvements.',
    isApproved: true,
  },
  {
    id: 'ai-security-reliability',
    question: 'How do you ensure AI solutions are secure and reliable?',
    answer:
      "We incorporate security-focused architecture, data protection practices, testing, monitoring, and appropriate AI governance measures throughout development. Compliance requirements are considered according to the project's industry and regulatory environment.",
    isApproved: true,
  },
  {
    id: 'ai-post-delivery-support',
    question: 'Do you provide ongoing AI support and maintenance?',
    answer:
      'Yes. We provide ongoing maintenance, model performance monitoring, security updates, and cloud infrastructure support to help maintain the reliability and performance of AI applications.',
    isApproved: true,
  },
  {
    id: 'ai-custom-workflows',
    question: 'Can AI solutions be customized for enterprise workflows?',
    answer:
      'Yes. We develop AI solutions around specific business processes, internal data, existing systems, and operational requirements. This includes custom AI assistants, workflow automation, enterprise search, and intelligent decision-support systems.',
    isApproved: true,
  },
];

export const AIFAQSection: React.FC = () => {
  return (
    <FAQ
      id="ai-faq"
      title={
        <>
          Frequently Asked <span className="wk-faq__title-accent">Questions</span>
        </>
      }
      subtitle="Have questions about AI development, implementation, or project delivery? Explore answers to common questions and understand how we approach enterprise AI solutions."
      items={AI_FAQ_ITEMS}
      showCta={true}
      ctaProps={{
        title: 'Still Have Questions About AI Development?',
        desc: 'Not sure where AI fits into your business? Our experts can help you evaluate opportunities, understand technical requirements, and identify the right approach for your AI initiative.',
        buttonText: 'Book a Consultation',
        buttonHref: '/contact-us',
        buttonAriaLabel: 'Book a Consultation with Webkorps',
      }}
    />
  );
};
