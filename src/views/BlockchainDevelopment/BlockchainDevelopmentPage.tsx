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
  BLOCKCHAIN_DOMAINS,
  BLOCKCHAIN_FAQS,
} from './blockchainDevelopmentData';
import './BlockchainDevelopmentPage.css';

const BLOCKCHAIN_CONFIG: ServiceDetailTemplateConfig = {
  pageClassName: 'wk-blockchain-page',
  mainId: 'blockchain-main-content',
  mainClassName: 'wk-blockchain-page__main',
  seo: {
    title: 'Blockchain & Smart Contract Development Services | Webkorps',
    description:
      'Engineer enterprise Web3 applications, audited smart contracts, asset tokenization platforms, and private distributed ledger solutions built for scale and compliance.',
    canonicalUrl: 'https://www.webkorps.com/services/blockchain-development',
  },
  hero: {
    badge: 'Blockchain Solutions',
    titleLine1: 'Decentralized systems built for',
    titleLine2: (
      <>
        verified <span className="wk-service-hero__title-accent">trust</span> &amp; scale
      </>
    ),
    description:
      'Engineer enterprise Web3 applications, audited smart contracts, decentralized finance protocols, and private distributed ledger solutions built for regulatory compliance.',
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
      'Unlock immutable trust, autonomous smart contracts, and liquid asset tokenization with audited security.',
    items: BLOCKCHAIN_OUTCOMES,
  },
  capabilities: {
    id: 'blockchain-capabilities',
    title: (
      <>
        End-to-End{' '}
        <span className="wk-capabilities__title-accent">Blockchain Engineering</span>
      </>
    ),
    subtitle:
      'From smart contract security auditing to custom Layer-2 rollups and zero-knowledge privacy integrations.',
    items: BLOCKCHAIN_CAPABILITIES,
  },
  solutions: {
    id: 'blockchain-every-business',
    titleAccent: 'Blockchain',
    titleRest: 'for Every Business.',
    subtitle:
      'Enterprise distributed ledger solutions, tokenized real-world assets, and audited Web3 architecture.',
    items: BLOCKCHAIN_SOLUTIONS,
  },
  techExpertise: {
    titlePart1: 'Supported',
    titlePart2: 'Protocols & Frameworks',
    subtitle:
      'We build across EVM networks, enterprise ledgers, and Layer-2 scaling ecosystems with battle-tested security tooling.',
  },
  domains: {
    id: 'blockchain-domain-solutions',
    title: (
      <>
        Blockchain Solutions for{' '}
        <span className="wk-domain-sol__title-accent">High-Trust Industries</span>
      </>
    ),
    subtitle:
      'We engineer auditable, regulatory-ready decentralized platforms tailored to your industry compliance requirements.',
    engineeringLabel: 'Webkorps Web3 Engineering',
    domains: BLOCKCHAIN_DOMAINS,
  },
  faq: {
    id: 'blockchain-faq',
    subtitle:
      'Common questions about smart contract audits, network selection, privacy, and enterprise integration.',
    items: BLOCKCHAIN_FAQS,
    ctaProps: {
      title: 'Planning a Blockchain or Web3 Initiative?',
      desc: 'Connect with our blockchain architects to evaluate ledger options, security requirements, and implementation timelines.',
      buttonText: 'Schedule a Blockchain Consultation',
      buttonHref: '/contact-us',
    },
  },
};

export const BlockchainDevelopmentPage: React.FC = () => (
  <ServiceDetailTemplate config={BLOCKCHAIN_CONFIG} />
);
