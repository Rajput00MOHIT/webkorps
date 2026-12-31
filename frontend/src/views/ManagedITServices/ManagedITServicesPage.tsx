'use client';

import React from 'react';
import {
  ServiceDetailTemplate,
  ServiceDetailTemplateConfig,
} from '../../components/ServiceDetailTemplate';
import {
  MANAGED_IT_OUTCOMES,
  MANAGED_IT_CAPABILITIES,
  MANAGED_IT_SOLUTIONS,
  MANAGED_IT_PROCESS_STEPS,
  MANAGED_IT_DOMAINS,
  MANAGED_IT_FAQS,
} from './managedITServicesData';
import './ManagedITServicesPage.css';

const MANAGED_IT_CONFIG: ServiceDetailTemplateConfig = {
  pageClassName: 'wk-managed-it-page',
  mainId: 'managed-it-main-content',
  mainClassName: 'wk-managed-it-page__main',
  seo: {
    title: 'Keep Your IT Infrastructure Secure, Reliable, and Running Smoothly | Webkorps',
    description:
      'Minimize downtime and simplify IT operations with proactive infrastructure monitoring, cloud management, cybersecurity, and dedicated technical support.',
    canonicalUrl: 'https://www.webkorps.com/services/managed-it-services',
  },
  hero: {
    badge: 'Managed IT Services',
    titleLine1: 'Keep Your IT Infrastructure',
    titleLine2: (
      <>
        Secure, Reliable, and{' '}
        <span className="wk-service-hero__title-accent">Running Smoothly</span>
      </>
    ),
    description:
      'Minimize downtime and simplify IT operations with proactive infrastructure monitoring, cloud management, cybersecurity, and dedicated technical support. Our managed IT services help businesses maintain reliable systems, protect critical data, and keep their teams productive.',
    ctaText: 'Explore Managed IT Plans',
    ctaHref: '/contact-us',
  },
  outcomes: {
    id: 'managed-it-outcomes',
    title: (
      <>
        Proactive IT Management That{' '}
        <span className="wk-service-outcomes__title-accent">Keeps Your Business Moving</span>
      </>
    ),
    subtitle:
      'Managing IT infrastructure requires continuous attention. We help businesses reduce operational risks, strengthen security, and maintain reliable technology environments through proactive monitoring and ongoing support.',
    items: MANAGED_IT_OUTCOMES,
  },
  capabilities: {
    id: 'managed-it-capabilities',
    title: (
      <>
        Complete IT Management{' '}
        <span className="wk-capabilities__title-accent">From Infrastructure to End-User Support</span>
      </>
    ),
    subtitle:
      'We help organizations manage their technology environments through continuous monitoring, security management, technical support, and strategic IT guidance.',
    items: MANAGED_IT_CAPABILITIES,
  },
  solutions: {
    id: 'managed-it-every-business',
    titleAccent: 'IT Operations',
    titleRest: 'Designed Around Your Business Requirements',
    subtitle:
      'Every organization has different infrastructure, security, and support needs. Our managed IT capabilities can be structured to support your existing environment and operational priorities.',
    items: MANAGED_IT_SOLUTIONS,
  },
  process: {
    title: (
      <>
        From Infrastructure Assessment to{' '}
        <span className="wk-delivery-proc__title-accent">Ongoing IT Management</span>
      </>
    ),
    subtitle:
      'We follow a structured onboarding and service delivery approach to understand your IT environment, establish operational priorities, and provide consistent support.',
    steps: MANAGED_IT_PROCESS_STEPS,
  },
  techExpertise: {
    titlePart1: 'Technology Expertise Across',
    titlePart2: 'Your IT Environment',
    subtitle:
      'We work with established infrastructure platforms, cloud technologies, security solutions, and monitoring tools to support reliable IT operations.',
  },
  realImpact: {
    title: (
      <>
        Technology Solutions That Deliver{' '}
        <span className="wk-real-impact__title-accent">Measurable Business Value</span>
      </>
    ),
    subtitle:
      'We help organizations address technology challenges through reliable software, connected systems, and practical digital solutions.',
  },
  domains: {
    id: 'managed-it-domain-solutions',
    title: (
      <>
        Industry-Focused IT Management,{' '}
        <span className="wk-domain-sol__title-accent">Security, and Support</span>
      </>
    ),
    subtitle:
      'Different industries face different technology demands, operational risks, and regulatory responsibilities. We help organizations manage their IT environments with solutions aligned with their business and security requirements.',
    engineeringLabel: 'Webkorps IT Operations',
    domains: MANAGED_IT_DOMAINS,
  },
  testimonials: {
    title: (
      <>
        Building Long-Term Partnerships{' '}
        <span className="wk-testimonials__title-accent">Through Reliable Technology</span>
      </>
    ),
    subtitle:
      'Our client relationships reflect our commitment to understanding business requirements, delivering practical technology solutions, and supporting long-term digital initiatives.',
  },
  faq: {
    id: 'managed-it-faq',
    subtitle:
      'Clear answers about coverage hours, response SLAs, co-managed options, and compliance support.',
    items: MANAGED_IT_FAQS,
    ctaProps: {
      title: 'Ready to Improve Your IT Operations?',
      desc: "Let's review your current infrastructure, understand your support requirements, and identify opportunities to improve security, reliability, and operational efficiency.",
      buttonText: 'Talk to Our Managed IT Experts',
      buttonHref: '/contact-us',
    },
  },
};

export const ManagedITServicesPage: React.FC = () => (
  <ServiceDetailTemplate config={MANAGED_IT_CONFIG} />
);
