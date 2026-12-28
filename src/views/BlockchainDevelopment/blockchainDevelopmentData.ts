import blockchainImg from '../../assets/Webkorps/blockchain-development/01-smart-contract-architecture-audits.png';
import serviceBlockchainImg from '../../assets/Webkorps/blockchain-development/02-enterprise-distributed-ledgers-dlt.png';
import customWebImg from '../../assets/Webkorps/blockchain-development/03-web3-dapps-wallet-integration.png';
import enterpriseImg from '../../assets/Webkorps/blockchain-development/04-rwa-tokenization-platforms.png';
import integrationsImg from '../../assets/Webkorps/blockchain-development/05-layer-2-rollups-cross-chain-bridges.png';
import cloudDevopsImg from '../../assets/Webkorps/blockchain-development/06-chainlink-oracles-decentralized-data.png';
import discoveryImg from '../../assets/Webkorps/custom-software-development/01-custom-software-development.png';
import webDevImg from '../../assets/Webkorps/web-development/01-custom-web-app-development.png';
import mobileDevImg from '../../assets/Webkorps/mobile-app-development/01-android-app-development.png';
import cloudNativeImg from '../../assets/Webkorps/cloud-application-development/05-cloud-native-development.png';
import securityImg from '../../assets/Webkorps/cloud-application-development/07-cloud-security-risk-management.png';
import ecommerceImg from '../../assets/Webkorps/ecommerce-solutions/05-e-commerce-website-design-and-development.png';
import aiProductImg from '../../assets/Webkorps/ai-ml-development/05-ai-product-development-integration.png';
import fintechInfraImg from '../../assets/Webkorps/enterprise-software-development/07-enterprise-data-management.png';
import fullStackImg from '../../assets/Webkorps/web-development/07-full-stack-development.png';

import automateImg from '../../assets/Webkorps 3/blockchain-development/outcomes/01-immutable-trust.png';
import smarterDecisionsImg from '../../assets/Webkorps 3/blockchain-development/outcomes/02-autonomous-smart-contracts.png';
import seamlessExpImg from '../../assets/Webkorps 3/blockchain-development/outcomes/03-real-world-asset-tokenization.png';
import scaleLimitsImg from '../../assets/Webkorps 3/blockchain-development/outcomes/04-audited-smart-security.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const BLOCKCHAIN_OUTCOMES: OutcomeItem[] = [
  {
    id: 'transparent-verifiable-transactions',
    number: '01',
    title: '01. Transparent & Verifiable Transactions',
    description:
      'Create shared, tamper-resistant records that improve transaction traceability and help multiple stakeholders work from a consistent source of information.',
    image: automateImg,
    imageAlt: 'Transparent and verifiable blockchain transactions 3D illustration',
  },
  {
    id: 'automated-business-workflows',
    number: '02',
    title: '02. Automated Business Workflows',
    description:
      'Use smart contracts to automate predefined business rules, transaction settlements, approvals, and multi-party agreements.',
    image: smarterDecisionsImg,
    imageAlt: 'Automated smart contract business workflows 3D illustration',
  },
  {
    id: 'digital-asset-tokenization',
    number: '03',
    title: '03. Digital Asset Tokenization',
    description:
      'Represent eligible real-world and digital assets through blockchain-based tokens, supporting transparent ownership records and programmable asset management.',
    image: seamlessExpImg,
    imageAlt: 'Digital asset tokenization 3D illustration',
  },
  {
    id: 'security-focused-architecture',
    number: '04',
    title: '04. Security-Focused Architecture',
    description:
      'Build blockchain applications with secure contract design, access controls, testing, threat modeling, and independent security reviews where required.',
    image: scaleLimitsImg,
    imageAlt: 'Security-focused blockchain architecture 3D illustration',
  },
];

