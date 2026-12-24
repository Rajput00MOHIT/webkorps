import discoveryImg from '../../assets/Webkorps/cloud-application-development/01-cloud-strategy-consulting.png';
import cloudAppImg from '../../assets/Webkorps/cloud-application-development/02-cloud-app-development.png';
import cloudMigrationImg from '../../assets/Webkorps/cloud-application-development/03-cloud-migration.png';
import integrationsImg from '../../assets/Webkorps/cloud-application-development/04-cloud-integration.png';
import cloudDevopsImg from '../../assets/Webkorps/cloud-application-development/05-cloud-native-development.png';
import enterpriseImg from '../../assets/Webkorps/cloud-application-development/06-cloud-based-saas-development.png';
import cyberSecurityImg from '../../assets/Webkorps/cloud-application-development/07-cloud-security-risk-management.png';
import itServiceImg from '../../assets/Webkorps/cloud-application-development/08-managed-cloud-services.png';
import cloudArchImg from '../../assets/Webkorps/cloud-application-development/09-cloud-computing-architecture.png';
import cloudContainerImg from '../../assets/Webkorps/cloud-application-development/10-cloud-app-containerization.png';
import customSoftwareImg from '../../assets/Webkorps/cloud-application-development/11-cloud-infrastructure-management.png';
import cloudDeploymentImg from '../../assets/Webkorps/cloud-application-development/12-cloud-deployment.png';
import cloudSupportImg from '../../assets/Webkorps/cloud-application-development/13-cloud-support-maintenance.png';

import scaleLimitsImg from '../../assets/Webkorps 3/cloud-application-development/outcomes/01-scalable-cloud-infrastructure.png';
import automateImg from '../../assets/Webkorps 3/cloud-application-development/outcomes/02-faster-software-delivery.png';
import smarterDecisionsImg from '../../assets/Webkorps 3/cloud-application-development/outcomes/03-optimized-cloud-spending.png';
import seamlessExpImg from '../../assets/Webkorps 3/cloud-application-development/outcomes/04-secure-cloud-environments.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const CLOUD_APP_OUTCOMES: OutcomeItem[] = [
  {
    id: 'scalable-cloud-infra',
    number: '01',
    title: '01. Scalable Cloud Infrastructure',
    description:
      'Build flexible infrastructure that adjusts to changing workloads, supports business growth, and helps maintain consistent application performance.',
    image: scaleLimitsImg,
    imageAlt: 'Scalable cloud infrastructure 3D illustration',
  },
  {
    id: 'faster-software-delivery',
    number: '02',
    title: '02. Faster Software Delivery',
    description:
      'Streamline development and deployment with automated CI/CD pipelines, infrastructure as code, and reliable release management practices.',
    image: automateImg,
    imageAlt: 'Faster cloud software delivery 3D illustration',
  },
  {
    id: 'optimized-cloud-spending',
    number: '03',
    title: '03. Optimized Cloud Spending',
    description:
      'Improve infrastructure efficiency through resource monitoring, workload optimization, rightsizing, and cloud cost management strategies.',
    image: smarterDecisionsImg,
    imageAlt: 'Optimized cloud spending 3D illustration',
  },
  {
    id: 'secure-cloud-environments',
    number: '04',
    title: '04. Secure Cloud Environments',
    description:
      'Strengthen your cloud infrastructure with access controls, encryption, network security, vulnerability management, and governance practices.',
    image: seamlessExpImg,
    imageAlt: 'Secure cloud environments 3D illustration',
  },
];

