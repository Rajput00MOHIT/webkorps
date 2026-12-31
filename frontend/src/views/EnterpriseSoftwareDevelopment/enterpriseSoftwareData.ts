import discoveryImg from '../../assets/Webkorps/enterprise-software-development/01-enterprise-software-consulting.png';
import enterpriseImg from '../../assets/Webkorps/enterprise-software-development/02-custom-enterprise-software-development.png';
import mobileAppImg from '../../assets/Webkorps/enterprise-software-development/03-enterprise-mobile-app-development.png';
import customWebImg from '../../assets/Webkorps/enterprise-software-development/04-enterprise-web-development.png';
import integrationsImg from '../../assets/Webkorps/enterprise-software-development/05-software-integration-services.png';
import enterprisePageImg from '../../assets/Webkorps/enterprise-software-development/06-legacy-application-modernization.png';
import enterpriseDataImg from '../../assets/Webkorps/enterprise-software-development/07-enterprise-data-management.png';
import enterpriseMobilityImg from '../../assets/Webkorps/enterprise-software-development/08-enterprise-mobility-services.png';
import cloudDevopsImg from '../../assets/Webkorps/enterprise-software-development/09-enterprise-software-testing.png';
import digitalTransformImg from '../../assets/Webkorps/enterprise-software-development/10-digital-transformation-services.png';
import cyberSecurityImg from '../../assets/Webkorps/enterprise-software-development/11-cybersecurity-services.png';
import itServiceImg from '../../assets/Webkorps/enterprise-software-development/12-application-maintenance-support.png';

import automateImg from '../../assets/Webkorps 3/enterprise-software-development/outcomes/01-streamlined-business-operations.png';
import smarterDecisionsImg from '../../assets/Webkorps 3/enterprise-software-development/outcomes/02-unified-business-intelligence.png';
import seamlessExpImg from '../../assets/Webkorps 3/enterprise-software-development/outcomes/03-seamless-system-integration.png';
import scaleLimitsImg from '../../assets/Webkorps 3/enterprise-software-development/outcomes/04-enterprise-security-governance.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const ENTERPRISE_SOFTWARE_OUTCOMES: OutcomeItem[] = [
  {
    id: 'streamlined-operations',
    number: '01',
    title: '01. Streamlined Business Operations',
    description:
      'Automate repetitive processes, eliminate manual bottlenecks, and connect cross-department workflows to improve operational efficiency.',
    image: automateImg,
    imageAlt: 'Streamlined enterprise business operations 3D illustration',
  },
  {
    id: 'unified-bi',
    number: '02',
    title: '02. Unified Business Intelligence',
    description:
      'Bring information from multiple enterprise systems into a centralized environment to improve reporting, visibility, and data-driven decision-making.',
    image: smarterDecisionsImg,
    imageAlt: 'Unified enterprise business intelligence 3D illustration',
  },
  {
    id: 'seamless-system-integration',
    number: '03',
    title: '03. Seamless System Integration',
    description:
      'Connect existing enterprise applications, legacy platforms, cloud environments, and third-party tools to create a unified technology ecosystem.',
    image: seamlessExpImg,
    imageAlt: 'Seamless enterprise system integration 3D illustration',
  },
  {
    id: 'enterprise-security-governance',
    number: '04',
    title: '04. Enterprise Security & Governance',
    description:
      'Strengthen enterprise security with role-based access, authentication controls, data protection, audit trails, and governance practices aligned with business requirements.',
    image: scaleLimitsImg,
    imageAlt: 'Enterprise security and governance 3D illustration',
  },
];

