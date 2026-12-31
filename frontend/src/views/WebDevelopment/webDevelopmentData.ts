import webAppsImg from '../../assets/Webkorps/web-development/01-custom-web-app-development.png';
import webPortalImg from '../../assets/Webkorps/web-development/02-web-portal-development.png';
import mobileAppImg from '../../assets/Webkorps/web-development/03-progressive-web-applications.png';
import enterpriseImg from '../../assets/Webkorps/web-development/04-enterprise-web-development.png';
import frontendDevImg from '../../assets/Webkorps/web-development/05-frontend-development.png';
import cloudDevopsImg from '../../assets/Webkorps/web-development/06-backend-development.png';
import fullStackImg from '../../assets/Webkorps/web-development/07-full-stack-development.png';
import webDevImg from '../../assets/Webkorps/web-development/08-website-development.png';
import discoveryImg from '../../assets/Webkorps/web-development/09-cms-development.png';
import customSoftwareImg from '../../assets/Webkorps/web-development/10-e-commerce-platform-development.png';
import integrationsImg from '../../assets/Webkorps/web-development/11-api-development-and-integration.png';
import webMaintenanceImg from '../../assets/Webkorps/web-development/12-website-maintenance-and-support.png';

import automateImg from '../../assets/Webkorps 3/web-development/outcomes/01-high-performance-web-applications.png';
import smarterDecisionsImg from '../../assets/Webkorps 3/web-development/outcomes/03-enterprise-grade-security.png';
import seamlessExpImg from '../../assets/Webkorps 3/web-development/outcomes/02-seamless-user-experiences.png';
import scaleLimitsImg from '../../assets/Webkorps 3/web-development/outcomes/04-scalable-web-architecture.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const WEB_DEV_OUTCOMES: OutcomeItem[] = [
  {
    id: 'high-performance-web',
    number: '01',
    title: '01. High-Performance Web Applications',
    description:
      'Deliver fast-loading, responsive web experiences through optimized architecture, modern frameworks, and performance-focused development practices.',
    image: automateImg,
    imageAlt: 'High-performance web applications 3D illustration',
  },
  {
    id: 'seamless-ux',
    number: '02',
    title: '02. Seamless User Experiences',
    description:
      'Improve customer engagement with intuitive interfaces, accessible designs, and streamlined workflows that make every interaction easier.',
    image: seamlessExpImg,
    imageAlt: 'Seamless web user experiences 3D illustration',
  },
  {
    id: 'enterprise-security',
    number: '03',
    title: '03. Enterprise-Grade Security',
    description:
      'Protect business information and application environments through secure authentication, data protection, access controls, and security-focused development.',
    image: smarterDecisionsImg,
    imageAlt: 'Enterprise-grade web security 3D illustration',
  },
  {
    id: 'scalable-web-arch',
    number: '04',
    title: '04. Scalable Web Architecture',
    description:
      'Build flexible web platforms that adapt to increasing users, expanding operations, and changing business requirements without compromising reliability.',
    image: scaleLimitsImg,
    imageAlt: 'Scalable web architecture 3D illustration',
  },
];