export const CLOUD_APP_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'cloud-strategy-consulting',
    number: '01',
    title: 'Cloud Strategy & Consulting',
    description:
      'We assist organizations in defining a clear cloud roadmap through expert consulting services. Our team evaluates your business objectives, optimizes cloud infrastructure, and implements effective strategies for a smooth transition to cloud technologies.',
    image: discoveryImg,
    imageAlt: 'Cloud strategy and consulting 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-app-dev',
    number: '02',
    title: 'Cloud App Development',
    description:
      'Utilize the benefits of scalable and secure cloud application development to create cloud-native applications that significantly enhance business efficiency and adaptability.',
    image: cloudAppImg,
    imageAlt: 'Cloud app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-migration',
    number: '03',
    title: 'Cloud Migration',
    description:
      'Facilitate a seamless transition with our comprehensive cloud migration solutions. We manage data migration, optimize infrastructure, and enhance security to minimize downtime and maximize operational performance.',
    image: cloudMigrationImg,
    imageAlt: 'Cloud migration solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-integration',
    number: '04',
    title: 'Cloud Integration',
    description:
      'Enhance business operations with our cloud integration services. We provide secure and efficient connectivity between cloud-based and on-premises systems, thereby improving workflow automation.',
    image: integrationsImg,
    imageAlt: 'Cloud integration services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-native-dev',
    number: '05',
    title: 'Cloud Native Development',
    description:
      'Maximize your cloud investment through cloud-native development. We engineer resilient, high-performance cloud applications that effortlessly scale in accordance with your business needs.',
    image: cloudDevopsImg,
    imageAlt: 'Cloud native development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-saas-dev',
    number: '06',
    title: 'Cloud-based SaaS Development',
    description:
      'Drive innovation through our cloud-based Software as a Service (SaaS) development solutions. We develop robust, multi-tenant SaaS applications that facilitate collaboration, accessibility, and superior performance.',
    image: enterpriseImg,
    imageAlt: 'Cloud-based SaaS development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-security-risk',
    number: '07',
    title: 'Cloud Security & Risk Management',
    description:
      'Safeguard your organization with our advanced cloud security and risk management services. We implement comprehensive security frameworks, encryption protocols, and compliance measures to protect your cloud environment.',
    image: cyberSecurityImg,
    imageAlt: 'Cloud security and risk management 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'managed-cloud-services',
    number: '08',
    title: 'Managed Cloud Services',
    description:
      'Enhance cloud performance with our managed cloud services. We offer 24/7 monitoring, automated updates, and proactive issue resolution to ensure continuous operational integrity.',
    image: itServiceImg,
    imageAlt: 'Managed cloud services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-computing-arch',
    number: '09',
    title: 'Cloud Computing Architecture',
    description:
      'Establish a future-proof cloud computing architecture that supports scalable, secure, and high-performance solutions, thereby ensuring long-term organizational success.',
    image: cloudArchImg,
    imageAlt: 'Cloud computing architecture 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-containerization',
    number: '10',
    title: 'Cloud App Containerization',
    description:
      'Improve scalability and efficiency through cloud app containerization. Our service offerings enable seamless application deployment and management across diverse cloud environments.',
    image: cloudContainerImg,
    imageAlt: 'Cloud app containerization 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-infra-mgmt',
    number: '11',
    title: 'Cloud Infrastructure Management',
    description:
      'Ensure operational efficiency and scalability through expert cloud infrastructure management. Our team oversees cloud resources, optimizes performance, and mitigates operational costs.',
    image: customSoftwareImg,
    imageAlt: 'Cloud infrastructure management 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-deployment',
    number: '12',
    title: 'Cloud Deployment',
    description:
      'Expedite your time-to-market with our streamlined cloud deployment solutions. We provide secure, automated, and scalable deployment strategies customized to your specific business requirements.',
    image: cloudDeploymentImg,
    imageAlt: 'Cloud deployment solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cloud-support-maintenance',
    number: '13',
    title: 'Cloud Support & Maintenance',
    description:
      'Maintain optimal cloud operations with our dedicated support and maintenance services. We offer continuous monitoring, timely updates, and troubleshooting to maximize performance.',
    image: cloudSupportImg,
    imageAlt: 'Cloud support and maintenance 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const CLOUD_APP_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'cloud-native-arch',
    number: '01',
    title: 'Cloud-Native Application Architecture',
    description:
      'Develop modular, scalable applications using microservices, containers, APIs, and cloud-native services.',
  },
  {
    id: 'serverless-solutions',
    number: '02',
    title: 'Serverless Application Solutions',
    description:
      'Build event-driven applications and backend services without managing traditional server infrastructure.',
  },
  {
    id: 'hybrid-multi-cloud',
    number: '03',
    title: 'Hybrid & Multi-Cloud Solutions',
    description:
      'Connect on-premises infrastructure with public and private cloud environments to support flexibility, integration, and workload requirements.',
  },
  {
    id: 'cloud-migration-modernization',
    number: '04',
    title: 'Cloud Migration & Application Modernization',
    description:
      'Modernize legacy applications, migrate workloads, and improve infrastructure architecture to support evolving business needs.',
  },
  {
    id: 'automated-cicd-devops',
    number: '05',
    title: 'Automated CI/CD & DevOps Solutions',
    description:
      'Automate software builds, testing, deployment, and infrastructure provisioning to establish consistent delivery workflows.',
  },
  {
    id: 'cloud-backup-dr',
    number: '06',
    title: 'Cloud Backup & Disaster Recovery',
    description:
      'Develop backup strategies, recovery workflows, and resilient infrastructure architectures to improve business continuity and data availability.',
  },
];