export const ENTERPRISE_SOFTWARE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'enterprise-consulting',
    number: '01',
    title: 'Enterprise Software Consulting',
    description:
      'Unlock the potential of your business through our enterprise software consulting services. At Webkorps, we align innovative technological solutions with your organizational objectives, thereby ensuring strategic growth through optimized software development and seamless integration.',
    image: discoveryImg,
    imageAlt: 'Enterprise software consulting 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'custom-enterprise-software',
    number: '02',
    title: 'Custom Enterprise Software Development',
    description:
      'Our custom enterprise software development services empower your organization with tailored solutions. We design scalable, secure, and high-performance enterprise software systems that enhance operational efficiency and address your specific business requirements.',
    image: enterpriseImg,
    imageAlt: 'Custom enterprise software development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'enterprise-mobile-app',
    number: '03',
    title: 'Enterprise Mobile App Development',
    description:
      'Webkorps specializes in enterprise mobile application development that enhances workforce mobility, allowing teams to work efficiently from diverse locations. We develop secure and scalable enterprise mobile solutions that increase productivity and streamline operational processes.',
    image: mobileAppImg,
    imageAlt: 'Enterprise mobile app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'enterprise-web-dev',
    number: '04',
    title: 'Enterprise Web Development',
    description:
      'Through our enterprise web development services, we create robust and user-friendly enterprise web applications designed for scalability. Our enterprise web solutions facilitate enhanced collaboration, streamline workflows, and improve user experiences across all devices.',
    image: customWebImg,
    imageAlt: 'Enterprise web development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'software-integration-services',
    number: '05',
    title: 'Software Integration Services',
    description:
      'Our enterprise software integration services connect disparate systems, enabling seamless data flow and improving collaboration throughout your organization. We ensure that your software solutions operate cohesively, fostering a unified and scalable infrastructure.',
    image: integrationsImg,
    imageAlt: 'Enterprise software integration services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'legacy-app-modernization',
    number: '06',
    title: 'Legacy Application Modernization',
    description:
      'Future-proof your organization with our legacy application modernization services. We upgrade outdated systems to ensure compatibility with contemporary technologies, enhance performance, and provide long-term sustainability.',
    image: enterprisePageImg,
    imageAlt: 'Legacy application modernization 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'enterprise-data-management',
    number: '07',
    title: 'Enterprise Data Management',
    description:
      'Our enterprise data management solutions enable secure organization, storage, and analysis of your business data. We ensure that you have access to valuable insights, facilitating informed decision-making and driving organizational growth.',
    image: enterpriseDataImg,
    imageAlt: 'Enterprise data management 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'enterprise-mobility-services',
    number: '08',
    title: 'Enterprise Mobility Services',
    description:
      "Our enterprise mobility services empower your workforce to access applications and data seamlessly. Our enterprise mobile solutions enhance operational efficiency and collaboration, ensuring the continuity of business in today's fast-paced, mobile-centric environment.",
    image: enterpriseMobilityImg,
    imageAlt: 'Enterprise mobility services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'enterprise-software-testing',
    number: '09',
    title: 'Enterprise Software Testing',
    description:
      'Ensure optimal performance through our enterprise software testing services. We conduct rigorous testing of all application aspects, including functionality and security, to guarantee that your software adheres to the highest standards of reliability and user satisfaction.',
    image: cloudDevopsImg,
    imageAlt: 'Enterprise software testing 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'digital-transformation-services',
    number: '10',
    title: 'Digital Transformation Services',
    description:
      'Embrace transformation through our digital transformation services. We assist businesses in modernizing their operations by adopting new technologies, increasing efficiency, and generating data-driven insights that empower informed decision-making and enhance competitive advantage.',
    image: digitalTransformImg,
    imageAlt: 'Enterprise digital transformation services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cybersecurity-services',
    number: '11',
    title: 'Cybersecurity Services',
    description:
      'Safeguard your business data and systems with our comprehensive cybersecurity services. We implement proactive measures to protect your enterprise from evolving threats and vulnerabilities, ensuring that your software solutions are secure and compliant.',
    image: cyberSecurityImg,
    imageAlt: 'Enterprise cybersecurity services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'application-maintenance-support',
    number: '12',
    title: 'Application Maintenance & Support',
    description:
      'Maximize the performance of your enterprise software with our application maintenance and support services. We provide ongoing updates, troubleshooting, and optimization to ensure that your enterprise applications remain secure, functional, and current.',
    image: itServiceImg,
    imageAlt: 'Application maintenance and support 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const ENTERPRISE_SOFTWARE_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'erp-core-business',
    number: '01',
    title: 'ERP & Core Business Management Systems',
    description:
      'Centralize finance, procurement, inventory, manufacturing, and human resource operations through integrated enterprise resource planning platforms.',
  },
  {
    id: 'supply-chain-logistics',
    number: '02',
    title: 'Supply Chain & Logistics Management Platforms',
    description:
      'Improve supply chain visibility with inventory management, warehouse operations, shipment tracking, fleet management, and logistics coordination systems.',
  },
  {
    id: 'enterprise-integration-platforms',
    number: '03',
    title: 'Enterprise Integration Platforms',
    description:
      'Connect ERP, CRM, databases, cloud applications, and legacy systems through APIs, middleware, and centralized integration architectures.',
  },
  {
    id: 'compliance-document-mgmt',
    number: '04',
    title: 'Compliance & Document Management Systems',
    description:
      'Manage enterprise documentation, approval workflows, audit trails, digital records, and access permissions through centralized document management platforms.',
  },
  {
    id: 'custom-crm-relationship',
    number: '05',
    title: 'Custom CRM & Relationship Management Systems',
    description:
      'Improve customer relationships with customized sales pipelines, account management, lead tracking, customer communication, and reporting capabilities.',
  },
  {
    id: 'legacy-enterprise-modernization',
    number: '06',
    title: 'Legacy Enterprise System Modernization',
    description:
      'Modernize outdated applications and infrastructure with scalable architecture, cloud migration, improved integrations, and maintainable technology platforms.',
  },
];