export const BLOCKCHAIN_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'blockchain-strategy-consulting',
    number: '01',
    title: 'Blockchain Strategy & Consulting',
    description:
      "Maximize blockchain's potential with our expert blockchain consulting service. We analyze your needs, recommend the best platforms, and craft a strategic implementation roadmap.",
    image: discoveryImg,
    imageAlt: 'Blockchain strategy and consulting 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'custom-blockchain-solutions',
    number: '02',
    title: 'Custom Blockchain Solutions',
    description:
      'Get industry-specific blockchain solutions for secure transactions, transparent supply chains, and optimized processes, tailored to meet your business goals with enhanced efficiency and trust.',
    image: aiProductImg,
    imageAlt: 'Custom blockchain solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'blockchain-protocol-development',
    number: '03',
    title: 'Blockchain Protocol Development',
    description:
      'At Webkorps, we develop robust blockchain protocols that enhance speed, security, and interoperability, enabling seamless decentralized applications with superior efficiency and reliability.',
    image: integrationsImg,
    imageAlt: 'Blockchain protocol development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'enterprise-blockchain-solutions',
    number: '04',
    title: 'Enterprise Blockchain Solutions',
    description:
      'Boost efficiency with our scalable, secure enterprise blockchain solutions that automate processes, enhance trust, streamline operations, and drive seamless business growth with transparency and reliability.',
    image: serviceBlockchainImg,
    imageAlt: 'Enterprise blockchain solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'decentralized-app-development',
    number: '05',
    title: 'Decentralized App Development',
    description:
      'Create secure, transparent decentralized applications (dApps) for diverse industries, ensuring seamless interactions, improved efficiency, data integrity, and a trust-driven digital ecosystem for business growth.',
    image: customWebImg,
    imageAlt: 'Decentralized app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'defi-solutions-development',
    number: '06',
    title: 'Decentralized Finance Solutions & Development',
    description:
      'Enable peer-to-peer lending, staking, and decentralized exchanges with our smart contract development services, ensuring automated, transparent, and secure financial transactions for a seamless digital economy.',
    image: fintechInfraImg,
    imageAlt: 'Decentralized finance solutions and development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'dao-implementation-development',
    number: '07',
    title: 'DAO Implementation & Development',
    description:
      'Build decentralized autonomous organizations (DAOs) with transparent governance, automated operations, and secure smart contracts, enabling trust-driven, community-led decision-making within blockchain ecosystems.',
    image: cloudNativeImg,
    imageAlt: 'DAO implementation and development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'nft-marketplace-development',
    number: '08',
    title: 'NFT Marketplace Development',
    description:
      'Build secure, scalable NFT marketplaces with seamless minting, trading, and smart contract integration, enabling creators and businesses to tokenize assets with transparency and ownership authenticity.',
    image: ecommerceImg,
    imageAlt: 'NFT marketplace development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'tokenization-digital-asset-dev',
    number: '09',
    title: 'Tokenization & Digital Asset Development',
    description:
      'Tokenize real-world and digital assets with secure blockchain solutions, enhancing liquidity, security, and efficiency for seamless asset management, decentralized trading, and transparent ownership.',
    image: enterpriseImg,
    imageAlt: 'Tokenization and digital asset development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'smart-contract-design-dev',
    number: '10',
    title: 'Smart Contract Design & Development',
    description:
      'Develop secure, self-executing smart contracts that automate agreements, enhance transparency, reduce risks, and improve operational efficiency across industries with tamper-proof blockchain-based solutions.',
    image: blockchainImg,
    imageAlt: 'Smart contract design and development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'custom-blockchain-app-dev',
    number: '11',
    title: 'Custom Blockchain App Development',
    description:
      'From concept to deployment, we develop custom blockchain applications that ensure security, transparency, and efficiency, empowering businesses across industries with innovative decentralized solutions.',
    image: webDevImg,
    imageAlt: 'Custom blockchain app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'crypto-exchange-dev',
    number: '12',
    title: 'Cryptocurrency Exchange Development',
    description:
      'Develop secure, high-performance crypto exchanges with advanced security, multi-currency support, and seamless trading, ensuring a safe, efficient, and user-friendly digital asset trading experience.',
    image: fullStackImg,
    imageAlt: 'Cryptocurrency exchange development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ico-token-development',
    number: '13',
    title: 'Initial Coin Offering & Token Development',
    description:
      'Enable secure fundraising through ICOs with token creation, regulatory compliance, and investor management, ensuring a seamless, transparent, and efficient capital-raising process.',
    image: cloudDevopsImg,
    imageAlt: 'Initial coin offering and token development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'crypto-wallet-development',
    number: '14',
    title: 'Cryptocurrency Wallet Development',
    description:
      'Develop secure, multi-asset cryptocurrency wallets with advanced encryption, seamless integration, and instant transactions, ensuring safe, efficient, and user-friendly digital asset management across platforms.',
    image: mobileDevImg,
    imageAlt: 'Cryptocurrency wallet development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'solidity-ethereum-dev',
    number: '15',
    title: 'Solidity & Ethereum Development',
    description:
      'Leverage Solidity expertise to develop secure Ethereum smart contracts, dApps, and blockchain solutions, ensuring enterprise-grade security, efficiency, and scalability for diverse business needs.',
    image: securityImg,
    imageAlt: 'Solidity and Ethereum development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const BLOCKCHAIN_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'smart-contracts-custom-protocols',
    number: '01',
    title: 'Smart Contracts & Custom Protocols',
    description:
      "Automate transactions, agreements, and business rules using programmable smart contracts designed around your application's requirements.",
  },
  {
    id: 'decentralized-applications',
    number: '02',
    title: 'Decentralized Applications (dApps)',
    description:
      'Build Web3 applications that connect users, wallets, and blockchain networks through accessible and intuitive interfaces.',
  },
  {
    id: 'real-world-asset-tokenization',
    number: '03',
    title: 'Real-World Asset Tokenization',
    description:
      'Create digital representations of eligible assets with transparent ownership records, programmable transfer rules, and asset management workflows.',
  },
  {
    id: 'private-permissioned-blockchains',
    number: '04',
    title: 'Private & Permissioned Blockchains',
    description:
      'Establish controlled blockchain environments for organizations and consortiums that require defined participation, data governance, and shared transaction records.',
  },
  {
    id: 'crypto-wallets-payment-solutions',
    number: '05',
    title: 'Crypto Wallets & Payment Solutions',
    description:
      'Develop wallet integrations, non-custodial transaction experiences, multi-signature workflows, and blockchain-based payment functionality.',
  },
  {
    id: 'smart-contract-security-optimization',
    number: '06',
    title: 'Smart Contract Security & Optimization',
    description:
      'Assess contract logic, identify potential vulnerabilities, optimize transaction execution, and prepare applications for independent security reviews.',
  },
];

