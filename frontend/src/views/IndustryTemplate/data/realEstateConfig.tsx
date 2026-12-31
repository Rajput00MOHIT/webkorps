import React from 'react';
import type { IndustryPageConfig } from '../IndustryDetailView';

import realEstateHeroImg from '../../../assets/industries/hero-visuals/Real state.png';
import realEstate3dImg from '../../../assets/industries/realestate.png';
import stage1Img from '../../../assets/industries/real-estate/ecosystem/stage-1.png';
import stage2Img from '../../../assets/industries/real-estate/ecosystem/stage-2.png';
import stage3Img from '../../../assets/industries/real-estate/ecosystem/stage-3.png';
import stage4Img from '../../../assets/industries/real-estate/ecosystem/stage-4.png';
import stage5Img from '../../../assets/industries/real-estate/ecosystem/stage-5.png';
import stage6Img from '../../../assets/industries/real-estate/ecosystem/stage-6.png';

import automateImg from '../../../assets/Webkorps 3/custom-software-development/outcomes/01-automate-business-operations.png';
import smarterDecisionsImg from '../../../assets/Webkorps 3/custom-software-development/outcomes/02-make-smarter-business-decisions.png';
import seamlessExpImg from '../../../assets/Webkorps 3/custom-software-development/outcomes/03-create-connected-experiences.png';
import scaleLimitsImg from '../../../assets/Webkorps 3/custom-software-development/outcomes/04-scale-with-confidence.png';