export const ENTERPRISE_SOFTWARE_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'discovery-strategy',
    stepNumber: 1,
    title: '01. Discovery and Strategy',
    description:
      'We analyze your business challenges and objectives to create a strategic plan that aligns the software with your organizational goals.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'design-prototyping',
    stepNumber: 2,
    title: '02. Design and Prototyping',
    description:
      'Our expert design team focuses on user-centric interfaces that enhance interaction and engagement across platforms.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'development-integration',
    stepNumber: 3,
    title: '03. Development and Integration',
    description:
      'We build high-performance, scalable custom enterprise software tailored to your needs, ensuring smooth integration with existing systems.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'testing-qa',
    stepNumber: 4,
    title: '04. Testing and Quality Assurance',
    description:
      'We conduct rigorous testing to ensure security, reliability, and defect-free performance, meeting the high standards required for enterprise applications.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'deployment-launch',
    stepNumber: 5,
    title: '05. Deployment and Launch',
    description:
      'Our development team manages the deployment, ensuring the software integrates seamlessly into your operations from day one.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'ongoing-support',
    stepNumber: 6,
    title: '06. Ongoing Support and Maintenance',
    description:
      'After deployment, we offer continuous maintenance and optimization to keep your software secure and adaptable as your organization grows.',
  },
];