export const WEB_DEV_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'custom-web-app-dev',
    number: '01',
    title: 'Custom Web App Development',
    description:
      'We build custom web applications to streamline business operations. Our custom web development services ensure flexibility, scalability, and seamless user interaction, tailored to unique business needs for optimal performance, security, and growth.',
    image: webAppsImg,
    imageAlt: 'Custom web app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'web-portal-dev',
    number: '02',
    title: 'Web Portal Development',
    description:
      'We develop secure, scalable web portals that connect businesses with users, partners, and customers. Our web development solutions enhance engagement, collaboration, and satisfaction while ensuring seamless accessibility, data security, and high-performance functionality.',
    image: webPortalImg,
    imageAlt: 'Web portal development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'progressive-web-apps',
    number: '03',
    title: 'Progressive Web Applications',
    description:
      'Our web app development services merge web and mobile features, offering fast, reliable, and app-like experiences. PWAs ensure offline access, enhanced performance, seamless navigation, and increased user engagement across diverse devices and network conditions.',
    image: mobileAppImg,
    imageAlt: 'Progressive web applications 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'enterprise-web-dev',
    number: '04',
    title: 'Enterprise Web Development',
    description:
      'We create enterprise-grade custom web development solutions that enhance efficiency, scalability, and collaboration. Our secure, robust applications optimize business processes, streamline workflows, and support growth while ensuring seamless system integration and data security.',
    image: enterpriseImg,
    imageAlt: 'Enterprise web development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'frontend-dev',
    number: '05',
    title: 'Frontend Development',
    description:
      'We design intuitive, engaging interfaces with modern frameworks, ensuring responsive, seamless user experiences. Our custom web design and development services prioritize performance, accessibility, and cross-device compatibility, delivering visually appealing, high-functioning web applications for businesses.',
    image: frontendDevImg,
    imageAlt: 'Frontend web development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'backend-dev',
    number: '06',
    title: 'Backend Development',
    description:
      'We develop secure, scalable backend systems that process data efficiently. Our web development team ensures seamless integration, high performance, and robust server-side functionality for complex web applications and business operations.',
    image: cloudDevopsImg,
    imageAlt: 'Backend web development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'full-stack-dev',
    number: '07',
    title: 'Full-Stack Development',
    description:
      'Our full-stack web development services cover both frontend and backend, delivering dynamic, scalable applications. We ensure seamless functionality, secure architectures, and robust performance, addressing diverse business needs with end-to-end development expertise.',
    image: fullStackImg,
    imageAlt: 'Full-stack web development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'website-dev',
    number: '08',
    title: 'Website Development',
    description:
      'We craft responsive, high-performance websites tailored to business needs. Our web development company ensures security, functionality, and seamless user experiences across devices, delivering visually appealing and feature-rich web platforms for optimal engagement.',
    image: webDevImg,
    imageAlt: 'Website development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cms-dev',
    number: '09',
    title: 'CMS Development',
    description:
      'We develop user-friendly CMS platforms, enabling businesses to manage content effortlessly. Our custom web development company provides scalable, flexible solutions with complete control, easy updates, and seamless integration for efficient content management.',
    image: discoveryImg,
    imageAlt: 'CMS development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-platform-dev',
    number: '10',
    title: 'E-commerce Platform Development',
    description:
      'We build high-performance e-commerce web development solutions that enhance online business efficiency. Our platforms offer seamless product management, secure transactions, intuitive navigation, and engaging user experiences to drive sales and business growth.',
    image: customSoftwareImg,
    imageAlt: 'E-commerce platform development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'api-dev-integration',
    number: '11',
    title: 'API Development and Integration',
    description:
      'We create secure, scalable APIs for seamless system integration. Our web development consultants ensure smooth interactions between web applications, third-party services, and enterprise systems, enhancing functionality and business connectivity.',
    image: integrationsImg,
    imageAlt: 'API development and integration 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'website-maintenance-support',
    number: '12',
    title: 'Website Maintenance and Support',
    description:
      'We provide ongoing web development services for website maintenance and support, ensuring security, updates, performance optimization, and issue resolution. Our services keep websites functional, reliable, and efficient for an optimal user experience.',
    image: webMaintenanceImg,
    imageAlt: 'Website maintenance and support 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const WEB_DEV_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'corporate-portals',
    number: '01',
    title: 'Corporate & Enterprise Portals',
    description:
      'Centralize internal communication, business information, employee access, and operational workflows through secure enterprise web portals.',
  },
  {
    id: 'customer-partner-portals',
    number: '02',
    title: 'Customer & Partner Portals',
    description:
      'Improve customer and partner experiences with self-service dashboards, account management, document access, and real-time business information.',
  },
  {
    id: 'saas-cloud-platforms',
    number: '03',
    title: 'SaaS & Cloud-Based Platforms',
    description:
      'Develop scalable SaaS products with multi-tenant architecture, subscription management, user administration, and cloud-based infrastructure.',
  },
  {
    id: 'ecommerce-marketplaces',
    number: '04',
    title: 'E-Commerce & Digital Marketplaces',
    description:
      'Create engaging online shopping experiences with product catalogs, inventory management, secure checkout, payment integrations, and order tracking.',
  },
  {
    id: 'realtime-collaboration',
    number: '05',
    title: 'Real-Time Collaboration Platforms',
    description:
      'Improve teamwork and productivity with interactive dashboards, live communication, shared workspaces, and collaborative document management.',
  },
  {
    id: 'pwas',
    number: '06',
    title: 'Progressive Web Applications (PWAs)',
    description:
      'Deliver app-like web experiences with responsive interfaces, offline capabilities, push notifications, and improved accessibility across devices.',
  },
];

