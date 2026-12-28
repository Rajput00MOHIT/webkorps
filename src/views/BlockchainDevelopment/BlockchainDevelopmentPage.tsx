'use client';

import React from 'react';
import {
  ServiceDetailTemplate,
  ServiceDetailTemplateConfig,
} from '../../components/ServiceDetailTemplate';
import {
  BLOCKCHAIN_OUTCOMES,
  BLOCKCHAIN_CAPABILITIES,
  BLOCKCHAIN_SOLUTIONS,
  BLOCKCHAIN_PROCESS_STEPS,
  BLOCKCHAIN_DOMAINS,
  BLOCKCHAIN_FAQS,
} from './blockchainDevelopmentData';
import './BlockchainDevelopmentPage.css';

const BLOCKCHAIN_CONFIG: ServiceDetailTemplateConfig = {
  pageClassName: 'wk-blockchain-page',
  mainId: 'blockchain-main-content',
  mainClassName: 'wk-blockchain-page__main',
  seo: {
    title: 'Blockchain Solutions Built for Trust, Transparency & Scale | Webkorps',
    description:
      'Build secure, scalable blockchain solutions with Webkorps. From smart contracts and dApps to enterprise platforms and asset tokenization, we help businesses streamline workflows and create transparent digital ecosystems.',
    canonicalUrl: 'https://www.webkorps.com/services/blockchain-development',
  },
  hero: {
    badge: 'Blockchain Solutions',
    titleLine1: 'Blockchain Solutions Built for',
    titleLine2: (
      <>
        Trust, <span className="wk-service-hero__title-accent">Transparency</span> &amp; Scale
      </>
    ),
    description:
      'Build secure, scalable blockchain solutions with Webkorps. From smart contracts and dApps to enterprise platforms and asset tokenization, we help businesses streamline workflows and create transparent digital ecosystems.',
    ctaText: 'Discuss Blockchain Architecture',
    ctaHref: '/contact-us',
  },
  outcomes: {
    id: 'blockchain-outcomes',
    title: (
      <>
        What Enterprise{' '}
        <span className="wk-service-outcomes__title-accent">Blockchain Architecture</span> Delivers
      </>
    ),
    subtitle:
      'Use decentralized technology to improve transparency, automate transactions, and establish trusted digital interactions across your business ecosystem.',
    items: BLOCKCHAIN_OUTCOMES,
  },
  capabilities: {
    id: 'blockchain-capabilities',
    title: (
      <>
        Our End-to-End{' '}
        <span className="wk-capabilities__title-accent">Blockchain Development</span> Services
      </>
    ),
    subtitle:
      'From decentralized applications to enterprise distributed ledger systems, we develop blockchain solutions around your business requirements.',
    items: BLOCKCHAIN_CAPABILITIES,
  },
  solutions: {
    id: 'blockchain-every-business',
    titleAccent: 'Blockchain Solutions',
    titleRest: 'for Every Business',
    subtitle:
      'Choose the right blockchain application based on your business model, operational requirements, and long-term technology goals.',
    items: BLOCKCHAIN_SOLUTIONS,
  },
  process: {
    title: (
      <>
        Our <span className="wk-process__title-accent">Blockchain Development</span> Process
      </>
    ),
    subtitle:
      'A structured development approach helps align blockchain architecture, security requirements, and business objectives at every stage.',
    steps: BLOCKCHAIN_PROCESS_STEPS,
  },
  techExpertise: {
    titlePart1: 'Technologies That Power',
    titlePart2: 'High-Performance Blockchain Solutions',
    subtitle:
      'We work with blockchain ecosystems, development frameworks, and supporting technologies to build decentralized and enterprise-grade applications.',
  },
  realImpact: {
    title: (
      <>
        Blockchain Solutions That Solve{' '}
        <span className="wk-impact__title-accent">Real Business Challenges</span>
      </>
    ),
    subtitle:
      'We build technology solutions that address complex business challenges, improve operational visibility, and support digital transformation.',
  },
  domains: {
    id: 'blockchain-domain-solutions',
    title: (
      <>
        Innovative <span className="wk-domain-sol__title-accent">Blockchain Development</span>{' '}
        Solutions for Diverse Industries
      </>
    ),
    subtitle:
      'We develop blockchain applications around the transaction, data governance, and transparency requirements of different industries.',
    engineeringLabel: 'Webkorps Blockchain Engineering',
    domains: BLOCKCHAIN_DOMAINS,
  },
  testimonials: {
    subtitle:
      'Hear from businesses that have worked with Webkorps to develop digital solutions and improve their technology operations.',
  },
  faq: {
    id: 'blockchain-faq',
    subtitle:
      'Find answers to common questions about blockchain platforms, smart contract security, network selection, and enterprise implementation.',
    items: BLOCKCHAIN_FAQS,
    ctaProps: {
      title: 'Planning a Blockchain or Web3 Initiative?',
      desc: 'Turn your blockchain idea into a practical technology solution. Work with our team to evaluate network options, define the right architecture, and plan a development approach aligned with your business goals.',
      buttonText: 'Schedule a Blockchain Consultation',
      buttonHref: '/contact-us',
    },
  },
};

export const BlockchainDevelopmentPage: React.FC = () => (
  <ServiceDetailTemplate config={BLOCKCHAIN_CONFIG} />
);