export const ENTERPRISE_SOFTWARE_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE ENTERPRISE',
    solutionTitle: 'Patient Care, Hospital Management & Telemedicine',
    challenge:
      'Healthcare enterprises require unified software to coordinate patient care, hospital workflows, and provider-patient communication securely.',
    engineering:
      'We provide custom enterprise software that enhances patient care, simplifies hospital management, and facilitates telemedicine, allowing seamless communication between providers and patients.',
    bulletPoints: [
      'Centralized hospital and clinical operations management.',
      'Integrated telemedicine and patient-provider communication.',
      'Built around healthcare privacy and compliance requirements.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS ENTERPRISE',
    solutionTitle: 'Route Planning & Supply Chain Visibility',
    challenge:
      'Enterprise logistics networks require real-time visibility across shipments, routes, and multi-carrier operations.',
    engineering:
      'Our enterprise software optimizes route planning, enhances real-time tracking, and improves supply chain visibility, increasing operational efficiency.',
    bulletPoints: [
      'Optimized route planning and fleet coordination.',
      'Real-time shipment tracking across supply chain stages.',
      'Improved visibility and operational efficiency.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH ENTERPRISE',
    solutionTitle: 'Financial Security & Payment Systems',
    challenge:
      'Fintech enterprises must protect sensitive financial transactions while delivering fast, reliable payment experiences.',
    engineering:
      'We develop enterprise solutions that enhance financial security, optimize payment systems, and improve user experiences for fintech companies.',
    bulletPoints: [
      'Enterprise-grade financial security and access controls.',
      'Optimized payment processing and ledger workflows.',
      'Seamless user experiences across financial platforms.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH ENTERPRISE',
    solutionTitle: 'Property Management & Virtual Tours',
    challenge:
      'Large real estate portfolios need unified platforms for property management, virtual showcases, and buyer-seller workflows.',
    engineering:
      'Our enterprise software simplifies property management, enables virtual tours, and connects buyers and sellers, enhancing the real estate experience.',
    bulletPoints: [
      'Centralized property portfolio and tenant management.',
      'Interactive virtual tours and rich property listings.',
      'Streamlined buyer-seller communication and transactions.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL ENTERPRISE',
    solutionTitle: 'Inventory Management, Sales Tracking & Payments',
    challenge:
      'Retail enterprises need connected systems to manage inventory, track multi-channel sales, and unify checkout experiences.',
    engineering:
      'We assist retail businesses with inventory management, sales tracking, and payment integration to drive revenue growth and create seamless shopping experiences.',
    bulletPoints: [
      'Unified inventory management across stores and channels.',
      'Real-time sales tracking and revenue analytics.',
      'Seamless payment integrations and shopping experiences.',
    ],
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    badge: 'WAREHOUSE ENTERPRISE',
    solutionTitle: 'Inventory Tracking & Order Processing',
    challenge:
      'High-volume warehouses require accurate inventory tracking and streamlined order processing to eliminate fulfillment delays.',
    engineering:
      'Our enterprise solutions optimize inventory tracking, enhance order processing, and streamline operations to boost efficiency.',
    bulletPoints: [
      'Real-time warehouse inventory tracking and cycle accuracy.',
      'Faster order processing and dispatch coordination.',
      'Streamlined warehouse workflows at enterprise scale.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL ENTERPRISE',
    solutionTitle: 'Booking Systems & Personalized Itineraries',
    challenge:
      'Travel enterprises need scalable booking platforms that simplify itinerary management and elevate traveler satisfaction.',
    engineering:
      'We offer enterprise software that streamlines booking, enhances customer experiences, and simplifies itinerary management for personalized travel.',
    bulletPoints: [
      'High-throughput booking and reservation workflows.',
      'Simplified itinerary management for personalized trips.',
      'Connected customer experience across travel touchpoints.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness & Wellness',
    badge: 'WELLNESS ENTERPRISE',
    solutionTitle: 'Personalized Plans & Progress Tracking',
    challenge:
      'Fitness enterprises need scalable platforms to deliver tailored plans, track member progress, and provide nutritional guidance.',
    engineering:
      'We create enterprise software for fitness businesses to deliver personalized plans, track progress, and provide nutritional guidance, promoting healthier lifestyles.',
    bulletPoints: [
      'Personalized workout plans and coaching workflows.',
      'Member progress tracking and engagement analytics.',
      'Integrated nutritional guidance and wellness tools.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH ENTERPRISE',
    solutionTitle: 'Resource Tracking & Sustainable Farm Management',
    challenge:
      'Agribusinesses require enterprise tools to monitor weather, track resources, and manage large-scale farm operations sustainably.',
    engineering:
      'Our enterprise solutions track resources, monitor weather, and improve farm management for sustainable practices.',
    bulletPoints: [
      'Comprehensive farm resource and input tracking.',
      'Weather monitoring and field condition insights.',
      'Sustainable farm management at enterprise scale.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA ENTERPRISE',
    solutionTitle: 'Video Streaming & Interactive Content',
    challenge:
      'Media enterprises need resilient platforms for high-concurrency video streaming, gaming, and interactive digital content.',
    engineering:
      'We focus on creating immersive enterprise software experiences in video streaming, gaming, and interactive content.',
    bulletPoints: [
      'Scalable video streaming and media delivery.',
      'Interactive content experiences for global audiences.',
      'High-engagement entertainment platforms.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING ENTERPRISE',
    solutionTitle: 'Scalable Multiplayer Gaming Platforms',
    challenge:
      'Gaming enterprises require scalable platforms capable of supporting real-time multiplayer sessions and rich graphics.',
    engineering:
      'We specialize in developing scalable gaming platforms with real-time multiplayer functionality and stunning graphics for an unforgettable experience.',
    bulletPoints: [
      'Real-time multiplayer architecture at scale.',
      'High-performance graphics and responsive gameplay.',
      'Reliable backend infrastructure for live player communities.',
    ],
  },
];

export const ENTERPRISE_SOFTWARE_FAQS: FAQItemData[] = [
  {
    id: 'ent-what-is',
    question: 'What is enterprise software development?',
    answer:
      'Enterprise software development involves designing and building applications that support complex organizational processes, large user groups, multiple departments, and interconnected business systems. These solutions are designed around enterprise requirements for scalability, security, integration, and operational reliability.',
    isApproved: true,
  },
  {
    id: 'ent-types',
    question: 'What types of enterprise software does Webkorps develop?',
    answer:
      'We develop customized ERP platforms, business process management systems, enterprise portals, CRM solutions, supply chain platforms, manufacturing systems, document management applications, and enterprise integration solutions.',
    isApproved: true,
  },
  {
    id: 'ent-sap-oracle-salesforce',
    question: 'Can you integrate custom enterprise software with SAP, Oracle, and Salesforce?',
    answer:
      'Yes. We develop API-based and middleware integration solutions to connect custom enterprise applications with platforms such as SAP, Oracle, Salesforce, Microsoft Dynamics, and other business systems, depending on their available integration capabilities.',
    isApproved: true,
  },
  {
    id: 'ent-scalability',
    question: 'How do you ensure enterprise software can handle large numbers of users?',
    answer:
      'We consider scalability during architecture planning and development. Depending on project requirements, solutions may use distributed architecture, load balancing, caching, asynchronous processing, database optimization, and horizontal scaling.',
    isApproved: true,
  },
  {
    id: 'ent-security',
    question: 'How do you protect sensitive enterprise information?',
    answer:
      'We implement security measures based on business and regulatory requirements. These may include encryption, role-based access control, secure authentication, multi-factor authentication, audit logging, and security testing.',
    isApproved: true,
  },
  {
    id: 'ent-timeline',
    question: 'How long does enterprise software development take?',
    answer:
      'Project timelines depend on application complexity, integrations, infrastructure requirements, and the number of business workflows involved. We establish a phased development roadmap with defined milestones after evaluating your requirements.',
    isApproved: true,
  },
  {
    id: 'ent-modernize',
    question: 'Can you modernize our existing enterprise systems?',
    answer:
      'Yes. We help organizations modernize legacy applications through architecture upgrades, application refactoring, cloud migration, API development, and integration with modern enterprise platforms.',
    isApproved: true,
  },
  {
    id: 'ent-maintenance',
    question: 'Do you provide ongoing enterprise software maintenance and support?',
    answer:
      'Yes. We provide ongoing application maintenance, technical support, performance monitoring, security updates, and enhancements. Support arrangements and service-level expectations can be defined according to project requirements.',
    isApproved: true,
  },
  {
    id: 'ent-roles',
    question: 'Can enterprise software be customized for different departments and user roles?',
    answer:
      'Yes. We develop enterprise applications with role-based access, department-specific workflows, personalized dashboards, and permission structures aligned with organizational responsibilities.',
    isApproved: true,
  },
];