export const CLOUD_APP_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'cloud-discovery',
    stepNumber: 1,
    title: '01. Cloud Discovery & Assessment',
    description:
      'Evaluate your existing infrastructure, applications, workloads, security requirements, and business objectives.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'architecture-migration-planning',
    stepNumber: 2,
    title: '02. Architecture & Migration Planning',
    description:
      'Define the cloud architecture, provider strategy, deployment model, migration roadmap, and infrastructure requirements.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'infra-setup-dev',
    stepNumber: 3,
    title: '03. Infrastructure Setup & Development',
    description:
      'Configure cloud environments, develop applications, establish integrations, and implement infrastructure automation.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'testing-security-validation',
    stepNumber: 4,
    title: '04. Testing & Security Validation',
    description:
      'Validate application functionality, infrastructure performance, security configurations, scalability, and deployment readiness.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'deployment-migration',
    stepNumber: 5,
    title: '05. Deployment & Migration',
    description:
      'Deploy applications and migrate workloads using a controlled release strategy designed to minimize operational disruption.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'monitoring-optimization',
    stepNumber: 6,
    title: '06. Monitoring & Optimization',
    description:
      'Monitor infrastructure performance, review resource utilization, address issues, and continuously improve cloud operations.',
  },
];

export const CLOUD_APP_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE CLOUD',
    solutionTitle: 'Patient Management & Telemedicine Cloud',
    challenge:
      'Healthcare organizations need cloud environments that unify patient systems while maintaining strict data security and regulatory compliance.',
    engineering:
      'Enable seamless patient management, telemedicine integration, and hospital system interoperability with our cloud-based healthcare solutions that ensure data security and regulatory compliance.',
    bulletPoints: [
      'Seamless patient management and telemedicine integration.',
      'Interoperable hospital and clinical system connectivity.',
      'Built for healthcare data security and compliance.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS CLOUD',
    solutionTitle: 'Supply Chain Visibility & Real-Time Tracking',
    challenge:
      'Global supply chains require scalable cloud infrastructure to process live shipment telemetry, route planning, and fleet updates.',
    engineering:
      'Enhance supply chain visibility, optimize route planning, and enable real-time tracking with our cloud-powered logistics management solutions for efficient operations.',
    bulletPoints: [
      'Real-time supply chain visibility and shipment tracking.',
      'Cloud-powered route planning and dispatch optimization.',
      'High-availability infrastructure for fleet operations.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH CLOUD',
    solutionTitle: 'Real-Time Transactions & Fraud Detection',
    challenge:
      'Financial platforms require resilient, low-latency cloud architectures capable of protecting transactions and detecting fraud in real time.',
    engineering:
      'Leverage secure and scalable cloud solutions for real-time financial transactions, fraud detection, and seamless digital banking experiences.',
    bulletPoints: [
      'Secure, high-throughput financial transaction processing.',
      'Real-time cloud-based fraud detection pipelines.',
      'Seamless and reliable digital banking experiences.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH CLOUD',
    solutionTitle: 'Property Listings & Virtual Tour Platforms',
    challenge:
      'Real estate platforms need fast cloud media delivery and responsive search infrastructure for listings and virtual tours.',
    engineering:
      'Streamline property listings, enable virtual tours, and enhance customer engagement with our cloud-powered real estate platforms.',
    bulletPoints: [
      'Fast, searchable cloud-hosted property listings.',
      'Smooth virtual tours and rich media streaming.',
      'Enhanced buyer and customer engagement.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL CLOUD',
    solutionTitle: 'Inventory Management & Cloud E-Commerce',
    challenge:
      'Retailers face unpredictable traffic spikes and need cloud platforms that scale effortlessly across storefronts and inventory systems.',
    engineering:
      'Boost customer engagement, optimize inventory management, and enhance e-commerce experiences with our cloud-driven retail solutions.',
    bulletPoints: [
      'Elastic auto-scaling during peak retail traffic.',
      'Optimized real-time inventory management.',
      'Seamless, high-converting e-commerce experiences.',
    ],
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    badge: 'WAREHOUSE CLOUD',
    solutionTitle: 'Inventory Tracking & Automated Order Processing',
    challenge:
      'Warehouses need reliable cloud connectivity to track inventory accurately and automate high-volume order fulfillment.',
    engineering:
      'Improve inventory tracking, automate order processing, and enhance operational efficiency with our cloud-based warehouse management solutions.',
    bulletPoints: [
      'Real-time cloud inventory tracking across locations.',
      'Automated order processing and fulfillment workflows.',
      'Higher operational efficiency and accuracy.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL CLOUD',
    solutionTitle: 'Booking Engines & Personalized Itineraries',
    challenge:
      'Travel platforms require globally distributed cloud infrastructure for instant bookings, itinerary updates, and real-time support.',
    engineering:
      'Deliver seamless booking experiences, personalized itineraries, and real-time customer support through our cloud-powered travel solutions.',
    bulletPoints: [
      'Low-latency global booking and reservation flows.',
      'Personalized dynamic travel itineraries.',
      'Real-time customer support and notifications.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness & Wellness',
    badge: 'WELLNESS CLOUD',
    solutionTitle: 'Workout Tracking & Wearable Cloud Sync',
    challenge:
      'Fitness apps need scalable cloud backends to sync wearable telemetry, personalize plans, and deliver AI-powered insights.',
    engineering:
      'Offer AI-powered workout tracking, personalized wellness plans, and seamless integration with wearable devices through our cloud-based fitness applications.',
    bulletPoints: [
      'AI-powered workout and activity tracking.',
      'Personalized wellness plans tailored to user goals.',
      'Seamless cloud integration with wearable devices.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH CLOUD',
    solutionTitle: 'Precision Farming & Predictive Analytics',
    challenge:
      'Agribusinesses need cloud platforms to aggregate sensor data, monitor crops in real time, and run predictive analytics.',
    engineering:
      'Enable precision farming, real-time crop monitoring, and predictive analytics with our cloud-powered agricultural solutions.',
    bulletPoints: [
      'Real-time crop and field condition monitoring.',
      'Predictive analytics for yield and resource planning.',
      'Scalable cloud storage for precision farming data.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA CLOUD',
    solutionTitle: 'Streaming & AI-Driven Recommendations',
    challenge:
      'Streaming platforms need global cloud CDN delivery and intelligent recommendation pipelines for seamless viewer engagement.',
    engineering:
      'Provide seamless streaming, interactive content distribution, and AI-driven recommendations with our cloud-based entertainment platforms.',
    bulletPoints: [
      'High-availability streaming and content distribution.',
      'AI-driven personalized content recommendations.',
      'Interactive audience engagement at scale.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING CLOUD',
    solutionTitle: 'Multiplayer Cloud Gaming Infrastructure',
    challenge:
      'Multiplayer games demand ultra-low-latency cloud servers and elastic infrastructure that scales with live player concurrency.',
    engineering:
      'Deliver high-performance cloud gaming experiences with real-time multiplayer capabilities, AI-driven interactions, and scalable infrastructure.',
    bulletPoints: [
      'Low-latency real-time multiplayer game servers.',
      'AI-driven player interactions and live events.',
      'Elastic cloud infrastructure for peak concurrency.',
    ],
  },
];

export const CLOUD_APP_FAQS: FAQItemData[] = [
  {
    id: 'cloud-platforms',
    question: 'Which cloud platforms does Webkorps work with?',
    answer:
      'We work with leading cloud platforms, including Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform (GCP). We help businesses select and implement cloud environments based on their application requirements, infrastructure needs, security considerations, and scalability goals.',
    isApproved: true,
  },
  {
    id: 'cloud-migrate-existing',
    question: 'Can you migrate our existing applications to the cloud?',
    answer:
      'Yes. We help businesses migrate applications, databases, and workloads from on-premises infrastructure or legacy hosting environments to cloud platforms. Our approach includes infrastructure assessment, migration planning, application compatibility checks, testing, and deployment.',
    isApproved: true,
  },
  {
    id: 'cloud-minimize-downtime',
    question: 'How do you minimize downtime during cloud migration?',
    answer:
      'We use structured migration strategies based on application dependencies, data requirements, and business continuity priorities. Depending on the project, this may include phased migration, data synchronization, parallel environments, and controlled deployment strategies to reduce disruption.',
    isApproved: true,
  },
  {
    id: 'cloud-security',
    question: 'How do you ensure cloud application security?',
    answer:
      "We implement security practices such as identity and access management, encryption, network controls, secrets management, vulnerability assessment, and infrastructure monitoring. Security configurations are aligned with the project's requirements and applicable compliance obligations.",
    isApproved: true,
  },
  {
    id: 'cloud-reduce-costs',
    question: 'Can cloud application development help reduce infrastructure costs?',
    answer:
      'Yes. Cloud environments can help businesses optimize infrastructure spending through resource rightsizing, workload scaling, automation, and usage monitoring. We also apply FinOps practices to identify unnecessary expenditure and improve resource utilization.',
    isApproved: true,
  },
  {
    id: 'cloud-monitoring-support',
    question: 'Do you provide ongoing cloud monitoring and support?',
    answer:
      'Yes. We can help implement infrastructure monitoring, application observability, performance tracking, alerting, and ongoing optimization. Support arrangements and service-level expectations can be defined according to your operational requirements.',
    isApproved: true,
  },
  {
    id: 'cloud-migration-vs-modernization',
    question: 'What is the difference between cloud migration and cloud modernization?',
    answer:
      'Cloud migration involves moving existing applications or workloads to a cloud environment. Cloud modernization goes further by improving application architecture, infrastructure, deployment processes, and technology components to make better use of cloud capabilities.',
    isApproved: true,
  },
  {
    id: 'cloud-timeline',
    question: 'How long does a cloud application development project take?',
    answer:
      'Project timelines depend on application complexity, infrastructure requirements, integrations, security needs, and migration scope. A focused cloud application or proof of concept may take less time than a large enterprise migration or multi-cloud modernization initiative. We define timelines after evaluating the project requirements.',
    isApproved: true,
  },
];
