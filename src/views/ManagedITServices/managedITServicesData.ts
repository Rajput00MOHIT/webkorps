import managedItImg from '../../assets/Webkorps/managed-it-services/01-managed-infrastructure-and-application-monitoring.png';
import discoveryImg from '../../assets/Webkorps/managed-it-services/02-managed-services-desk.png';
import cloudAppImg from '../../assets/Webkorps/managed-it-services/03-multi-cloud-and-hybrid-infrastructure-management-services.png';
import cloudDevopsImg from '../../assets/Webkorps/managed-it-services/04-compute-managed-services.png';
import enterpriseImg from '../../assets/Webkorps/managed-it-services/05-non-compute-managed-services.png';
import customSoftwareImg from '../../assets/Webkorps/managed-it-services/06-application-managed-support-services.png';
import cyberSecurityImg from '../../assets/Webkorps/managed-it-services/07-managed-security-services.png';
import integrationsImg from '../../assets/Webkorps/managed-it-services/08-database-managed-services.png';

import automateImg from '../../assets/Webkorps 2/managed-it-services/outcomes/01-improved-infrastructure-reliability.png';
import smarterDecisionsImg from '../../assets/Webkorps 2/managed-it-services/outcomes/02-faster-it-incident-resolution.png';
import seamlessExpImg from '../../assets/Webkorps 2/managed-it-services/outcomes/03-stronger-cybersecurity-protection.png';
import scaleLimitsImg from '../../assets/Webkorps 2/managed-it-services/outcomes/04-predictable-it-management-costs.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const MANAGED_IT_OUTCOMES: OutcomeItem[] = [
  {
    id: 'improved-reliability',
    number: '01',
    title: '01. Improved Infrastructure Reliability',
    description:
      'Monitor servers, networks, and critical systems to identify potential issues early and reduce the risk of unexpected disruptions.',
    image: automateImg,
    imageAlt: 'Improved IT infrastructure reliability 3D illustration',
  },
  {
    id: 'faster-incident-resolution',
    number: '02',
    title: '02. Faster IT Incident Resolution',
    description:
      'Get responsive technical assistance and structured incident management to address infrastructure issues and minimize their impact on business operations.',
    image: smarterDecisionsImg,
    imageAlt: 'Faster IT incident resolution 3D illustration',
  },
  {
    id: 'stronger-cybersecurity',
    number: '03',
    title: '03. Stronger Cybersecurity Protection',
    description:
      'Strengthen your IT environment with endpoint security, access management, vulnerability monitoring, and proactive threat protection.',
    image: seamlessExpImg,
    imageAlt: 'Stronger cybersecurity protection 3D illustration',
  },
  {
    id: 'predictable-it-costs',
    number: '04',
    title: '04. Predictable IT Management Costs',
    description:
      'Simplify IT budgeting with clearly defined service plans and support arrangements that align with your infrastructure and operational requirements.',
    image: scaleLimitsImg,
    imageAlt: 'Predictable IT management costs 3D illustration',
  },
];

