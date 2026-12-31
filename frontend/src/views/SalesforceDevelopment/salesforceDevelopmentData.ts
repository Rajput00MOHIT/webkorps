import discoveryImg from '../../assets/Webkorps/salesforce-development/01-salesforce-consulting.png';
import customWebImg from '../../assets/Webkorps/salesforce-development/02-salesforce-customization.png';
import integrationsImg from '../../assets/Webkorps/salesforce-development/03-salesforce-integration.png';
import enterpriseImg from '../../assets/Webkorps/salesforce-development/04-salesforce-implementation.png';
import itServiceImg from '../../assets/Webkorps/salesforce-development/05-salesforce-support.png';
import customSoftwareImg from '../../assets/Webkorps/salesforce-development/06-salesforce-app-development.png';
import cloudDevopsImg from '../../assets/Webkorps/salesforce-development/07-force-com-development.png';

import automateImg from '../../assets/Webkorps 3/salesforce-development/outcomes/01-faster-sales-processes.png';
import smarterDecisionsImg from '../../assets/Webkorps 3/salesforce-development/outcomes/02-a-unified-customer-view.png';
import seamlessExpImg from '../../assets/Webkorps 3/salesforce-development/outcomes/03-connected-enterprise-systems.png';
import scaleLimitsImg from '../../assets/Webkorps 3/salesforce-development/outcomes/04-better-data-control-security.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const SALESFORCE_OUTCOMES: OutcomeItem[] = [
  {
    id: 'faster-sales-processes',
    number: '01',
    title: '01. Faster Sales Processes',
    description:
      'Automate lead assignment, opportunity management, follow-ups, and sales workflows to help teams reduce manual work and manage pipelines more effectively.',
    image: automateImg,
    imageAlt: 'Faster Salesforce sales processes 3D illustration',
  },
  {
    id: 'unified-customer-view',
    number: '02',
    title: '02. A Unified Customer View',
    description:
      'Connect customer records, sales activities, service interactions, and business data to give teams better visibility into customer relationships.',
    image: smarterDecisionsImg,
    imageAlt: 'Unified Salesforce customer view 3D illustration',
  },
  {
    id: 'connected-enterprise-systems',
    number: '03',
    title: '03. Connected Enterprise Systems',
    description:
      'Integrate Salesforce with ERP platforms, accounting software, marketing tools, and internal applications to improve data consistency and cross-functional collaboration.',
    image: seamlessExpImg,
    imageAlt: 'Connected Salesforce enterprise systems 3D illustration',
  },
  {
    id: 'better-data-control-security',
    number: '04',
    title: '04. Better Data Control & Security',
    description:
      'Strengthen data governance with role-based access, field-level permissions, validation rules, and security configurations aligned with your business requirements.',
    image: scaleLimitsImg,
    imageAlt: 'Salesforce data control and security 3D illustration',
  },
];