export const BLOCKCHAIN_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'bc-discovery-strategy',
    stepNumber: 1,
    title: '01. Discovery and Strategy',
    description:
      'We assess business needs and define a strategic blockchain roadmap with the ideal architecture and consensus mechanisms.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'bc-design-prototyping',
    stepNumber: 2,
    title: '02. Design and Prototyping',
    description:
      'Our experts create intuitive UI/UX designs and interactive prototypes, ensuring seamless workflows, security, and efficiency.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'bc-development-integration',
    stepNumber: 3,
    title: '03. Development and Integration',
    description:
      'We build smart contracts and dApps and integrate blockchain systems, optimizing security and performance.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'bc-testing-qa',
    stepNumber: 4,
    title: '04. Testing and Quality Assurance',
    description:
      'Rigorous audits, security checks, and functionality tests eliminate vulnerabilities, ensuring a robust blockchain solution.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'bc-deployment-launch',
    stepNumber: 5,
    title: '05. Deployment and Launch',
    description:
      'We optimize and deploy solutions on the chosen blockchain network, ensuring seamless integration and real-world applicability.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'bc-ongoing-support',
    stepNumber: 6,
    title: '06. Ongoing Support and Maintenance',
    description:
      'We provide continuous monitoring, updates, and enhancements to ensure security, scalability, and long-term performance.',
  },
];

