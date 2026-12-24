import discoveryImg from '../../assets/Webkorps/ecommerce-solutions/01-e-commerce-consulting.png';
import mobileAppImg from '../../assets/Webkorps/ecommerce-solutions/02-e-commerce-mobile-app-development.png';
import customWebImg from '../../assets/Webkorps/ecommerce-solutions/03-e-commerce-front-end-development.png';
import enterpriseImg from '../../assets/Webkorps/ecommerce-solutions/04-e-commerce-back-end-development.png';
import webDevImg from '../../assets/Webkorps/ecommerce-solutions/05-e-commerce-website-design-and-development.png';
import integrationsImg from '../../assets/Webkorps/ecommerce-solutions/06-e-commerce-integration.png';
import ecomImg from '../../assets/Webkorps/ecommerce-solutions/07-platform-based-development.png';
import cloudDevopsImg from '../../assets/Webkorps/ecommerce-solutions/08-e-commerce-migration-and-upgrades.png';
import itServiceImg from '../../assets/Webkorps/ecommerce-solutions/09-e-commerce-support-and-optimization.png';

import seamlessExpImg from '../../assets/Webkorps 2/ecommerce-solutions/outcomes/01-optimized-shopping-experiences.png';
import automateImg from '../../assets/Webkorps 2/ecommerce-solutions/outcomes/02-connected-commerce-operations.png';
import scaleLimitsImg from '../../assets/Webkorps 2/ecommerce-solutions/outcomes/03-scalable-commerce-infrastructure.png';
import smarterDecisionsImg from '../../assets/Webkorps 2/ecommerce-solutions/outcomes/04-global-commerce-capabilities.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const ECOMMERCE_OUTCOMES: OutcomeItem[] = [
  {
    id: 'optimized-shopping-experiences',
    number: '01',
    title: '01. Optimized Shopping Experiences',
    description:
      'Deliver intuitive, mobile-friendly storefronts with streamlined navigation, faster product discovery, and simplified checkout journeys.',
    image: seamlessExpImg,
    imageAlt: 'Optimized e-commerce shopping experiences 3D illustration',
  },
  {
    id: 'connected-commerce-operations',
    number: '02',
    title: '02. Connected Commerce Operations',
    description:
      'Synchronize product catalogs, inventory, orders, and customer information across online stores, marketplaces, POS systems, and business platforms.',
    image: automateImg,
    imageAlt: 'Connected e-commerce operations 3D illustration',
  },
  {
    id: 'scalable-commerce-infra',
    number: '03',
    title: '03. Scalable Commerce Infrastructure',
    description:
      'Build flexible e-commerce architecture that supports growing product catalogs, increasing customer demand, seasonal traffic, and expanding business operations.',
    image: scaleLimitsImg,
    imageAlt: 'Scalable e-commerce infrastructure 3D illustration',
  },
  {
    id: 'global-commerce-capabilities',
    number: '04',
    title: '04. Global Commerce Capabilities',
    description:
      'Reach customers across markets with multi-currency pricing, localized storefronts, regional payment options, and international shipping integrations.',
    image: smarterDecisionsImg,
    imageAlt: 'Global e-commerce capabilities 3D illustration',
  },
];