export const SALESFORCE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'salesforce-consulting',
    number: '01',
    title: 'Salesforce Consulting',
    description:
      'We help you identify how Salesforce fits into your business by evaluating current processes, defining clear objectives, and building a strategy that supports sustainable growth and efficiency.',
    image: discoveryImg,
    imageAlt: 'Salesforce consulting 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'salesforce-customization',
    number: '02',
    title: 'Salesforce Customization',
    description:
      'Our team reshapes Salesforce to match your workflows by creating custom features, refining user interfaces, and optimizing system functionality for better usability and performance.',
    image: customWebImg,
    imageAlt: 'Salesforce customization 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'salesforce-integration',
    number: '03',
    title: 'Salesforce Integration',
    description:
      'We establish reliable connections between Salesforce and your existing tools, enabling consistent data flow and ensuring all systems work together without operational disruptions.',
    image: integrationsImg,
    imageAlt: 'Salesforce integration 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'salesforce-implementation',
    number: '04',
    title: 'Salesforce Implementation',
    description:
      'We set up Salesforce with a structured approach, ensuring proper configuration, smooth onboarding, and a foundation that supports your business processes from the start.',
    image: enterpriseImg,
    imageAlt: 'Salesforce implementation 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'salesforce-support',
    number: '05',
    title: 'Salesforce Support',
    description:
      'Our support services keep your system running efficiently through continuous monitoring, quick issue resolution, and regular updates to maintain performance and reliability.',
    image: itServiceImg,
    imageAlt: 'Salesforce support 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'salesforce-app-dev',
    number: '06',
    title: 'Salesforce App Development',
    description:
      'We develop custom applications within Salesforce to extend its capabilities, helping you introduce new functionalities that align with your evolving business requirements.',
    image: customSoftwareImg,
    imageAlt: 'Salesforce app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'force-com-dev',
    number: '07',
    title: 'Force.com Development',
    description:
      'We build tailored applications on Force.com to automate operations, simplify complex tasks, and create solutions that directly support your business goals.',
    image: cloudDevopsImg,
    imageAlt: 'Force.com development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const SALESFORCE_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'sales-cloud-automation',
    number: '01',
    title: 'Sales Cloud & pipeline automation',
    description: 'Lead scoring, automated deal flows, quote-to-cash (CPQ), and revenue forecasting.',
  },
  {
    id: 'service-cloud-support',
    number: '02',
    title: 'Service Cloud & omnichannel support',
    description: 'AI-assisted agent consoles, automated case routing, knowledge bases, and SLA management.',
  },
  {
    id: 'experience-cloud-communities',
    number: '03',
    title: 'Experience Cloud portals & communities',
    description: 'Branded partner portals, vendor extranets, and customer self-service communities.',
  },
  {
    id: 'appexchange-engineering',
    number: '04',
    title: 'AppExchange product engineering',
    description: 'Building, packaging, security-reviewing, and publishing ISV AppExchange applications.',
  },
  {
    id: 'enterprise-salesforce-integrations',
    number: '05',
    title: 'Enterprise Salesforce integrations',
    description: 'MuleSoft, REST/SOAP APIs connecting Salesforce to ERP, billing, and custom databases.',
  },
  {
    id: 'agentforce-einstein-ai',
    number: '06',
    title: 'Agentforce & Einstein AI customization',
    description: 'Autonomous AI service agents, predictive lead routing, and generative email summaries.',
  },
];

export const SALESFORCE_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'sf-discovery-planning',
    stepNumber: 1,
    title: '01. Business Discovery & Planning',
    description:
      'We analyze your operational needs, challenges, and goals to define a clear Salesforce roadmap aligned with your business direction.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'sf-solution-structuring',
    stepNumber: 2,
    title: '02. Solution Structuring & Configuration',
    description:
      'Our team designs and configures Salesforce components to reflect your workflows, ensuring a seamless fit with your internal processes.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'sf-data-transition',
    stepNumber: 3,
    title: '03. Data Transition & Alignment',
    description:
      'We transfer and restructure your data into Salesforce, maintaining consistency, accuracy, and easy accessibility across the platform.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'sf-validation-tuning',
    stepNumber: 4,
    title: '04. Validation & System Fine-Tuning',
    description:
      'We conduct detailed testing to ensure functionality, refine system behavior, and optimize performance before deployment.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'sf-launch-adoption',
    stepNumber: 5,
    title: '05. System Launch & Adoption',
    description:
      'We introduce Salesforce into your environment with a controlled rollout, ensuring a smooth transition for teams and minimal disruption.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'sf-enablement-improvement',
    stepNumber: 6,
    title: '06. Enablement & Continuous Improvement',
    description:
      'We support your teams with training and continuously enhance the system to keep it aligned with your evolving business needs.',
  },
];