export const BLOCKCHAIN_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE BLOCKCHAIN',
    solutionTitle: 'Medical Records Management & Patient Data Integrity',
    challenge:
      'Healthcare organizations require tamper-resistant medical record sharing and strict privacy across telemedicine and clinical systems.',
    engineering:
      'Ensure data privacy and integrity with our blockchain-powered solutions for medical records management, telemedicine integration, and secure patient data sharing.',
    bulletPoints: [
      'Tamper-resistant medical records management and audit trails.',
      'Secure patient data sharing across telemedicine platforms.',
      'Privacy-preserving access controls for clinical ecosystems.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS BLOCKCHAIN',
    solutionTitle: 'Real-Time Supply Chain Tracking & Smart Contracts',
    challenge:
      'Complex supply chains suffer from fragmented custody tracking, manual reconciliation delays, and operational risks.',
    engineering:
      'Improve supply chain efficiency with real-time tracking, automated smart contracts, and enhanced security, streamlining inventory management and reducing operational risks.',
    bulletPoints: [
      'Real-time shipment and custody tracking across stakeholders.',
      'Automated smart contracts for multi-party settlement.',
      'Streamlined inventory visibility and reduced operational risks.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH BLOCKCHAIN',
    solutionTitle: 'Secure Transactions & Decentralized Finance',
    challenge:
      'Financial institutions and fintech platforms need verifiable transaction records, fraud prevention, and programmable settlement rails.',
    engineering:
      'Enable secure transactions, fraud prevention, and decentralized finance solutions with our blockchain-driven fintech applications, ensuring efficiency and trust.',
    bulletPoints: [
      'Secure, verifiable transaction processing and settlement.',
      'Proactive fraud prevention with immutable ledger trails.',
      'Scalable decentralized finance (DeFi) capabilities.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH BLOCKCHAIN',
    solutionTitle: 'Smart Contracts & Tokenized Property Assets',
    challenge:
      'Property transactions involve slow paper-based verification, title friction, and limited fractional liquidity.',
    engineering:
      'Revolutionize property transactions with smart contracts and tokenized assets, enhancing transparency, security, and efficiency in buying, selling, and leasing.',
    bulletPoints: [
      'Smart contract automation for buying, selling, and leasing.',
      'Compliant tokenization of real-world property assets.',
      'Transparent ownership records and faster settlement.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL BLOCKCHAIN',
    solutionTitle: 'Supply Chain Transparency & Loyalty Programs',
    challenge:
      'Retailers need verifiable product provenance, flexible payment options, and engaging cross-brand loyalty ecosystems.',
    engineering:
      'Strengthen supply chain transparency, integrate decentralized payments, and optimize loyalty programs with our blockchain solutions for seamless retail operations.',
    bulletPoints: [
      'Verifiable product provenance and supply chain transparency.',
      'Seamless decentralized payment integrations.',
      'Tokenized loyalty and customer reward programs.',
    ],
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    badge: 'WAREHOUSE BLOCKCHAIN',
    solutionTitle: 'Immutable Inventory Tracking & Fraud Prevention',
    challenge:
      'Warehouse operations face inventory discrepancies, manual handoff errors, and fraud risks across fulfillment stages.',
    engineering:
      'Enable real-time inventory tracking, automate smart contracts, and prevent fraud with our blockchain-powered warehouse management solutions.',
    bulletPoints: [
      'Real-time, tamper-evident inventory tracking.',
      'Automated smart contracts for vendor and dispatch handoffs.',
      'End-to-end fulfillment auditability and fraud prevention.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL BLOCKCHAIN',
    solutionTitle: 'Verified Bookings, Identity & Fraud-Resistant Payments',
    challenge:
      'Travel platforms contend with booking reconciliation friction, identity verification delays, and payment fraud.',
    engineering:
      'Optimize bookings, identity verification, and payments with blockchain technology, ensuring secure and fraud-resistant transactions in the travel industry.',
    bulletPoints: [
      'Streamlined booking settlements across travel partners.',
      'Decentralized identity verification for faster onboarding.',
      'Secure, fraud-resistant payment processing.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness & Wellness',
    badge: 'WELLNESS BLOCKCHAIN',
    solutionTitle: 'Secure Health Data & Tokenized Reward Systems',
    challenge:
      'Wellness platforms need privacy-first health data storage paired with verifiable user engagement incentives.',
    engineering:
      'Empower users with secure health data storage, blockchain-enabled fitness tracking, and tokenized reward systems while ensuring privacy and engagement.',
    bulletPoints: [
      'User-controlled, encrypted health and fitness data storage.',
      'Blockchain-verified activity and milestone tracking.',
      'Tokenized wellness reward and loyalty systems.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH BLOCKCHAIN',
    solutionTitle: 'Food Supply Chain Tracking & Compliance',
    challenge:
      'Agricultural networks require transparent farm-to-fork traceability and verifiable regulatory compliance across distributors.',
    engineering:
      'Enhance food supply chain tracking, ensure compliance, and improve efficiency with blockchain solutions designed for farmers, suppliers, and distributors.',
    bulletPoints: [
      'End-to-end food provenance and batch traceability.',
      'Automated compliance documentation across distributors.',
      'Transparent settlement for farmers and suppliers.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA & ENTERTAINMENT',
    solutionTitle: 'Digital Rights Management & Content Monetization',
    challenge:
      'Creators and media platforms face royalty tracking disputes, unauthorized distribution, and fragmented monetization.',
    engineering:
      'Support digital rights management, NFT marketplaces, and content monetization with our blockchain solutions that protect creators and enhance user experiences.',
    bulletPoints: [
      'Transparent digital rights management and royalty splits.',
      'Custom NFT marketplaces for digital collectibles and media.',
      'Direct creator-to-audience content monetization.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'WEB3 GAMING',
    solutionTitle: 'In-Game Assets, NFTs & True Digital Ownership',
    challenge:
      'Traditional game economies lock digital items inside closed servers without verifiable player ownership or secure trading.',
    engineering:
      'Revolutionize gaming with our blockchain-powered in-game assets, NFTs, and secure transactions, enabling play-to-earn models and true digital ownership.',
    bulletPoints: [
      'Verifiable digital ownership of in-game assets and NFTs.',
      'Secure peer-to-peer marketplace transactions.',
      'Scalable Web3 game economies and reward mechanics.',
    ],
  },
];

export const BLOCKCHAIN_FAQS: FAQItemData[] = [
  {
    id: 'bc-networks-ecosystems',
    question: 'Which blockchain networks and ecosystems does Webkorps work with?',
    answer:
      "Blockchain development can be delivered across ecosystems such as Ethereum, Polygon, Arbitrum, Optimism, Solana, Avalanche, and BNB Chain, as well as enterprise permissioned platforms such as Hyperledger Fabric. The appropriate network depends on your application's performance, governance, security, and interoperability requirements.",
    isApproved: true,
  },
  {
    id: 'bc-smart-contract-security',
    question: 'How do you approach smart contract security?',
    answer:
      'We follow a security-focused development process that can include code reviews, unit testing, integration testing, fuzz testing, static analysis, and formal verification where appropriate. Independent third-party audits can also be incorporated before deployment. No testing or audit can guarantee that a smart contract is completely free of vulnerabilities.',
    isApproved: true,
  },
  {
    id: 'bc-gas-optimization',
    question: 'Can smart contracts be optimized to reduce gas fees?',
    answer:
      'Yes. We can review contract architecture, storage usage, execution logic, and transaction workflows to identify opportunities for gas optimization. The potential savings depend on the contract design, network, and usage patterns.',
    isApproved: true,
  },
  {
    id: 'bc-public-vs-private',
    question: 'What is the difference between a public and private blockchain?',
    answer:
      'Public blockchains allow broad participation and offer transparent transaction verification. Private or permissioned blockchains restrict participation to authorized members and provide greater control over network governance and data access. The right option depends on your business requirements and stakeholder ecosystem.',
    isApproved: true,
  },
  {
    id: 'bc-rwa-tokenization',
    question: 'Can you develop a real-world asset tokenization platform?',
    answer:
      'Yes. We can develop tokenization applications that support digital asset representation, issuance workflows, ownership records, and programmable transfer rules. Tokenization projects involving regulated assets require appropriate legal, financial, and compliance review in the relevant jurisdictions.',
    isApproved: true,
  },
  {
    id: 'bc-enterprise-integration',
    question: 'Can blockchain applications integrate with existing enterprise systems?',
    answer:
      'Yes. Blockchain applications can connect with ERP, CRM, payment, identity, supply chain, and other business systems through APIs, middleware, or custom integration services. The integration approach depends on the existing technology environment and the required data flows.',
    isApproved: true,
  },
  {
    id: 'bc-development-timeline',
    question: 'How long does blockchain application development take?',
    answer:
      "Project timelines depend on the application's complexity, selected network, smart contract requirements, integrations, security reviews, and regulatory considerations. A focused proof of concept may require considerably less time than a production-ready enterprise platform. We define timelines after discovery and technical planning.",
    isApproved: true,
  },
  {
    id: 'bc-ongoing-support',
    question: 'Do you provide ongoing blockchain application support?',
    answer:
      'Yes. Support can include smart contract and application maintenance, infrastructure monitoring, integration updates, performance optimization, issue resolution, and feature enhancements based on the agreed engagement scope.',
    isApproved: true,
  },
];