export const WEB_DEV_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'discovery-strategy',
    stepNumber: 1,
    title: '01. Discovery and Strategy',
    description:
      'We analyze business goals, target audience, and requirements to create a strategic web development process for optimal results.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'design-prototyping',
    stepNumber: 2,
    title: '02. Design and Prototyping',
    description:
      'Wireframes and prototypes ensure custom web design and development align with functionality, aesthetics, and business expectations before development.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'development-integration',
    stepNumber: 3,
    title: '03. Development and Integration',
    description:
      'Our web development team builds scalable solutions, integrating advanced technologies for seamless user experiences and enhanced functionality.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'testing-qa',
    stepNumber: 4,
    title: '04. Testing and Quality Assurance',
    description:
      'We conduct rigorous testing to ensure web development solutions are secure, error-free, and optimized across devices and platforms.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'deployment-launch',
    stepNumber: 5,
    title: '05. Deployment and Launch',
    description:
      'After testing, we deploy solutions, ensuring smooth functionality, performance monitoring, and seamless user adoption for business success.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'ongoing-support',
    stepNumber: 6,
    title: '06. Ongoing Support and Maintenance',
    description:
      'We provide web development services, offering continuous updates, security enhancements, and maintenance for long-term performance and reliability.',
  },
];

export const WEB_DEV_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE WEB',
    solutionTitle: 'Patient Management & Telemedicine Portals',
    challenge:
      'Healthcare organizations need connected web systems that unify patient records, hospital workflows, and secure teleconsultations.',
    engineering:
      'Our web development services streamline patient management, integrate hospital systems, and facilitate telemedicine, ensuring seamless communication and efficient healthcare service delivery.',
    bulletPoints: [
      'Streamlined patient onboarding, scheduling, and record access.',
      'Integrated hospital and clinical system workflows.',
      'Secure browser-based telemedicine and communication.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS WEB',
    solutionTitle: 'Supply Chain Visibility & Route Planning',
    challenge:
      'Supply chains suffer from fragmented tracking tools, manual dispatch coordination, and delayed transit visibility.',
    engineering:
      'Improve supply chain visibility, delivery tracking, and route planning with our logistics solutions designed for real-time monitoring and operational efficiency.',
    bulletPoints: [
      'Real-time shipment monitoring and delivery tracking dashboards.',
      'Dynamic route planning and dispatch coordination.',
      'Connected supply chain operations and reporting.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH WEB',
    solutionTitle: 'Secure Financial Platforms & Payment Gateways',
    challenge:
      'Financial institutions require high-trust web portals capable of secure transactions, fast payment processing, and intuitive user journeys.',
    engineering:
      'Our web development solutions ensure secure transactions, enhance payment gateways, and deliver seamless user experiences for financial institutions and fintech companies.',
    bulletPoints: [
      'Secure transaction processing and multi-gateway integrations.',
      'Role-based access controls and financial data protection.',
      'Seamless customer onboarding and account dashboards.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH WEB',
    solutionTitle: 'Property Listings & Virtual Tour Platforms',
    challenge:
      'Buyers, sellers, and property managers need modern web experiences for property discovery, virtual tours, and inquiries.',
    engineering:
      'Simplify property listings, enable virtual tours, and connect buyers and sellers with our real estate application solutions for an enhanced purchasing experience.',
    bulletPoints: [
      'Fast, searchable property catalogs with interactive maps.',
      'Immersive virtual tours and rich media showcases.',
      'Integrated buyer-seller inquiries and lead management.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL WEB',
    solutionTitle: 'Omnichannel Storefronts & Inventory Sync',
    challenge:
      'Retailers need high-converting web storefronts with seamless checkout and real-time inventory visibility across channels.',
    engineering:
      'Boost customer engagement and sales with our retail app solution offering seamless shopping experiences, payment integration, and real-time inventory management.',
    bulletPoints: [
      'Fast, conversion-focused storefront and product discovery.',
      'Seamless payment gateway and checkout integration.',
      'Real-time inventory tracking and order synchronization.',
    ],
  },
  {
    id: 'warehouse',
    name: 'Warehouse',
    badge: 'WAREHOUSE WEB',
    solutionTitle: 'Inventory Tracking & Fulfillment Portals',
    challenge:
      'Manual stock monitoring and disconnected order processing slow down warehouse throughput and reduce accuracy.',
    engineering:
      'Optimize inventory tracking, streamline order processing, and enhance warehouse operations with our warehouse management solutions designed for efficiency and accuracy.',
    bulletPoints: [
      'Centralized web dashboards for live inventory tracking.',
      'Streamlined order processing and fulfillment workflows.',
      'Improved operational accuracy across warehouse zones.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL WEB',
    solutionTitle: 'Booking Engines & Personalized Itineraries',
    challenge:
      'Travelers expect unified web platforms for comparing flights, hotels, and packages with real-time availability.',
    engineering:
      'Create seamless booking experiences for flights, hotels, and vacation packages with our travel app solutions, offering personalized itineraries and real-time assistance.',
    bulletPoints: [
      'Unified booking flows for flights, hotels, and packages.',
      'Personalized itinerary builders and trip management.',
      'Real-time booking confirmations and traveler support.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness & Wellness',
    badge: 'WELLNESS WEB',
    solutionTitle: 'Workouts, Progress & Nutrition Platforms',
    challenge:
      'Wellness brands need engaging web portals to deliver structured programs, progress tracking, and personalized guidance.',
    engineering:
      'Deliver personalized workouts, track progress, and provide nutrition guidance with our fitness app solutions that promote healthier lifestyles and business growth.',
    bulletPoints: [
      'Interactive workout libraries and personalized plans.',
      'Visual progress tracking and milestone dashboards.',
      'Integrated nutrition guidance and member portals.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH WEB',
    solutionTitle: 'Farm Management & Resource Tracking',
    challenge:
      'Agribusinesses need connected web tools to coordinate farm operations, supply chains, and resource utilization.',
    engineering:
      'Enhance farm management, supply chains, and resource tracking with our agriculture app solutions designed to improve efficiency and sustainability.',
    bulletPoints: [
      'Centralized farm management and field reporting.',
      'End-to-end agricultural supply chain visibility.',
      'Resource tracking for improved sustainability and yield.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA WEB',
    solutionTitle: 'Streaming & Interactive Media Platforms',
    challenge:
      'Media companies require responsive web experiences capable of delivering high-traffic streaming and interactive engagement.',
    engineering:
      'Engage users with entertainment apps for streaming, gaming, and social interaction, delivering seamless content consumption experiences.',
    bulletPoints: [
      'Smooth streaming playback across desktop and mobile browsers.',
      'Interactive community and social engagement features.',
      'Personalized content discovery and watchlists.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING WEB',
    solutionTitle: 'Multiplayer & Interactive Web Gaming',
    challenge:
      'Online gaming portals need low-latency multiplayer infrastructure, rich graphics, and responsive interactive gameplay.',
    engineering:
      'Build immersive gaming experiences with high-quality graphics, real-time multiplayer functionality, and interactive gameplay for enhanced user engagement.',
    bulletPoints: [
      'High-frame-rate WebGL and interactive browser experiences.',
      'Real-time multiplayer synchronization and leaderboards.',
      'Scalable backend services for player profiles and events.',
    ],
  },
];

export const WEB_DEV_FAQS: FAQItemData[] = [
  {
    id: 'web-services-provide',
    question: 'What types of web development services does Webkorps provide?',
    answer:
      'We provide custom web application development, enterprise portal development, full-stack development, UI/UX design, API development, third-party integrations, cloud deployment, and web application modernization.',
    isApproved: true,
  },
  {
    id: 'web-cost',
    question: 'How much does custom web development cost?',
    answer:
      'The cost depends on application complexity, features, design requirements, technology stack, integrations, and development scope. We assess your business requirements to recommend an appropriate solution and project estimate.',
    isApproved: true,
  },
  {
    id: 'web-timeline',
    question: 'How long does it take to develop a web application?',
    answer:
      "Development timelines vary depending on the application's functionality, complexity, integrations, and technical requirements. We define project milestones and delivery timelines after understanding the scope.",
    isApproved: true,
  },
  {
    id: 'web-modernize',
    question: 'Can you modernize an existing web application?',
    answer:
      'Yes. We help businesses modernize legacy web applications by updating technologies, improving architecture, optimizing performance, enhancing interfaces, and integrating modern services.',
    isApproved: true,
  },
  {
    id: 'web-responsive',
    question: 'Will my web application be responsive across devices?',
    answer:
      'Yes. We develop responsive web applications designed to work across desktops, tablets, and smartphones. We also consider browser compatibility and usability throughout development and testing.',
    isApproved: true,
  },
  {
    id: 'web-security',
    question: 'How do you ensure web application security?',
    answer:
      'We follow security-focused development practices that include secure authentication, role-based access controls, data protection, API security, vulnerability testing, and appropriate encryption measures.',
    isApproved: true,
  },
  {
    id: 'web-integrations',
    question: 'Can you integrate my web application with existing business systems?',
    answer:
      'Yes. We integrate web applications with CRM platforms, ERP systems, payment gateways, databases, third-party APIs, and other business tools to support seamless data exchange and connected workflows.',
    isApproved: true,
  },
  {
    id: 'web-maintenance',
    question: 'Do you provide ongoing web application maintenance?',
    answer:
      'Yes. We offer ongoing support, bug fixes, security updates, performance optimization, infrastructure support, and feature enhancements to help your application remain reliable and scalable.',
    isApproved: true,
  },
];
