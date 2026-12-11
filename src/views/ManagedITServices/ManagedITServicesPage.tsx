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
  MANAGED_IT_DOMAINS,
  MANAGED_IT_FAQS,
} from './managedITServicesData';
import './ManagedITServicesPage.css';

const MANAGED_IT_CONFIG: ServiceDetailTemplateConfig = {
  pageClassName: 'wk-managed-it-page',
  mainId: 'managed-it-main-content',
  mainClassName: 'wk-managed-it-page__main',
  seo: {
    title: 'Managed IT Services & 24/7 Infrastructure Support | Webkorps',
    description:
      'Proactive 24/7 IT management, cloud operations, network monitoring, helpdesk support, and cybersecurity defense to ensure uninterrupted business continuity.',
    canonicalUrl: 'https://www.webkorps.com/services/managed-it-services',
  },
  hero: {
    badge: 'Managed IT Services',
    titleLine1: '24/7 Managed IT built for',
    titleLine2: (
      <>
        total <span className="wk-service-hero__title-accent">uptime</span> &amp; security
      </>
    ),
    description:
      'Proactive infrastructure monitoring, cloud operations management, round-the-clock helpdesk, and enterprise cybersecurity to keep your business running smoothly.',
    ctaText: 'Explore Managed IT Plans',
    ctaHref: '/contact-us',
  },
  outcomes: {
    id: 'managed-it-outcomes',
    title: (
      <>
        Why Organizations Rely on{' '}
        <span className="wk-service-outcomes__title-accent">Webkorps Managed IT</span>
      </>
    ),
    subtitle:
      'Eliminate IT fire drills, prevent costly downtime, and maintain continuous operational security.',
    items: MANAGED_IT_OUTCOMES,
  },
  capabilities: {
    id: 'managed-it-capabilities',
    title: (
      <>
        Proactive <span className="wk-capabilities__title-accent">Managed IT Services</span>
      </>
    ),
    subtitle:
      'From 24/7 network monitoring to strategic vCIO roadmapping, we keep your technology infrastructure healthy.',
    items: MANAGED_IT_CAPABILITIES,
  },
  solutions: {
    id: 'managed-it-every-business',
    titleAccent: 'Managed IT',
    titleRest: 'for Every Business.',
    subtitle: 'Proactive infrastructure monitoring, cybersecurity, and 24/7 technical operations.',
    items: MANAGED_IT_SOLUTIONS,
  },
  techExpertise: {
    titlePart1: 'Supported',
    titlePart2: 'Platforms & Tools',
    subtitle:
      'We monitor and manage industry-standard cloud providers, operating systems, and enterprise tools.',
  },
  domains: {
    id: 'managed-it-domain-solutions',
    title: (
      <>
        Managed IT Services for{' '}
        <span className="wk-domain-sol__title-accent">Regulated Sectors</span>
      </>
    ),
    subtitle:
      'We deliver proactive cybersecurity, network monitoring, and helpdesk operations customized to strict regulatory compliance standards.',
    engineeringLabel: 'Webkorps IT Operations',
    domains: MANAGED_IT_DOMAINS,
  },
  faq: {
    id: 'managed-it-faq',
    subtitle:
      'Clear answers about coverage hours, response SLAs, co-managed options, and compliance support.',
    items: MANAGED_IT_FAQS,
    ctaProps: {
      title: 'Ready for hassle-free IT operations?',
      desc: "Let's review your current infrastructure health and recommend a tailored managed service plan.",
      buttonText: 'Book an IT Infrastructure Audit',
      buttonHref: '/contact-us',
    },
  },
};

export const ManagedITServicesPage: React.FC = () => (
  <ServiceDetailTemplate config={MANAGED_IT_CONFIG} />
);