export const MANAGED_IT_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'managed-infra-app-monitoring',
    number: '01',
    title: 'Managed Infrastructure and Application Monitoring',
    description:
      'We provide 24/7 tool-based infrastructure and application monitoring with real-time alerts to ensure optimal performance, fast issue resolution, and minimal downtime for your critical IT systems.',
    image: managedItImg,
    imageAlt: 'Managed infrastructure and application monitoring 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'managed-services-desk',
    number: '02',
    title: 'Managed Services Desk',
    description:
      'Our Managed Services Desk provides proactive monitoring, rapid alert response, ticket prioritization, SOP-driven support, and first-call resolution, managing incidents end-to-end with timely updates and seamless coordination through to closure.',
    image: discoveryImg,
    imageAlt: 'Managed services desk 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'multi-cloud-hybrid-infra',
    number: '03',
    title: 'Multi-Cloud and Hybrid Infrastructure Management Services',
    description:
      'We manage multi-cloud and hybrid infrastructures across Azure, AWS, and private data centers, delivering seamless IaaS and PaaS support for VMware, Hyper-V, Xen, and other cloud platforms.',
    image: cloudAppImg,
    imageAlt: 'Multi-cloud and hybrid infrastructure management 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'compute-managed-services',
    number: '04',
    title: 'Compute Managed Services',
    description:
      'Our Compute Managed Services cover cloud VMs and servers up to the OS layer, including OS patching, updates, and upgrades to ensure secure, stable, and high-performing compute environments.',
    image: cloudDevopsImg,
    imageAlt: 'Compute managed services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'non-compute-managed-services',
    number: '05',
    title: 'Non-Compute Managed Services',
    description:
      'We manage non-compute IT components, including network devices, backups, site replication, disaster recovery, and storage, ensuring data integrity, availability, and secure infrastructure operations across your ecosystem.',
    image: enterpriseImg,
    imageAlt: 'Non-compute managed services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'application-managed-support',
    number: '06',
    title: 'Application Managed Support Services',
    description:
      'We provide end-to-end support for custom and standard applications, covering implementation, management, and seamless migration, ensuring optimal performance and business continuity at every stage.',
    image: customSoftwareImg,
    imageAlt: 'Application managed support services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'managed-security-services',
    number: '07',
    title: 'Managed Security Services',
    description:
      'Our Managed Security Services cover network, cloud, and application security, offering VA/PT, EDR/XDR, DLP, M365 Security, Azure Defender, and 24/7 protection for your entire digital landscape.',
    image: cyberSecurityImg,
    imageAlt: 'Managed security services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'database-managed-services',
    number: '08',
    title: 'Database Managed Services',
    description:
      'We offer comprehensive Database Managed Services for SQL and NoSQL systems, ensuring high availability, performance tuning, backups, and secure access across cloud and on-premises environments.',
    image: integrationsImg,
    imageAlt: 'Database managed services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const MANAGED_IT_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'infra-network-ops',
    number: '01',
    title: '24/7 Infrastructure & Network Operations',
    description:
      'Monitor network devices, servers, and critical infrastructure to identify performance issues and support timely incident response.',
  },
  {
    id: 'cybersecurity-threat-mgmt',
    number: '02',
    title: 'Cybersecurity & Threat Management',
    description:
      'Strengthen your security environment through endpoint protection, vulnerability assessments, security monitoring, access controls, and incident management.',
  },
  {
    id: 'cloud-hybrid-it-admin',
    number: '03',
    title: 'Cloud & Hybrid IT Administration',
    description:
      'Manage cloud and on-premises infrastructure through resource monitoring, configuration management, identity administration, and performance optimization.',
  },
  {
    id: 'backup-disaster-recovery',
    number: '04',
    title: 'Backup & Disaster Recovery',
    description:
      'Implement backup strategies, recovery procedures, and business continuity planning to help protect critical business information.',
  },
  {
    id: 'helpdesk-end-user-support',
    number: '05',
    title: 'Helpdesk & End-User Support',
    description:
      'Support employees with technical troubleshooting, software provisioning, device configuration, account management, and IT service requests.',
  },
  {
    id: 'compliance-it-governance',
    number: '06',
    title: 'Compliance & IT Governance Support',
    description:
      'Improve IT governance through security assessments, access reviews, documentation, vulnerability management, and audit preparation aligned with applicable compliance requirements.',
  },
];

export const MANAGED_IT_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'comprehensive-it-assessment',
    stepNumber: 1,
    title: '01. Comprehensive IT Assessment',
    description:
      'We conduct an in-depth evaluation of your IT infrastructure, security protocols, and system performance to identify vulnerabilities, optimize resources, and align IT solutions with business objectives.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'strategic-it-roadmap',
    stepNumber: 2,
    title: '02. Strategic IT Roadmap Development',
    description:
      'Based on the assessment, we craft a customized IT strategy integrating cybersecurity, cloud solutions, data backups, and compliance measures to build a scalable, future-ready infrastructure.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'seamless-implementation-integration',
    stepNumber: 3,
    title: '03. Seamless Implementation & System Integration',
    description:
      'Our experts deploy secure networks, configure cloud environments, and integrate enterprise applications, ensuring smooth transitions with minimal disruptions to your operations.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'proactive-monitoring-optimization',
    stepNumber: 4,
    title: '04. Proactive Monitoring & Performance Optimization',
    description:
      'We leverage real-time monitoring, AI-driven analytics, and automated maintenance to detect and resolve issues proactively, ensuring optimal system performance and security.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'robust-security-compliance',
    stepNumber: 5,
    title: '05. Robust Security & Compliance Management',
    description:
      'Our team enforces advanced cybersecurity measures, regulatory compliance standards, and threat detection mechanisms to safeguard sensitive data and prevent cyber threats.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'support-continuous-improvement',
    stepNumber: 6,
    title: '06. 24/7 IT Support & Continuous Improvement',
    description:
      'We provide round-the-clock IT support, timely upgrades, and ongoing system optimizations, ensuring your business remains agile, resilient, and technologically advanced.',
  },
];