export const ECOMMERCE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'ecommerce-consulting',
    number: '01',
    title: 'E-Commerce Consulting',
    description:
      'Leverage our e-commerce development services to formulate a successful strategy. We provide comprehensive insights on platform selection, user experience optimization, and operational streamlining to drive sales effectively.',
    image: discoveryImg,
    imageAlt: 'E-commerce consulting 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-mobile-app',
    number: '02',
    title: 'E-Commerce Mobile App Development',
    description:
      'Transform the shopping experience with our high-performance e-commerce mobile application solutions. Our team develops feature-rich applications for both Android and iOS, focusing on fast, secure, and user-friendly transactions.',
    image: mobileAppImg,
    imageAlt: 'E-commerce mobile app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-frontend',
    number: '03',
    title: 'E-Commerce Front-End Development',
    description:
      'Provide a visually appealing, intuitive, and mobile-responsive shopping experience. Our front-end development specialists create user-friendly interfaces that engage customers and enhance conversion rates.',
    image: customWebImg,
    imageAlt: 'E-commerce front-end development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-backend',
    number: '04',
    title: 'E-Commerce Back-End Development',
    description:
      'Ensure seamless operational flow through robust, secure, and scalable back-end development. Our services optimize databases, product management, order processing, and customer interactions for enhanced efficiency.',
    image: enterpriseImg,
    imageAlt: 'E-commerce back-end development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-website-design',
    number: '05',
    title: 'E-Commerce Website Design and Development',
    description:
      "Differentiate your business with a fully customized e-commerce website and application development solution. We design SEO-optimized, high-speed, and conversion-focused online stores tailored to reflect your brand's identity.",
    image: webDevImg,
    imageAlt: 'E-commerce website design and development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-integration',
    number: '06',
    title: 'E-Commerce Integration',
    description:
      'Elevate your online store with powerful integrations encompassing payment gateways, customer relationship management (CRM) systems, inventory management, and third-party APIs, ensuring a smooth and automated shopping experience.',
    image: integrationsImg,
    imageAlt: 'E-commerce integration 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'platform-based-dev',
    number: '07',
    title: 'Platform-Based Development',
    description:
      'Our e-commerce development firm constructs customized online stores utilizing leading platforms such as Shopify, Magento, and WooCommerce, guaranteeing seamless functionality, security, and scalability.',
    image: ecomImg,
    imageAlt: 'Platform-based e-commerce development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-migration-upgrades',
    number: '08',
    title: 'E-Commerce Migration and Upgrades',
    description:
      'Facilitate a seamless migration of your store to a more advanced and scalable platform without experiencing downtime or data loss. Our migration and upgrade services ensure a smooth transition that enhances performance and security.',
    image: cloudDevopsImg,
    imageAlt: 'E-commerce migration and upgrades 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-support-optimization',
    number: '09',
    title: 'E-Commerce Support and Optimization',
    description:
      'Stay competitive with our continuous maintenance, updates, and performance optimization services. We ensure that your store remains secure, efficient, and competitive in an ever-evolving market.',
    image: itServiceImg,
    imageAlt: 'E-commerce support and optimization 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const ECOMMERCE_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'b2b-wholesale-portals',
    number: '01',
    title: 'B2B & Wholesale Commerce Portals',
    description:
      'Manage complex business purchasing with customer-specific pricing, bulk orders, quotation workflows, purchase approvals, and account-based catalogs.',
  },
  {
    id: 'high-converting-d2c',
    number: '02',
    title: 'High-Converting D2C Storefronts',
    description:
      'Build direct-to-consumer shopping experiences with mobile-first interfaces, engaging product pages, simplified checkout, and personalized customer journeys.',
  },
  {
    id: 'headless-composable',
    number: '03',
    title: 'Headless & Composable Commerce',
    description:
      'Create flexible commerce experiences with decoupled storefronts, API-driven services, and integrations that support multiple customer touchpoints.',
  },
  {
    id: 'multi-vendor-marketplaces',
    number: '04',
    title: 'Multi-Vendor Marketplaces',
    description:
      'Launch marketplace platforms with vendor onboarding, product management, commission structures, order distribution, payment processing, and seller dashboards.',
  },
  {
    id: 'subscription-recurring',
    number: '05',
    title: 'Subscription & Recurring Commerce',
    description:
      'Manage recurring purchases through subscription plans, automated billing, renewal management, customer portals, and payment notifications.',
  },
  {
    id: 'omnichannel-inventory-pos',
    number: '06',
    title: 'Omnichannel Inventory & POS Integration',
    description:
      'Connect online stores with physical retail locations, POS systems, and inventory platforms to improve stock visibility and order coordination.',
  },
];

export const ECOMMERCE_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'ecom-business-analysis',
    stepNumber: 1,
    title: '01. Business Analysis and Requirement Gathering',
    description:
      'We begin with a thorough analysis to identify your target audience, competitors, and key features, ensuring your e-commerce platform is poised for growth and customer engagement.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'ecom-platform-selection',
    stepNumber: 2,
    title: '02. Platform Selection and Architecture Planning',
    description:
      'Choosing the right e-commerce platform is crucial for scalability. We guide you in selecting between options like Shopify, Magento, WooCommerce, or a custom solution, establishing a secure, SEO-friendly foundation.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'ecom-ui-ux-prototyping',
    stepNumber: 3,
    title: '03. UI/UX Design and Prototyping',
    description:
      'An engaging shopping experience starts with great design. Our team creates visually appealing, responsive interfaces and provides wireframes and prototypes to map out the user journey before development begins.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'ecom-dev-feature-impl',
    stepNumber: 4,
    title: '04. Development and Feature Implementation',
    description:
      'We build secure, high-performance e-commerce stores, integrating payment gateways, inventory systems, CRM, personalized recommendations, and AI chatbots for efficient customer support.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'ecom-qa-performance',
    stepNumber: 5,
    title: '05. Quality Assurance and Performance Testing',
    description:
      'We conduct thorough testing to ensure functionality, security compliance, and speed, including bug detection, mobile responsiveness checks, and SEO optimization.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'ecom-deployment-support',
    stepNumber: 6,
    title: '06. Deployment and Post-Launch Support',
    description:
      'After exhaustive testing, we ensure a smooth launch and offer 24/7 support for monitoring, security updates, and performance enhancements to drive ongoing success.',
  },
];