import { PROVEN_DELIVERY_STEPS } from '../../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const realEstateConfig: IndustryPageConfig = {
  seoTitle: 'Real Estate Software Development & Property Management | Webkorps',
  seoDescription:
    'Develop real estate platforms for listings, leasing, rent collection and maintenance with Webkorps. Connect residents and property teams.',
  canonicalUrl: 'https://www.webkorps.com/industries/real-estate',

  badge: 'Real Estate Software Development',
  heroFirstWordPrefix: 'Connect',
  heroFirstWordLetter: 'P',
  heroSvgPath: (
    <path
      d="M14 20L23.5 13L33 20V33H14V20Z"
      stroke="#1887C9"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  heroFirstWordSuffix: 'roperty Listings,',
  heroTitleLine2: (
    <>
      Leasing and <span className="wk-service-hero__title-accent">Management</span>
    </>
  ),
  heroDescription:
    'Webkorps builds real estate platforms that keep listings current, simplify lease approvals and connect residents with the teams managing their properties.',
  ctaText: 'Discuss Your Real Estate Project',

  statsTitle: (
    <>
      How a Property <span className="wk-ind-stats__title-accent">Portfolio Performs</span>
    </>
  ),
  statsSubtitle:
    'See how a property manager could review leasing, rent and maintenance across a sample 100-unit building.',
  statsData: {
    featured: {
      badge: 'OCCUPANCY',
      value: '94%',
      label: 'Occupied Units',
      description:
        'With 94 units occupied, the team can check which of the six remaining units are ready for tours.',
      source: 'Illustrative example • Webkorps',
    },
    secondary: [
      {
        id: 'time-to-signature',
        badge: 'LEASING',
        value: '3 days',
        label: 'Time to Signature',
        description:
          'A lease sent on Monday and signed on Thursday takes three days. Track which approvals account for the wait.',
        source: 'Illustrative example • Webkorps',
      },
      {
        id: 'rent-received',
        badge: 'COLLECTIONS',
        value: '90/94',
        label: 'Rent Received',
        description:
          'Ninety rent payments have cleared. Check pending bank transactions before following up on the remaining four.',
        source: 'Illustrative example • Webkorps',
      },
      {
        id: 'repair-response',
        badge: 'MAINTENANCE',
        value: '6 hrs',
        label: 'Repair Response',
        description:
          'A request arrives at 9 a.m. and a technician attends at 3 p.m. Compare response times by urgency.',
        source: 'Illustrative example • Webkorps',
      },
    ],
  },

  ecosystemTitle: (
    <>
      From Property Search to{' '}
      <span className="wk-ind-eco__title-accent">Resident Services</span>
    </>
  ),
  ecosystemSubtitle:
    'Give leasing, finance and maintenance teams a consistent view of each unit throughout the tenancy.',
  ecosystemStages: [
    {
      id: 'listings-virtual-tours',
      stepNumber: '01',
      title: 'Listings & Virtual Tours',
      description:
        'Publish current availability alongside floor plans, photos and guided virtual tours.',
      image: stage1Img,
    },
    {
      id: 'rental-applications',
      stepNumber: '02',
      title: 'Rental Applications',
      description:
        'Collect supporting documents and flag missing fields for staff review against published criteria.',
      image: stage2Img,
    },
    {
      id: 'lease-management',
      stepNumber: '03',
      title: 'Lease Management',
      description: 'Send approved lease terms for signature and keep a record of amendments.',
      image: stage3Img,
    },
    {
      id: 'rent-collection',
      stepNumber: '04',
      title: 'Rent Collection',
      description:
        'Show residents what they owe and apply cleared payments to the correct unit and lease.',
      image: stage4Img,
    },
    {
      id: 'maintenance-requests',
      stepNumber: '05',
      title: 'Maintenance Requests',
      description:
        'Accept photos, agree on access and update residents when a contractor confirms a visit.',
      image: stage5Img,
    },
    {
      id: 'building-operations',
      stepNumber: '06',
      title: 'Building Operations',
      description:
        'Connect equipment alerts to service history so engineers can see recurring faults.',
      image: stage6Img,
    },
  ],

  challengesTitle: (
    <>
      Where Property Operations <span className="wk-ind-ch__title-accent">Lose Time</span>
    </>
  ),
  challengesSubtitle:
    'A change to one unit can affect a listing, a rent schedule and several teams at once.',
  challenges: [
    {
      number: '01',
      title: 'Disconnected Property Records',
      description: 'Listings and leases update on separate schedules.',
      impact: 'Agents offer tours for units already under contract.',
    },
    {
      number: '02',
      title: 'Slow Lease Approvals',
      description: 'Revised terms circulate in email attachments.',
      impact: 'Tenants wait while staff confirm which version to sign.',
    },
    {
      number: '03',
      title: 'Delayed Maintenance',
      description: 'A leak report reaches a general inbox without a unit number.',
      impact: 'Contractors lose time locating the fault.',
    },
    {
      number: '04',
      title: 'Energy Costs',
      description: 'Heating and cooling schedules continue after occupancy changes.',
      impact: 'Managers pay to condition unused areas.',
    },
    {
      number: '05',
      title: 'Unmatched Rent',
      description: 'A bank transfer arrives without a lease reference.',
      impact: 'Residents receive reminders for payments already made.',
    },
    {
      number: '06',
      title: 'Portfolio Reporting',
      description: 'Buildings use different definitions of occupancy and arrears.',
      impact: 'Owners struggle to compare performance.',
    },
  ],

  capabilitiesTitle: (
    <>
      Our Comprehensive End-to-End Real Estate{' '}
      <span className="wk-capabilities__title-accent">
        Software Solutions for the Real Estate Industry
      </span>
    </>
  ),
  capabilitiesSubtitle:
    'Webkorps delivers cutting-edge real estate software solutions tailored for property management, leasing, CRM, and investment analytics. Our AI-powered, cloud-based platforms enhance workflow automation, scalability, and data-driven decision-making, ensuring seamless operations, improved customer experience, and increased profitability for real estate businesses.',
  capabilities: [
    {
      id: 'real-estate-technology-consulting',
      number: '01',
      title: 'Real Estate Technology Consulting',
      description:
        'Get expert guidance with our real estate technology consulting services. We provide digital transformation strategies, software selection, automation solutions, AI adoption, and cloud integration to modernize your real estate business and drive efficiency and growth.',
      image: stage1Img,
      imageAlt: 'Real Estate Technology Consulting 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
    {
      id: 'real-estate-erp-software',
      number: '02',
      title: 'Real Estate ERP Software',
      description:
        'We develop a custom ERP solution tailored for real estate businesses, enabling centralized operations, financial tracking, and automated workflows. Our cloud-based ERP software improves decision-making, enhances property lifecycle management, and streamlines leasing, sales, and customer engagement.',
      image: stage4Img,
      imageAlt: 'Real Estate ERP Software 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/enterprise-software-development',
    },
    {
      id: 'real-estate-software-modernization',
      number: '03',
      title: 'Real Estate Software Modernization',
      description:
        'Upgrade legacy real estate software with our modernization solutions to enhance scalability, security, and performance. We integrate AI, cloud, and automation for seamless data migration, better user experience, and increased efficiency, ensuring your software remains competitive and future-ready.',
      image: stage3Img,
      imageAlt: 'Real Estate Software Modernization 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
    {
      id: 'real-estate-crm-software',
      number: '04',
      title: 'Real Estate CRM Software',
      description:
        'Improve customer relationship management with our real estate CRM software. Automate lead tracking, client communication, follow-ups, and sales pipeline management to enhance customer engagement, boost conversions, and simplify agent workflows.',
      image: stage6Img,
      imageAlt: 'Real Estate CRM Software 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
    {
      id: 'real-estate-app-solutions',
      number: '05',
      title: 'Real Estate App Solutions',
      description:
        'Build feature-rich real estate mobile apps for buyers, sellers, and agents with MLS integration, AI-powered property recommendations, virtual tours, and real-time notifications. Our custom real estate mobile app development enhances user engagement, simplifies property searches, and boosts sales.',
      image: stage2Img,
      imageAlt: 'Real Estate App Solutions 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/mobile-app-development',
    },
    {
      id: 'property-management-software',
      number: '06',
      title: 'Property Management Software',
      description:
        'Our property management software efficiently manages rental properties. It automates tenant onboarding, lease tracking, rent collection, maintenance requests, and financial reporting, ensuring smooth property operations and improved profitability for landlords and real estate businesses.',
      image: stage1Img,
      imageAlt: 'Property Management Software 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
    {
      id: 'lease-management-software',
      number: '07',
      title: 'Lease Management Software',
      description:
        'Optimize lease administration with our lease management software, offering automated lease tracking, compliance monitoring, rent payment reminders, and contract management. Ensure legal compliance, reduce errors, and simplify lease negotiations for property managers and landlords.',
      image: stage4Img,
      imageAlt: 'Lease Management Software 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
    {
      id: 'hoa-management-software',
      number: '08',
      title: 'HOA Management Software',
      description:
        'Automate and streamline Homeowners Association (HOA) management with our custom HOA software. Enable billing, community management, document storage, maintenance tracking, and communication tools, ensuring seamless collaboration between homeowners, property managers, and board members.',
      image: stage3Img,
      imageAlt: 'HOA Management Software 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
    {
      id: 'third-party-integrations',
      number: '09',
      title: 'Third-Party Integrations',
      description:
        'Seamlessly connect your real estate software with third-party tools like CRM, ERP, MLS, and payment gateways. Our integration services enhance workflow automation, data synchronization, and user experience, ensuring a unified platform for efficient real estate management and business growth.',
      image: stage6Img,
      imageAlt: 'Third-Party Integrations 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
    {
      id: 'brokerage-management-system',
      number: '10',
      title: 'Brokerage Management System',
      description:
        'Streamline real estate brokerage operations with our brokerage management system. Manage agent commissions, property listings, transaction tracking, customer relationships, and reporting efficiently, ensuring seamless collaboration and business growth.',
      image: stage2Img,
      imageAlt: 'Brokerage Management System 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
    {
      id: 'real-estate-investment-software',
      number: '11',
      title: 'Real Estate Investment Software',
      description:
        'Enhance real estate investment decisions with our advanced investment software. Get AI-driven analytics, financial modeling, portfolio tracking, and risk assessment tools to optimize investments, maximize ROI, and make data-driven decisions in the competitive real estate market.',
      image: stage1Img,
      imageAlt: 'Real Estate Investment Software 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/ai-ml-development',
    },
    {
      id: 'construction-management-software',
      number: '12',
      title: 'Construction Management Software',
      description:
        'Optimize construction project management with our end-to-end software solutions. Streamline project scheduling, cost estimation, contractor management, procurement, and compliance tracking for improved efficiency, reduced delays, and enhanced collaboration in real estate construction.',
      image: stage4Img,
      imageAlt: 'Construction Management Software 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/custom-software-development',
    },
  ],

  aiTitle: (
    <>
      AI for <span className="wk-ind-ai__title-accent">Property Management and Leasing</span>
    </>
  ),
  aiSubtitle:
    'Help staff compare properties, review documents and respond to requests with the relevant evidence close at hand.',
  aiImage: realEstateHeroImg,
  aiUseCases: [
    {
      id: 'valuation-estimates',
      number: '01',
      title: 'Valuation Estimates',
      problem: 'Recent sales vary in size and condition.',
      aiApproach:
        'Rank comparable transactions and flag missing information for an appraiser.',
      integrations: 'Verified sales and unit records',
      benefit: 'Difference from reviewed valuations',
    },
    {
      id: 'leasing-assistant',
      number: '02',
      title: 'Leasing Assistant',
      problem: 'Tour requests arrive after office hours.',
      aiApproach: 'Answer questions from the approved listing and offer open viewing slots.',
      integrations: 'Listings and calendars',
      benefit: 'Tours attended',
    },
    {
      id: 'building-energy-planning',
      number: '03',
      title: 'Building Energy Planning',
      problem: 'Schedules miss changes in occupancy.',
      aiApproach: 'Recommend settings within approved comfort limits for engineer review.',
      integrations: 'Meters, schedules and weather',
      benefit: 'Energy per occupied floor area',
    },
    {
      id: 'maintenance-triage',
      number: '04',
      title: 'Maintenance Triage',
      problem: 'Residents describe the same fault in different ways.',
      aiApproach:
        'Group reports by location and suggest the appropriate trade for staff confirmation.',
      integrations: 'Photos and work orders',
      benefit: 'Repeat visits',
    },
    {
      id: 'rental-forecasts',
      number: '05',
      title: 'Rental Forecasts',
      problem: 'Renewals and vacancies change expected income.',
      aiApproach: "Model occupancy scenarios using the owner's historical leasing data.",
      integrations: 'Lease dates and internal rent rolls',
      benefit: 'Forecast error',
    },
    {
      id: 'lease-review',
      number: '06',
      title: 'Lease Review',
      problem: 'Notice dates sit inside lengthy amendments.',
      aiApproach: 'Extract dates and link each one to its clause for legal review.',
      integrations: 'Signed leases and amendments',
      benefit: 'Missed dates and corrections',
    },
  ],

  domainsTitle: (
    <>
      Property Software for{' '}
      <span className="wk-domain-sol__title-accent">Different Portfolios</span>
    </>
  ),
  domainsSubtitle:
    'Select your portfolio type to see how the application supports day-to-day decisions.',
  domainsEngineeringLabel: 'How Webkorps Helps',
  domains: [
    {
      id: 'residential-communities',
      name: 'Residential Communities',
      badge: 'RESIDENTIAL COMMUNITIES',
      solutionTitle: 'Leasing and Resident Services',
      challenge: 'New residents often repeat information after signing a lease.',
      engineering:
        'We carry approved details into the resident portal and move-in checklist.',
      bulletPoints: [
        'Schedule inspections',
        'Set up rent payments',
        'Handle service requests',
      ],
    },
    {
      id: 'commercial-mixed-use',
      name: 'Commercial & Mixed-Use',
      badge: 'COMMERCIAL & MIXED-USE',
      solutionTitle: 'Lease Terms and Tenant Billing',
      challenge: 'Each occupier has different charges and notice periods.',
      engineering:
        'We connect contract clauses to billing schedules and reminders.',
      bulletPoints: [
        'Track rent reviews',
        'Allocate shared expenses',
        'Record signed amendments',
      ],
    },
    {
      id: 'reits-investment-funds',
      name: 'REITs & Investment Funds',
      badge: 'REITS & INVESTMENT FUNDS',
      solutionTitle: 'Portfolio Reporting for Investors',
      challenge: 'Asset managers spend days consolidating figures from different operators.',
      engineering: 'We standardize property reports and retain links to source records.',
      bulletPoints: [
        'Compare occupancy',
        'Review operating income',
        'Export reporting packs',
      ],
    },
  ],

  partnerTitle: (
    <>
      Webkorps: Your Trusted Partner for{' '}
      <span className="wk-ind-pt__title-accent">Real Estate Software Development Solutions</span>
    </>
  ),
  partnerSubtitle:
    'At Webkorps, we deliver custom real estate software solutions designed to optimize property management, automate transactions, and drive business growth. Our real estate software development expertise ensures seamless operations, enhanced decision-making, and superior efficiency for real estate agencies, brokers, and property managers.',
  partnerImage: realEstate3dImg,
  partnerCapabilities: [
    {
      number: '01',
      title: 'Extensive Industry Expertise',
      description:
        'Proven 10+ years of experience in real estate software development services, delivering scalable solutions tailored to industry needs.',
    },
    {
      number: '02',
      title: 'End-to-End Property Management Solutions',
      description:
        'Comprehensive real estate software solutions covering listings, lease tracking, tenant management, and financial automation.',
    },
    {
      number: '03',
      title: 'AI-Powered Market Analytics',
      description:
        'Leverage AI and predictive insights for property valuation, investment trends, and market forecasting.',
    },
    {
      number: '04',
      title: 'Seamless CRM & ERP Integration',
      description:
        'Enhance efficiency with custom real estate software development solutions that integrate with your existing business systems.',
    },
    {
      number: '05',
      title: 'Customizable & Scalable Platforms',
      description:
        'Flexible real estate software development solutions tailored to evolving business needs and market trends.',
    },
    {
      number: '06',
      title: 'Immersive Virtual Tours & Smart Property Showcasing',
      description:
        'Enhance engagement with 3D virtual tours, AI-driven recommendations, and interactive property displays.',
    },
    {
      number: '07',
      title: 'Regulatory Compliance & Data Security',
      description:
        'Ensure secure transactions and legal adherence with automated compliance checks and advanced data protection.',
    },
    {
      number: '08',
      title: 'Cloud & On-Premise Deployment Options',
      description:
        'Choose from scalable cloud-based or on-premise real estate software solutions for maximum flexibility.',
    },
    {
      number: '09',
      title: 'Automated Workflows & Cost Optimization',
      description:
        'Boost productivity and reduce operational costs with AI-driven automation and workflow optimization.',
    },
    {
      number: '10',
      title: '24/7 Support & Continuous Maintenance',
      description:
        'Dedicated support ensures uninterrupted performance for real estate software development solutions.',
    },
  ],

  processTitle: (
    <>
      Our Strategic Process for{' '}
      <span className="wk-process__title-accent">
        Developing Scalable Real Estate Software Solutions
      </span>
    </>
  ),
  processSubtitle:
    'At Webkorps, we implement a strategic, agile-driven approach to real estate software development, ensuring efficiency, automation, and seamless scalability. Our advanced solutions empower businesses with AI-driven insights, streamlined property management, and future-ready digital transformation.',
  processSteps: [
    {
      ...PROVEN_DELIVERY_STEPS[0],
      id: 're-discovery-strategy',
      stepNumber: 1,
      title: '01. Discovery and Strategy',
      description:
        'We analyze business needs, industry trends, and compliance requirements to craft a tailored real estate software development plan.',
    },
    {
      ...PROVEN_DELIVERY_STEPS[1],
      id: 're-design-prototyping',
      stepNumber: 2,
      title: '02. Design and Prototyping',
      description:
        'Our team creates intuitive, user-friendly interfaces, ensuring seamless property browsing, management, and transaction experiences.',
    },
    {
      ...PROVEN_DELIVERY_STEPS[2],
      id: 're-development-integration',
      stepNumber: 3,
      title: '03. Development and Integration',
      description:
        'We develop AI-powered, cloud-enabled real estate solutions with CRM, MLS, and third-party service integrations for maximum efficiency.',
    },
    {
      ...PROVEN_DELIVERY_STEPS[3],
      id: 're-testing-qa',
      stepNumber: 4,
      title: '04. Testing and Quality Assurance',
      description:
        'Comprehensive testing ensures security, performance, and compliance, delivering a seamless and reliable real estate software experience.',
    },
    {
      ...PROVEN_DELIVERY_STEPS[4],
      id: 're-deployment-launch',
      stepNumber: 5,
      title: '05. Deployment and Launch',
      description:
        'We ensure smooth software adoption by integrating with CRMs, payment gateways, and property listing platforms for uninterrupted operations.',
    },
    {
      ...PROVEN_DELIVERY_STEPS[5],
      id: 're-ongoing-support',
      stepNumber: 6,
      title: '06. Ongoing Support and Maintenance',
      description:
        'Our team provides 24/7 support, security updates, and performance enhancements to keep your real estate software optimized and future-ready.',
    },
  ],

  outcomesTitle: (
    <>
      Measure What Changes <span className="wk-service-outcomes__title-accent">Across Your Portfolio</span>
    </>
  ),
  outcomesSubtitle: 'Compare buildings using the same reporting period and definitions.',
  outcomes: [
    {
      id: 'lease-turnaround',
      number: '01',
      title: '01. Lease Turnaround',
      description:
        'Track days between approved terms and the final signature, including time spent on revisions.',
      image: automateImg,
      imageAlt: 'Lease turnaround tracking 3D illustration',
    },
    {
      id: 'energy-use',
      number: '02',
      title: '02. Energy Use',
      description: 'Compare consumption per occupied square foot across similar seasons and buildings.',
      image: smarterDecisionsImg,
      imageAlt: 'Building energy use analytics 3D illustration',
    },
    {
      id: 'on-time-collections',
      number: '03',
      title: '03. On-Time Collections',
      description:
        'Count cleared payments by due date and separate disputed items from genuine arrears.',
      image: seamlessExpImg,
      imageAlt: 'On-time rent collections 3D illustration',
    },
    {
      id: 'resident-retention',
      number: '04',
      title: '04. Resident Retention',
      description:
        'Track renewals against expiring leases and review recurring maintenance issues before renewal season.',
      image: scaleLimitsImg,
      imageAlt: 'Resident retention tracking 3D illustration',
    },
  ],

  techStackTitle1: 'Technology Behind',
  techStackTitle2: 'Our Real Estate Solutions',
  techStackSubtitle:
    'We select tools to fit your current systems, user needs and operating environment.',

  testimonialsTitle: (
    <>
      What Our Clients Say About <span className="wk-testimonials__title-accent">Webkorps</span>
    </>
  ),
  testimonialsSubtitle: 'Clients share how their teams use the software we built together.',

  faqTitle: (
    <>
      Everything You Need to Know:{' '}
      <span className="wk-faq__title-accent">Real Estate Software Development FAQs</span>
    </>
  ),
  faqSubtitle:
    'Find answers to common questions about real estate software solutions, MLS/IDX integration, IoT, and security.',
  faqs: [
    {
      id: 're-faq-1',
      question: 'What is real estate software, and how does it benefit businesses?',
      answer:
        'Real estate software is a digital solution designed to streamline property management, automate workflows, and enhance client interactions. It helps realtors, brokers, and property managers improve operational efficiency, optimize sales processes, and ensure seamless transactions.',
      isApproved: true,
    },
    {
      id: 're-faq-2',
      question: 'What types of real estate software solutions are available?',
      answer:
        'Real estate software includes Property Management Systems (PMS), Real Estate CRM, MLS integration platforms, HOA management software, Virtual Tour software, and Smart Contract solutions for secure and automated transactions.',
      isApproved: true,
    },
    {
      id: 're-faq-3',
      question: 'How can AI-powered real estate software enhance decision-making?',
      answer:
        'AI-driven real estate solutions leverage predictive analytics, automate property valuation, improve lead scoring, and enhance customer engagement by offering personalized property recommendations based on user preferences.',
      isApproved: true,
    },
    {
      id: 're-faq-4',
      question: 'Can real estate software integrate with MLS and IDX systems?',
      answer:
        'Yes, MLS and IDX integrations ensure real-time property updates, seamless listing management, and better visibility across multiple real estate platforms, improving customer engagement and property exposure.',
      isApproved: true,
    },
    {
      id: 're-faq-5',
      question: 'How does IoT improve real estate property management?',
      answer:
        'IoT-enabled real estate solutions enhance smart home automation, energy efficiency, security monitoring, and predictive maintenance, allowing property managers to offer a seamless and connected living experience.',
      isApproved: true,
    },
    {
      id: 're-faq-6',
      question: 'What security measures should real estate software have?',
      answer:
        'Robust real estate software includes multi-layer encryption, role-based access control, compliance with data privacy laws (GDPR, HIPAA), secure cloud storage, and regular security audits to protect sensitive information.',
      isApproved: true,
    },
  ],

  ctaTitle: 'Bring Your Property Operations Together',
  ctaDesc:
    'Tell us how you manage properties today and where information gets lost between agents, residents and owners.',
  ctaButtonText: 'Discuss Your Real Estate Project',
};