export const SALESFORCE_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE CRM',
    solutionTitle: 'Connected Patient Experiences & Health Records',
    challenge:
      'Healthcare teams struggle with fragmented patient communications, manual appointment scheduling, and siloed clinical records.',
    engineering:
      'Enable connected patient experiences, manage appointments efficiently, and maintain accurate health records through a centralized and secure Salesforce environment.',
    bulletPoints: [
      'Connected patient experiences across care touchpoints.',
      'Efficient appointment and care coordination workflows.',
      'Centralized, accurate, and secure health records.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS CRM',
    solutionTitle: 'Shipment Coordination & Operational Transparency',
    challenge:
      'Logistics teams face disjointed client updates and limited operational transparency across fast-moving shipments.',
    engineering:
      'Coordinate shipments, manage client communication, and improve operational transparency with Salesforce solutions built for dynamic logistics environments.',
    bulletPoints: [
      'Centralized shipment coordination and status tracking.',
      'Automated client communication and updates.',
      'Improved transparency across dynamic logistics workflows.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH CRM',
    solutionTitle: 'Secure Transactions & Financial Automation',
    challenge:
      'Financial institutions need trusted CRM workflows that secure transactions, automate financial processes, and elevate client experiences.',
    engineering:
      'Secure transactions, automate financial processes, and enhance user experience with our fintech software solutions designed for security, trust, and efficiency.',
    bulletPoints: [
      'High-trust financial data governance and security.',
      'Automated financial processes and client onboarding.',
      'Enhanced user experience across client touchpoints.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH CRM',
    solutionTitle: 'Property Management & Virtual Tours',
    challenge:
      'Real estate organizations need unified CRM tools to manage listings, showcase virtual tours, and connect buyers and sellers.',
    engineering:
      'Simplify property management, integrate virtual tours, and connect buyers and sellers with our real estate software solutions for an enhanced transaction experience.',
    bulletPoints: [
      'Streamlined property management and lead tracking.',
      'Integrated virtual tours and rich listing portals.',
      'Enhanced buyer-seller transaction experiences.',
    ],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-Commerce',
    badge: 'RETAIL CRM',
    solutionTitle: 'Data-Driven Shopping & Omnichannel Loyalty',
    challenge:
      'Retailers struggle to unify customer behavior insights across channels and convert shoppers into repeat loyal buyers.',
    engineering:
      'Create data-driven shopping experiences, track customer behavior, and manage omnichannel interactions to increase conversions and customer loyalty.',
    bulletPoints: [
      'Unified customer behavior tracking across channels.',
      'Data-driven shopping experiences that lift conversions.',
      'Omnichannel engagement and customer loyalty programs.',
    ],
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    badge: 'WAREHOUSE CRM',
    solutionTitle: 'Inventory Tracking & Order Processing',
    challenge:
      'Warehouse operations require tight alignment between customer orders, inventory availability, and fulfillment execution.',
    engineering:
      'Optimize inventory tracking, streamline order processing, and improve warehouse efficiency with our warehouse management software solutions.',
    bulletPoints: [
      'Real-time inventory tracking and stock visibility.',
      'Streamlined order processing and fulfillment coordination.',
      'Higher warehouse operational efficiency.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL CRM',
    solutionTitle: 'Booking Workflows & Personalized Itineraries',
    challenge:
      'Travel providers need connected CRM systems to manage bookings, deliver personalized itineraries, and provide responsive support.',
    engineering:
      'Facilitate seamless flight, hotel, and vacation bookings with our travel software solutions, offering personalized itineraries and real-time assistance.',
    bulletPoints: [
      'Seamless flight, hotel, and vacation booking flows.',
      'Personalized traveler itineraries and preferences.',
      'Real-time traveler assistance and service support.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness and Wellness',
    badge: 'WELLNESS CRM',
    solutionTitle: 'Customized Plans, Progress & Nutrition Insights',
    challenge:
      'Fitness and wellness brands need personalized member engagement to track progress and sustain long-term retention.',
    engineering:
      'Deliver customized workout plans, track progress, and provide nutritional insights with our fitness and wellness software solutions for enhanced user engagement.',
    bulletPoints: [
      'Customized workout plans and member journeys.',
      'Real-time progress tracking and milestones.',
      'Nutritional insights and personalized engagement.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH CRM',
    solutionTitle: 'Farm Management & Crop Monitoring',
    challenge:
      'Agribusinesses need connected platforms to manage grower relationships, supply chains, and crop monitoring data.',
    engineering:
      'Enhance farm management, streamline supply chains, and optimize crop monitoring with our agriculture software solutions designed for modern farming needs.',
    bulletPoints: [
      'Centralized farm management and grower CRM.',
      'Streamlined agricultural supply chain workflows.',
      'Data-driven crop monitoring and planning.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA CRM',
    solutionTitle: 'Streaming & Interactive Audience Engagement',
    challenge:
      'Media companies need connected subscriber management and interactive content experiences to grow digital engagement.',
    engineering:
      'Enable seamless streaming, interactive content, and gaming experiences with our entertainment software solutions, enhancing digital engagement.',
    bulletPoints: [
      'Seamless streaming and subscriber experiences.',
      'Interactive content and audience engagement.',
      'Cross-channel digital entertainment workflows.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING CRM',
    solutionTitle: 'Immersive Multiplayer & Player Engagement',
    challenge:
      'Gaming studios need scalable player support, community management, and real-time multiplayer engagement tools.',
    engineering:
      'Create immersive gaming experiences with high-performance graphics, real-time multiplayer capabilities, and interactive gameplay features.',
    bulletPoints: [
      'High-performance interactive gameplay experiences.',
      'Real-time multiplayer support and player operations.',
      'Connected community and player engagement.',
    ],
  },
];

export const SALESFORCE_FAQS: FAQItemData[] = [
  {
    id: 'sf-certified-devs',
    question: '01. Are your Salesforce developers and architects certified?',
    answer:
      'Our Salesforce development capabilities can support platform customization, application development, integrations, and administration. Specific Salesforce certifications and credentials should be confirmed based on the professionals assigned to your project. We can share relevant experience and qualifications during the selection process.',
    isApproved: true,
  },
  {
    id: 'sf-governor-limits',
    question: '02. How do you prevent governor limit errors in custom Apex development?',
    answer:
      'We follow Salesforce development best practices, including bulkified triggers, efficient SOQL queries, optimized DML operations, asynchronous processing where appropriate, and Apex unit testing. We also consider platform governor limits during solution architecture and code reviews.',
    isApproved: true,
  },
  {
    id: 'sf-classic-to-lightning',
    question: '03. Can you help migrate our organization from Salesforce Classic to Lightning Experience?',
    answer:
      'Yes. We can assess your existing Salesforce Classic environment, identify legacy components, modernize supported functionality, and migrate relevant interfaces and workflows to Lightning Experience. This may include Visualforce updates, JavaScript button replacements, Lightning Web Components, and user adoption support.',
    isApproved: true,
  },
  {
    id: 'sf-appexchange',
    question: '04. Can you help develop and publish an AppExchange application?',
    answer:
      "Yes. We can support Salesforce application development, packaging, testing, security preparation, and submission activities for AppExchange. The application must satisfy Salesforce's applicable technical, security, and marketplace requirements before approval.",
    isApproved: true,
  },
  {
    id: 'sf-erp-integration',
    question: '05. Can you integrate Salesforce with ERP and other enterprise applications?',
    answer:
      'Yes. We can connect Salesforce with platforms such as SAP, Oracle, NetSuite, accounting systems, marketing applications, and custom databases. Integration approaches may include REST or SOAP APIs, middleware, MuleSoft, and event-driven architecture.',
    isApproved: true,
  },
  {
    id: 'sf-crm-migration',
    question: '06. Can you migrate data from HubSpot, Zoho, or another CRM to Salesforce?',
    answer:
      'Yes. We can help migrate data from existing CRM platforms and legacy systems. The process includes data assessment, cleansing, field mapping, relationship mapping, migration testing, and post-migration validation.',
    isApproved: true,
  },
  {
    id: 'sf-ongoing-support',
    question: '07. Do you provide ongoing Salesforce administration and support?',
    answer:
      'Yes. We can provide ongoing Salesforce administration, user management, configuration updates, workflow improvements, troubleshooting, integration support, and platform optimization according to your engagement requirements.',
    isApproved: true,
  },
  {
    id: 'sf-agentforce-einstein',
    question: '08. Can you customize Salesforce using Agentforce and Einstein AI?',
    answer:
      'We can help evaluate and implement relevant Salesforce AI capabilities, including Agentforce and Einstein features, based on your business use cases. Implementation depends on your Salesforce edition, licensing, data readiness, security requirements, and selected capabilities.',
    isApproved: true,
  },
  {
    id: 'sf-engagement-models',
    question: '09. What engagement models do you offer for Salesforce development?',
    answer:
      'Engagement options may include project-based development, dedicated Salesforce developer support, and ongoing administration or maintenance arrangements. The appropriate model depends on your scope, timeline, technical requirements, and resource needs.',
    isApproved: true,
  },
];