export const MANAGED_IT_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS IT',
    solutionTitle: 'Supply Chain IT & Cloud Fleet Management',
    challenge:
      'Logistics operations suffer costly downtime when tracking systems, fleet platforms, or network infrastructure fail during peak transit.',
    engineering:
      'Streamline supply chain operations with advanced IT management, real-time tracking, cloud-based fleet management, and cybersecurity managed IT solutions, ensuring operational efficiency and reduced downtime.',
    bulletPoints: [
      'Real-time tracking and cloud-based fleet management support.',
      'Proactive cybersecurity managed IT solutions.',
      'Improved operational efficiency and reduced downtime.',
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE IT',
    solutionTitle: 'HIPAA-Compliant Security & 24/7 Support',
    challenge:
      'Healthcare organizations must safeguard sensitive patient data and EHR integrations while maintaining uninterrupted clinical uptime.',
    engineering:
      'Ensure HIPAA-compliant security, seamless EHR integrations, and reliable IT infrastructure with proactive monitoring, cloud storage solutions, and 24/7 support to enhance patient care and data security.',
    bulletPoints: [
      'HIPAA-compliant security and seamless EHR integrations.',
      'Proactive infrastructure monitoring and cloud storage.',
      '24/7 support to enhance patient care and data security.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH IT',
    solutionTitle: 'Cybersecurity & Real-Time IT Monitoring',
    challenge:
      'Financial platforms require continuous uptime, strict regulatory compliance, and immediate threat detection to protect transactions.',
    engineering:
      'Enhance security and regulatory compliance with advanced cybersecurity, secure cloud environments, and real-time IT monitoring, ensuring uninterrupted financial transactions and fraud prevention.',
    bulletPoints: [
      'Advanced cybersecurity and regulatory compliance.',
      'Secure cloud environments and real-time IT monitoring.',
      'Uninterrupted financial transactions and fraud prevention.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH IT',
    solutionTitle: 'Cloud Property Infrastructure & CRM Integration',
    challenge:
      'Real estate firms rely on responsive CRM platforms, secure document workflows, and high-availability property management systems.',
    engineering:
      'Empower real estate firms with Managed IT solutions that support cloud-based property management, data security, CRM integration, and high-performance infrastructure for seamless transactions and client management.',
    bulletPoints: [
      'Cloud-based property management and CRM integration.',
      'Data security and high-performance infrastructure.',
      'Seamless transactions and client management.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL IT',
    solutionTitle: 'Omnichannel Hosting & 24/7 Store Support',
    challenge:
      'Retailers lose revenue during checkout outages, payment processing interruptions, or slow e-commerce and in-store POS systems.',
    engineering:
      'Enhance omnichannel retail experiences with managed IT services, secure payment processing, cloud hosting, and 24/7 IT support for uninterrupted e-commerce and in-store operations.',
    bulletPoints: [
      'Secure payment processing and reliable cloud hosting.',
      '24/7 IT support for e-commerce and in-store operations.',
      'Uninterrupted omnichannel retail experiences.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness & Wellness',
    badge: 'WELLNESS IT',
    solutionTitle: 'Cloud App Management & Network Reliability',
    challenge:
      'Fitness centers and wellness platforms need dependable network connectivity and managed cloud applications for continuous member experiences.',
    engineering:
      'Support fitness centers and wellness platforms with secure Managed IT solutions, cloud-based app management, real-time data tracking, and reliable network support for uninterrupted digital fitness experiences.',
    bulletPoints: [
      'Cloud-based app management and real-time data tracking.',
      'Reliable network support across fitness locations.',
      'Secure, uninterrupted digital fitness experiences.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL IT',
    solutionTitle: 'Managed Booking Systems & Cybersecurity',
    challenge:
      'Travel companies require resilient booking systems, secure payment gateways, and fraud protection across global operations.',
    engineering:
      'Ensure seamless customer experiences with IT-managed booking systems, secure payment gateways, cloud-based data management, and cybersecurity solutions to prevent fraud and enhance service reliability.',
    bulletPoints: [
      'IT-managed booking systems and secure payment gateways.',
      'Cloud-based data management and fraud prevention.',
      'High service reliability for travelers.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH IT',
    solutionTitle: 'Cloud Farm Management & IoT Support',
    challenge:
      'Agribusinesses depend on connected IoT sensors, analytics platforms, and secure cloud systems to run modern farm operations.',
    engineering:
      'Optimize agribusiness operations with cloud-based farm management software, IoT integration, data analytics, and cybersecurity solutions, enabling smarter decision-making and improved productivity.',
    bulletPoints: [
      'Cloud-based farm management and IoT integration.',
      'Data analytics and cybersecurity protection.',
      'Smarter decision-making and improved productivity.',
    ],
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    badge: 'WAREHOUSE IT',
    solutionTitle: 'IT-Managed Automation & Real-Time Monitoring',
    challenge:
      'Warehouses face fulfillment delays and stock errors when inventory tracking systems or network automation experience interruptions.',
    engineering:
      'Enhance operational efficiency with IT-managed automation, cloud-based inventory tracking, and real-time monitoring systems to improve logistics, reduce errors, and optimize storage solutions.',
    bulletPoints: [
      'IT-managed automation and cloud-based inventory tracking.',
      'Real-time monitoring systems to reduce operational errors.',
      'Improved logistics and optimized storage operations.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA IT',
    solutionTitle: 'Scalable Streaming & Digital Asset Protection',
    challenge:
      'Entertainment platforms need high-performance streaming infrastructure and real-time cybersecurity to protect digital assets.',
    engineering:
      'Ensure high-performance streaming, secure content distribution, and digital asset protection with scalable IT infrastructure, cloud computing, and real-time cybersecurity solutions.',
    bulletPoints: [
      'High-performance streaming and secure content distribution.',
      'Scalable IT infrastructure and cloud computing.',
      'Digital asset protection and real-time cybersecurity.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING IT',
    solutionTitle: 'High-Performance Server Management & Security',
    challenge:
      'Online gaming platforms require lag-free server management, continuous monitoring, and strong DDoS/cybersecurity defense.',
    engineering:
      'Support seamless online gaming experiences with high-performance server management, real-time monitoring, cybersecurity, and cloud-based infrastructure for lag-free and secure gameplay.',
    bulletPoints: [
      'High-performance server management and real-time monitoring.',
      'Cloud-based infrastructure for lag-free gameplay.',
      'Proactive cybersecurity protection for player communities.',
    ],
  },
];

export const MANAGED_IT_FAQS: FAQItemData[] = [
  {
    id: 'mit-247-monitoring',
    question: '01. Do you provide 24/7 managed IT monitoring and support?',
    answer:
      'Managed IT coverage can be structured around your infrastructure, operational requirements, and agreed service plan. Depending on the engagement, services may include continuous infrastructure monitoring, incident alerts, escalation management, and technical support coverage.',
    isApproved: true,
  },
  {
    id: 'mit-response-times',
    question: '02. What are your response times for IT incidents?',
    answer:
      'Response times depend on incident severity, support coverage, and the service-level agreement defined for your engagement. Critical infrastructure issues can be assigned priority escalation, while standard service requests follow the agreed support schedule.',
    isApproved: true,
  },
  {
    id: 'mit-co-managed',
    question: '03. Can you work alongside our existing IT department?',
    answer:
      'Yes. We offer managed and co-managed IT support models. Our team can work alongside your internal IT department to handle infrastructure monitoring, cloud administration, cybersecurity, helpdesk requests, and specialized technical responsibilities.',
    isApproved: true,
  },
  {
    id: 'mit-backups',
    question: '04. How frequently are business data backups performed?',
    answer:
      'Backup frequency depends on your applications, data importance, recovery objectives, and infrastructure. We help define appropriate backup schedules, retention policies, encryption, and restoration testing to support your business continuity requirements.',
    isApproved: true,
  },
  {
    id: 'mit-compliance-audits',
    question: '05. Do you help businesses prepare for compliance audits?',
    answer:
      "Yes. We can support security assessments, vulnerability reviews, access control evaluations, IT documentation, and remediation planning to help organizations prepare for applicable frameworks such as SOC 2, ISO 27001, HIPAA, and GDPR. Actual compliance depends on the organization's overall controls, processes, and audit requirements.",
    isApproved: true,
  },
  {
    id: 'mit-hybrid-infra',
    question: '06. Can you manage both cloud and on-premises infrastructure?',
    answer:
      'Yes. We can support hybrid IT environments that combine on-premises infrastructure with cloud platforms such as AWS, Microsoft Azure, and Google Cloud. Service scope is defined according to your existing systems and operational needs.',
    isApproved: true,
  },
  {
    id: 'mit-whats-included',
    question: '07. What is included in managed IT services?',
    answer:
      'Managed IT services can include infrastructure monitoring, network administration, endpoint security, cloud operations, helpdesk support, patch management, backup management, disaster recovery planning, and IT consulting. The exact scope depends on your selected service plan.',
    isApproved: true,
  },
  {
    id: 'mit-reduce-costs',
    question: '08. How do managed IT services help reduce operational costs?',
    answer:
      'Managed IT services help organizations manage technology expenses through proactive maintenance, infrastructure optimization, predictable service arrangements, and reduced reliance on emergency break-fix support. They also allow internal teams to focus on strategic business priorities.',
    isApproved: true,
  },
  {
    id: 'mit-remote-security',
    question: '09. Can you manage IT security for remote and hybrid teams?',
    answer:
      'Yes. We can support distributed work environments through endpoint protection, secure remote access, identity management, multi-factor authentication, device monitoring, and security policies aligned with your business requirements.',
    isApproved: true,
  },
];