export const ECOMMERCE_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE COMMERCE',
    solutionTitle: 'Online Medicine Sales & Telehealth Integration',
    challenge:
      'Healthcare commerce platforms must balance seamless patient ordering with strict regulatory compliance and prescription verification.',
    engineering:
      'Our healthcare E-commerce platforms enable secure online medicine sales, appointment booking, and telehealth integration, ensuring compliance with industry regulations while enhancing patient convenience.',
    bulletPoints: [
      'Secure online medicine sales and prescription workflows.',
      'Integrated appointment booking and telehealth services.',
      'Compliant architecture protecting patient privacy.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS COMMERCE',
    solutionTitle: 'Shipment Tracking & Multi-Channel Fulfillment',
    challenge:
      'Modern commerce demands real-time shipment visibility, optimized delivery routes, and coordinated multi-channel fulfillment.',
    engineering:
      'We provide logistics E-commerce solutions with real-time shipment tracking, automated route optimization, and multi-channel fulfillment, ensuring seamless supply chain management and enhanced efficiency.',
    bulletPoints: [
      'Real-time shipment tracking and delivery updates.',
      'Automated route optimization and dispatch.',
      'Seamless multi-channel fulfillment workflows.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH COMMERCE',
    solutionTitle: 'Secure Payment Gateways & Fraud Detection',
    challenge:
      'Digital storefronts need frictionless transactions backed by real-time fraud detection and intelligent financial insights.',
    engineering:
      'Our E-commerce fintech solutions integrate secure payment gateways, fraud detection systems, AI-driven financial analysis, and seamless transactions, enhancing financial services for businesses and consumers.',
    bulletPoints: [
      'Secure multi-gateway payment processing.',
      'Automated fraud detection and risk analysis.',
      'AI-driven financial insights and reporting.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH COMMERCE',
    solutionTitle: 'Property Listings, Virtual Tours & Calculators',
    challenge:
      'Real estate buyers and sellers expect interactive online discovery, transparent financing tools, and tailored property recommendations.',
    engineering:
      'We develop E-commerce platforms for real estate, featuring property listing management, virtual tours, mortgage calculators, and AI-driven recommendations, enhancing the buying and selling process.',
    bulletPoints: [
      'Property listing management and interactive virtual tours.',
      'Built-in mortgage calculators and inquiry tools.',
      'AI-driven property recommendations.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL COMMERCE',
    solutionTitle: 'Personalized Shopping & Omnichannel Sync',
    challenge:
      'Retailers need connected online and offline channels with personalized recommendations and accurate real-time inventory.',
    engineering:
      'Our E-commerce retail solutions deliver personalized shopping experiences, AI-powered recommendations, omnichannel integration, and real-time inventory tracking, optimizing sales and customer engagement.',
    bulletPoints: [
      'Personalized shopping and AI-powered recommendations.',
      'Omnichannel storefront and POS integration.',
      'Real-time inventory tracking across locations.',
    ],
  },
  {
    id: 'warehouse',
    name: 'Warehouse',
    badge: 'WAREHOUSE COMMERCE',
    solutionTitle: 'Inventory Tracking & Automated Fulfillment',
    challenge:
      'High-volume online stores suffer delays when warehouse inventory and order processing systems operate in silos.',
    engineering:
      'We offer warehouse management E-commerce platforms that streamline inventory tracking, order processing, real-time analytics, and automation, ensuring efficient warehouse operations and fulfillment.',
    bulletPoints: [
      'Real-time inventory tracking and order processing.',
      'Warehouse analytics and fulfillment automation.',
      'Faster, error-free order dispatch.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL COMMERCE',
    solutionTitle: 'Flight & Hotel Bookings with Multi-Currency Pay',
    challenge:
      'Travel commerce platforms must handle global bookings, dynamic itineraries, and multi-currency payments seamlessly.',
    engineering:
      'Our travel E-commerce solutions enable seamless flight and hotel bookings, itinerary planning, AI-powered recommendations, and multi-currency payment support, enhancing user experience.',
    bulletPoints: [
      'Unified flight and hotel booking checkout.',
      'Smart itinerary planning and recommendations.',
      'Multi-currency payment gateway support.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness and Wellness',
    badge: 'WELLNESS COMMERCE',
    solutionTitle: 'Subscription Plans, Tracking & Nutrition Guides',
    challenge:
      'Fitness and wellness brands need recurring subscription commerce paired with engaging digital member content.',
    engineering:
      'We develop fitness and wellness E-commerce platforms that feature subscription-based fitness plans, AI-powered workout tracking, and integrated nutrition guides, helping brands grow their audience.',
    bulletPoints: [
      'Subscription-based fitness plans and renewals.',
      'AI-powered workout tracking and progress.',
      'Integrated nutrition guides and member portals.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH COMMERCE',
    solutionTitle: 'Smart Farm Commerce & Automated Fulfillment',
    challenge:
      'Agricultural marketplaces and suppliers need reliable order fulfillment integrated with farm management and IoT monitoring.',
    engineering:
      'Our E-commerce agriculture solutions provide smart farm management, automated order fulfillment, real-time weather tracking, and IoT-powered monitoring, improving productivity and efficiency.',
    bulletPoints: [
      'Automated agricultural order fulfillment.',
      'Smart farm management and weather tracking.',
      'IoT-powered monitoring and supply visibility.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA COMMERCE',
    solutionTitle: 'Secure Streaming, DRM & Content Commerce',
    challenge:
      'Digital media platforms require secure content monetization, rights management, and cross-device streaming compatibility.',
    engineering:
      'We create E-commerce entertainment platforms with secure streaming, AI-based content recommendations, digital rights management, and multi-device compatibility, ensuring seamless user engagement.',
    bulletPoints: [
      'Secure streaming with digital rights management (DRM).',
      'AI-based content recommendations.',
      'Multi-device compatibility and monetization.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING COMMERCE',
    solutionTitle: 'In-App Purchases & Marketplace Integration',
    challenge:
      'Gaming platforms need fast, secure digital storefronts for in-app purchases, virtual goods, and marketplace transactions.',
    engineering:
      'Our gaming E-commerce solutions include in-app purchases, NFT marketplace integration, secure payment processing, and interactive user experiences, driving engagement and revenue growth.',
    bulletPoints: [
      'Seamless in-app purchases and virtual storefronts.',
      'Marketplace integration and secure payment processing.',
      'Interactive user experiences that drive revenue.',
    ],
  },
];

export const ECOMMERCE_FAQS: FAQItemData[] = [
  {
    id: 'ecom-platforms',
    question: '1. What types of e-commerce platforms does Webkorps develop?',
    answer:
      'We develop custom e-commerce solutions using platforms such as Shopify, Shopify Plus, Magento / Adobe Commerce, WooCommerce, BigCommerce, and headless commerce architectures. The right platform depends on your business model, product catalog, integrations, and scalability requirements.',
    isApproved: true,
  },
  {
    id: 'ecom-shopify-vs-custom',
    question: '2. Should I choose Shopify Plus or a custom e-commerce solution?',
    answer:
      'Shopify Plus can be a strong choice for businesses looking for a managed commerce platform with extensive customization options. A custom solution may be more suitable when your business requires specialized workflows, complex integrations, or greater control over its commerce architecture. We help evaluate the options based on your requirements.',
    isApproved: true,
  },
  {
    id: 'ecom-b2b-b2c',
    question: '3. Can you develop B2B and B2C e-commerce platforms?',
    answer:
      'Yes. We can develop B2B and B2C commerce experiences, including wholesale portals, customer-specific pricing, bulk ordering, self-service purchasing, direct-to-consumer storefronts, and hybrid commerce platforms.',
    isApproved: true,
  },
  {
    id: 'ecom-erp-crm-integration',
    question: '4. Can you integrate e-commerce platforms with ERP and CRM systems?',
    answer:
      'Yes. We develop integrations between commerce platforms and business systems such as SAP, NetSuite, Salesforce, HubSpot, and other compatible applications. Integration scope depends on the systems, APIs, and business workflows involved.',
    isApproved: true,
  },
  {
    id: 'ecom-migrate',
    question: '5. Can you migrate an existing e-commerce store to a new platform?',
    answer:
      'Yes. We can support platform migration involving product catalogs, customer information, order history, categories, and relevant store configurations. Migration planning can also include URL mapping and 301 redirects to help preserve organic search visibility.',
    isApproved: true,
  },
  {
    id: 'ecom-payment-security',
    question: '6. How do you approach payment security?',
    answer:
      "We integrate supported payment providers using their recommended secure processing methods. Payment architecture can use tokenization and hosted payment components to reduce direct handling of sensitive card data. Compliance responsibilities depend on the implementation and the payment provider's requirements.",
    isApproved: true,
  },
  {
    id: 'ecom-performance',
    question: '7. Can you improve the performance of an existing online store?',
    answer:
      'Yes. We can assess storefront performance, identify technical bottlenecks, optimize frontend assets, review server-side performance, and improve caching and data delivery. The specific improvements depend on the existing platform and infrastructure.',
    isApproved: true,
  },
  {
    id: 'ecom-maintenance',
    question: '8. Do you provide ongoing e-commerce maintenance and support?',
    answer:
      'Yes. Ongoing services can include platform updates, security improvements, bug fixes, performance monitoring, integration maintenance, and feature enhancements based on the agreed support scope.',
    isApproved: true,
  },
];
