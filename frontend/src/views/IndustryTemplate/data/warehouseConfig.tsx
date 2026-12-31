import React from 'react';
import type { IndustryPageConfig } from '../IndustryDetailView';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

import warehouseHeroImg from '../../../assets/industries/logistics/Warehouse Management.png';
import stage1Img from '../../../assets/industries/warehouse/ecosystem/stage-1.png';
import stage2Img from '../../../assets/industries/warehouse/ecosystem/stage-2.png';
import stage3Img from '../../../assets/industries/warehouse/ecosystem/stage-3.png';
import stage4Img from '../../../assets/industries/warehouse/ecosystem/stage-4.png';
import stage5Img from '../../../assets/industries/warehouse/ecosystem/stage-5.png';
import stage6Img from '../../../assets/industries/warehouse/ecosystem/stage-6.png';

const WAREHOUSE_STEP_DESCRIPTIONS = [
  {
    title: 'Discovery and Strategy',
    description:
      'We analyze warehouse requirements, assess operational challenges, and develop a customized warehouse management strategy to enhance efficiency, automation, and scalability.',
  },
  {
    title: 'Design and Prototyping',
    description:
      'Our team designs intuitive, AI-powered interfaces with user-friendly workflows to streamline warehouse operations, improve accuracy, and ensure seamless usability.',
  },
  {
    title: 'Development and Integration',
    description:
      'We create scalable, AI-driven warehouse management solutions with automation, cloud connectivity, and seamless third-party software integrations for optimized efficiency.',
  },
  {
    title: 'Testing and Quality Assurance',
    description:
      'Comprehensive testing guarantees error-free performance, security compliance, and system reliability for high-performing warehouse management software solutions.',
  },
  {
    title: 'Deployment and Launch',
    description:
      'We enable smooth software deployment, ERP integration, and real-time tracking to ensure uninterrupted warehouse management operations and optimized logistics.',
  },
  {
    title: 'Ongoing Support and Maintenance',
    description:
      'Our 24/7 support, software updates, and AI-driven enhancements ensure a secure, high-performing, and future-ready warehouse management system.',
  },
];

const WAREHOUSE_DELIVERY_STEPS: DeliveryProcessStep[] = PROVEN_DELIVERY_STEPS.map(
  (baseStep, index) => ({
    ...baseStep,
    title: WAREHOUSE_STEP_DESCRIPTIONS[index]?.title ?? baseStep.title,
    description: WAREHOUSE_STEP_DESCRIPTIONS[index]?.description ?? baseStep.description,
  })
);

export const warehouseConfig: IndustryPageConfig = {
  seoTitle: 'Warehouse Management Software Development | Webkorps',
  seoDescription:
    'Build a custom WMS with barcode tracking, directed putaway, picking, robotics integration and carrier dispatch for single or multi-site operations.',
  canonicalUrl: 'https://www.webkorps.com/industries/warehouse',

  badge: 'Warehouse Management Software',
  heroFirstWordPrefix: 'Keep',
  heroFirstWordLetter: 'I',
  heroSvgPath: (
    <path
      d="M14 18L23.5 13L33 18V29L23.5 34L14 29V18ZM23.5 13V34M14 18L33 29M33 18L14 29"
      stroke="#1887C9"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  heroFirstWordSuffix: 'nventory Accurate',
  heroTitleLine2: (
    <>
      From <span className="wk-service-hero__title-accent">Receiving to Dispatch</span>
    </>
  ),
  heroDescription:
    'Webkorps builds warehouse management systems that connect scanners, storage locations and picking teams. See where stock is held, what’s available and which orders need attention before cutoff.',
  ctaText: 'Discuss Your Warehouse Project',

  statsTitle: (
    <>
      A Warehouse Shift{' '}
      <span className="wk-ind-stats__title-accent">in Four Numbers</span>
    </>
  ),
  statsSubtitle:
    'Follow a sample shift to see how receiving, stock accuracy and picking affect dispatch.',
  statsData: {
    featured: {
      badge: 'Receiving',
      value: '35 min',
      label: 'Dock to Stock',
      description:
        'A pallet arrives at 8 a.m. and becomes available at 8:35. Check how much time went into inspection and putaway.',
      source: 'Illustrative example • Webkorps',
    },
    secondary: [
      {
        id: 'inventory',
        badge: 'Inventory',
        value: '98%',
        label: 'Location Accuracy',
        description:
          'A count matches the system at 98 of 100 locations. Trace the last stock movement for the two exceptions.',
        source: 'Illustrative example • Webkorps',
      },
      {
        id: 'picking',
        badge: 'Picking',
        value: '60',
        label: 'Lines per Labor Hour',
        description:
          'A team picks 480 lines in eight labor hours. Compare similar order types when reviewing productivity.',
        source: 'Illustrative example • Webkorps',
      },
      {
        id: 'dispatch',
        badge: 'Dispatch',
        value: '95%',
        label: 'Ready by Cutoff',
        description:
          'Of 200 orders due, 190 reach staging on time. Trace the other ten back to the last completed scan.',
        source: 'Illustrative example • Webkorps',
      },
    ],
  },

  ecosystemTitle: (
    <>
      From Receiving Dock{' '}
      <span className="wk-ind-eco__title-accent">to Carrier Handoff</span>
    </>
  ),
  ecosystemSubtitle:
    'Track each stock movement through a scan, a location and a responsible team.',
  ecosystemStages: [
    {
      id: 'inbound-receiving',
      stepNumber: '01',
      title: 'Inbound Receiving',
      description:
        'Compare received cartons with the advance shipping notice and isolate damaged or unexpected goods.',
      image: stage1Img,
    },
    {
      id: 'directed-putaway',
      stepNumber: '02',
      title: 'Directed Putaway',
      description:
        'Suggest a bin based on item dimensions, handling rules and available space.',
      image: stage2Img,
    },
    {
      id: 'pick-planning',
      stepNumber: '03',
      title: 'Pick Planning',
      description:
        'Group orders by zone, departure time and shared items to reduce repeat aisle visits.',
      image: stage3Img,
    },
    {
      id: 'robotics-coordination',
      stepNumber: '04',
      title: 'Robotics Coordination',
      description:
        'Assign transport tasks to available robots and reserve handoff points for staff.',
      image: stage4Img,
    },
    {
      id: 'cycle-counting',
      stepNumber: '05',
      title: 'Cycle Counting',
      description:
        'Compare physical quantities with system records without interrupting work in unrelated locations.',
      image: stage5Img,
    },
    {
      id: 'packing-dispatch',
      stepNumber: '06',
      title: 'Packing & Dispatch',
      description:
        'Verify cartons, print carrier labels and record the final scan at the correct loading door.',
      image: stage6Img,
    },
  ],

  challengesTitle: (
    <>
      Where Warehouse Throughput{' '}
      <span className="wk-ind-ch__title-accent">Slows Down</span>
    </>
  ),
  challengesSubtitle:
    'Trace missed carrier cutoffs to the floor conditions that created the delay.',
  challenges: [
    {
      number: '01',
      title: 'Long Pick Paths',
      description: 'Fast-selling items sit far apart or behind slow movers.',
      impact: 'Staff spend more time walking than picking.',
    },
    {
      number: '02',
      title: 'Unreliable Stock',
      description: 'Moves between bins go unrecorded during busy shifts.',
      impact: 'Pickers reach empty locations for stock the system still promises.',
    },
    {
      number: '03',
      title: 'Dock Congestion',
      description: 'Several inbound trucks arrive at the same door.',
      impact: 'Receiving queues delay replenishment and block outbound staging.',
    },
    {
      number: '04',
      title: 'Peak Season Pressure',
      description: 'New staff face unfamiliar products and shifting priorities.',
      impact: 'Picking errors rise as the dispatch deadline approaches.',
    },
  ],

  capabilitiesTitle: (
    <>
      Our Comprehensive Warehouse Management{' '}
      <span className="wk-capabilities__title-accent">
        Software for Inventory & Order Optimization
      </span>
    </>
  ),
  capabilitiesSubtitle:
    'Webkorps, a leading warehouse management software development partner, provides custom warehouse management software solutions to enhance inventory control, warehouse automation, and order fulfillment. Our AI-powered warehouse management software ensures accuracy, efficiency, scalability, and seamless warehouse operations for optimized logistics and supply chain management.',
  capabilities: [
    {
      id: 'standalone-wms',
      number: '01',
      title: 'Standalone WMS',
      description:
        'A standalone warehouse management system enhances inventory control, streamlines order fulfillment, and optimizes warehouse operations. It enables real-time tracking, automated workflows, and accurate stock updates for seamless warehouse management. Businesses benefit from cost reductions, improved productivity, and data-driven decision-making without third-party dependencies.',
      image: warehouseHeroImg,
      imageAlt: 'Standalone WMS 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'warehouse-automation-software',
      number: '02',
      title: 'Warehouse Automation Software',
      description:
        'Our warehouse management software development team builds AI-powered automation solutions to optimize storage, picking, and packing operations. It enhances accuracy, speeds up order processing, and reduces warehouse errors. Businesses experience higher efficiency, better inventory control, and lower operational costs.',
      image: stage4Img,
      imageAlt: 'Warehouse Automation Software 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'cloud-based-wms',
      number: '03',
      title: 'Cloud-Based WMS',
      description:
        'A cloud-based warehouse management system provides secure, scalable, and remote-accessible warehouse solutions. It ensures real-time inventory tracking, automated data backups, and seamless integration with other supply chain systems. Businesses achieve faster operations, reduced costs, and enhanced data security.',
      image: stage1Img,
      imageAlt: 'Cloud-Based WMS 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/cloud-application-development',
    },
    {
      id: 'warehouse-scheduling-software',
      number: '04',
      title: 'Warehouse Scheduling Software',
      description:
        'Optimize warehouse efficiency with our warehouse scheduling software that automates task assignments, shift planning, and resource allocation. It improves workforce utilization, prevents scheduling conflicts, and ensures seamless warehouse operations. Businesses gain better task management, reduced delays, and higher productivity.',
      image: stage6Img,
      imageAlt: 'Warehouse Scheduling Software 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'supply-chain-modules',
      number: '05',
      title: 'Supply Chain Modules',
      description:
        'Our warehouse management software solutions include AI-powered supply chain modules to optimize logistics and improve inventory accuracy. These modules integrate real-time tracking, predictive analytics, and automated replenishment for smooth operations. Businesses benefit from enhanced visibility, seamless coordination, and cost-effective supply chain management.',
      image: stage2Img,
      imageAlt: 'Supply Chain Modules 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'integrated-erp-systems',
      number: '06',
      title: 'Integrated ERP Systems',
      description:
        'Our custom warehouse management software development integrates with ERP systems to centralize operations, automate processes, and improve decision-making. It enables real-time inventory synchronization, automated order processing, and accurate financial tracking. Businesses experience greater efficiency, reduced costs, and seamless warehouse workflows.',
      image: stage3Img,
      imageAlt: 'Integrated ERP Systems 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/enterprise-software-development',
    },
    {
      id: 'labor-management-software',
      number: '07',
      title: 'Labor Management Software',
      description:
        'Boost workforce productivity with custom warehouse labor management software designed for real-time performance tracking, automated payroll processing, shift optimization, and workforce analytics. It enhances labor efficiency, minimizes administrative workload, improves task allocation, and ensures seamless workforce management for streamlined and cost-effective warehouse operations.',
      image: warehouseHeroImg,
      imageAlt: 'Labor Management Software 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'fleet-management-integration-software',
      number: '08',
      title: 'Fleet Management Integration Software',
      description:
        'Enhance logistics operations with our fleet management integration software that connects warehouse management with real-time fleet tracking, route optimization, automated dispatching, and predictive maintenance. Businesses benefit from reduced transportation costs, improved delivery accuracy, enhanced fleet efficiency, and streamlined logistics operations for maximum productivity.',
      image: stage4Img,
      imageAlt: 'Fleet Management Integration Software 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'cross-docking-management-software',
      number: '09',
      title: 'Cross-Docking Management Software',
      description:
        'Our cross-docking management software enables fast inventory transfers, reduced storage time, and optimized distribution workflows. It helps businesses minimize handling costs, improve order accuracy, enhance supply chain efficiency, and accelerate deliveries for a more streamlined and cost-effective warehouse operation.',
      image: stage1Img,
      imageAlt: 'Cross-Docking Management Software 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'shipping-and-delivery-management-software',
      number: '10',
      title: 'Shipping and Delivery Management Software',
      description:
        'Optimize warehouse-to-customer operations with our shipping and delivery management software that automates shipment processing, order tracking, and last-mile delivery coordination. It helps businesses reduce delivery errors, minimize delays, enhance logistics efficiency, and improve customer satisfaction through real-time tracking and optimization.',
      image: stage6Img,
      imageAlt: 'Shipping and Delivery Management Software 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'returns-management-software',
      number: '11',
      title: 'Returns Management Software',
      description:
        'Our returns management software streamlines product returns with automated processing, real-time tracking, and seamless reintegration into inventory. This warehouse management software enhances customer experience, optimizes inventory accuracy, reduces return-related costs, and ensures an efficient, cost-effective return management process for businesses.',
      image: stage2Img,
      imageAlt: 'Returns Management Software 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/iot-application-development',
    },
    {
      id: 'mobile-warehouse-management-apps',
      number: '12',
      title: 'Mobile Warehouse Management Apps',
      description:
        'Enhance warehouse mobility with mobile warehouse management apps that enable real-time inventory tracking, order processing, and automated task management. These warehouse management solutions ensure seamless operations, improved flexibility, increased productivity, and accurate stock management through mobile-enabled warehouse control.',
      image: stage3Img,
      imageAlt: 'Mobile Warehouse Management Apps 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/mobile-app-development',
    },
    {
      id: 'automated-workflow-solutions',
      number: '13',
      title: 'Automated Workflow Solutions',
      description:
        'Partner with Webkorps - a warehouse management software development company to leverage AI-driven workflow automation that eliminates manual tasks, reduces errors, and enhances warehouse performance. Our custom warehouse management software solutions ensure faster processes, reduced costs, and increased operational efficiency for businesses.',
      image: warehouseHeroImg,
      imageAlt: 'Automated Workflow Solutions 3D display',
      ctaLabel: 'Know More',
      ctaHref: '/services/ai-ml-development',
    },
  ],

  aiTitle: (
    <>
      AI for Warehouse Planning{' '}
      <span className="wk-ind-ai__title-accent">and Quality Control</span>
    </>
  ),
  aiSubtitle:
    'Use historical orders and live scans to anticipate bottlenecks before the next wave leaves the floor.',
  aiImage: stage4Img,
  aiUseCases: [
    {
      id: 'dynamic-slotting',
      number: '01',
      title: 'Dynamic Slotting',
      problem: 'Demand changes leave popular items in distant aisles.',
      aiApproach:
        'Recommend bin moves based on items frequently picked together and storage rules.',
      integrations: 'Order lines and bin dimensions',
      benefit: 'Travel per pick',
    },
    {
      id: 'packing-verification',
      number: '02',
      title: 'Packing Verification',
      problem: 'Similar cartons hide missing items.',
      aiApproach:
        'Compare images and weight with expected contents and route discrepancies to staff.',
      integrations: 'Pack images, scales and product weights',
      benefit: 'Packing errors and false alerts',
    },
    {
      id: 'shift-planning',
      number: '03',
      title: 'Shift Planning',
      problem: 'Daily unit counts hide the effort of complex orders.',
      aiApproach:
        'Forecast workload by zone and suggest coverage for supervisor review.',
      integrations: 'Order mix, cutoffs and task duration',
      benefit: 'Overtime and late orders',
    },
    {
      id: 'robot-traffic-planning',
      number: '04',
      title: 'Robot Traffic Planning',
      problem: 'Several robots queue at one transfer point.',
      aiApproach:
        'Predict congestion and suggest alternate routes within approved safety zones.',
      integrations: 'Fleet positions and route maps',
      benefit: 'Queue time at handoffs',
    },
  ],

  domainsTitle: (
    <>
      Warehouse Software for{' '}
      <span className="wk-domain-sol__title-accent">Different Facility Types</span>
    </>
  ),
  domainsSubtitle:
    'Select your operation to see how inventory rules and dispatch priorities change.',
  domainsEngineeringLabel: 'How We Help',
  domains: [
    {
      id: '3pl-warehouses',
      name: '3PL Warehouses',
      badge: 'MULTI-CLIENT',
      solutionTitle: 'Client Inventory and Service Billing',
      challenge: 'Shared sites handle different packaging and billing terms for each client.',
      engineering:
        'We keep ownership, handling instructions and charges attached to each movement.',
      bulletPoints: [
        'Separate customer views',
        'Apply packing rules',
        'Calculate storage fees',
      ],
    },
    {
      id: 'cold-storage',
      name: 'Cold Storage',
      badge: 'TEMPERATURE CONTROL',
      solutionTitle: 'Lot Control and Temperature Records',
      challenge: 'A temperature excursion can affect part of a shipment.',
      engineering:
        'We connect sensor readings to the lots present in the zone at that time.',
      bulletPoints: [
        'Track expiry dates',
        'Hold affected stock',
        'Document release decisions',
      ],
    },
    {
      id: 'ecommerce-fulfillment',
      name: 'E-Commerce Fulfillment',
      badge: 'HIGH-VOLUME D2C',
      solutionTitle: 'Peak Orders and Carrier Cutoffs',
      challenge: 'A promotion fills the queue with single-item orders.',
      engineering:
        'We batch compatible picks and sequence packing against carrier collections.',
      bulletPoints: [
        'Prioritize deadlines',
        'Verify each carton',
        'Process returns',
      ],
    },
    {
      id: 'manufacturing-parts',
      name: 'Manufacturing Parts',
      badge: 'LINE-SIDE SUPPLY',
      solutionTitle: 'Line-Side Replenishment',
      challenge: 'A low-cost component can stop a production line.',
      engineering:
        'We link material demand to bin availability and replenishment tasks.',
      bulletPoints: [
        'Track lot numbers',
        'Reserve kits',
        'Record line consumption',
      ],
    },
    {
      id: 'micro-fulfillment',
      name: 'Micro-Fulfillment',
      badge: 'LOCAL FULFILLMENT',
      solutionTitle: 'Local Picking and Courier Dispatch',
      challenge: 'Multiple storefronts compete for a small stock pool.',
      engineering:
        'We reserve inventory when orders arrive and coordinate pickup times.',
      bulletPoints: [
        'Update availability',
        'Suggest substitutions',
        'Confirm courier handoff',
      ],
    },
    {
      id: 'bonded-facilities',
      name: 'Bonded Facilities',
      badge: 'CUSTOMS & FREIGHT',
      solutionTitle: 'Customs Holds and Container Tracking',
      challenge: 'Goods may be physically present before customs clears them.',
      engineering:
        'We separate physical stock from released inventory and record authorization details.',
      bulletPoints: [
        'Track seals',
        'Restrict picking',
        'Retain movement records',
      ],
    },
  ],

  partnerTitle: (
    <>
      Why Choose Webkorps for{' '}
      <span className="wk-ind-pt__title-accent">
        Custom Warehouse Management Software Solutions
      </span>
    </>
  ),
  partnerSubtitle:
    'Boost warehouse efficiency with Webkorps’ Warehouse Management Software Development Solutions. Our custom WMS optimizes inventory tracking, automates workflows, and enhances operational accuracy. With seamless integration and real-time data insights, we help businesses streamline warehouse processes, reduce errors, and improve overall productivity.',
  partnerImage: stage5Img,
  partnerCapabilities: [
    {
      number: '01',
      title: 'Industry-Leading Expertise',
      description:
        'We develop custom WMS solutions to optimize inventory management, automate workflows, and enhance warehouse operations for maximum efficiency.',
      highlight: 'Custom WMS Engineering',
    },
    {
      number: '02',
      title: 'End-to-End Automation',
      description:
        'Automate warehouse processes, including inventory tracking, order fulfillment, and stock management, ensuring seamless and highly efficient operations.',
      highlight: 'Fulfillment Automation',
    },
    {
      number: '03',
      title: 'Advanced Technologies',
      description:
        'Leverage AI, IoT, and blockchain to enable real-time tracking, enhance security, and improve decision-making for warehouse management.',
      highlight: 'AI, IoT & Blockchain',
    },
    {
      number: '04',
      title: 'Real-Time Tracking & Analytics',
      description:
        'Gain complete visibility into warehouse activities, shipments, and inventory levels with advanced analytics and live monitoring capabilities.',
      highlight: 'Live Floor Visibility',
    },
    {
      number: '05',
      title: 'Seamless System Integration',
      description:
        'Effortlessly connect WMS with ERP, eCommerce platforms, and logistics systems for smooth, synchronized warehouse management and operations.',
      highlight: 'ERP & Logistics Sync',
    },
    {
      number: '06',
      title: 'Flexible Deployment Models',
      description:
        'Choose cloud-based or on-premise WMS solutions tailored to your specific business infrastructure and operational requirements.',
      highlight: 'Cloud or On-Premise',
    },
    {
      number: '07',
      title: 'Enhanced Order Accuracy',
      description:
        'Minimize fulfillment errors with barcode scanning, RFID tracking, and automated stock updates for precise inventory control.',
      highlight: 'Barcode & RFID Precision',
    },
    {
      number: '08',
      title: 'Cost & Process Optimization',
      description:
        'Reduce operational costs, improve warehouse efficiency, and streamline logistics through intelligent automation and workflow optimization.',
      highlight: 'Operational Cost Savings',
    },
  ],

  processTitle: (
    <>
      Streamlining Inventory &amp; Logistics:{' '}
      <span className="wk-delivery-proc__title-accent">
        Our Warehouse Software Development Process
      </span>
    </>
  ),
  processSubtitle:
    'At Webkorps, we follow an agile-driven approach to developing custom warehouse management software, ensuring scalability, automation, and real-time efficiency. Our expertise in warehouse software development enables us to build AI-powered, future-ready solutions that streamline operations and optimize warehouse performance.',
  processSteps: WAREHOUSE_DELIVERY_STEPS,

  outcomesTitle: (
    <>
      Measure Warehouse{' '}
      <span className="wk-service-outcomes__title-accent">Performance by Shift</span>
    </>
  ),
  outcomesSubtitle:
    'Compare similar workloads and facilities to find the source of recurring delays.',
  outcomes: [
    {
      id: 'inventory-accuracy',
      number: '01',
      title: 'Inventory Accuracy',
      description:
        'Track how often a physical count agrees with the recorded item, location and quantity.',
      image: warehouseHeroImg,
      imageAlt: 'Inventory accuracy 3D display',
    },
    {
      id: 'pick-and-pack-time',
      number: '02',
      title: 'Pick and Pack Time',
      description:
        'Measure the time from task release to verified carton, grouped by order size.',
      image: stage3Img,
      imageAlt: 'Pick and pack time 3D display',
    },
    {
      id: 'dock-turnaround',
      number: '03',
      title: 'Dock Turnaround',
      description:
        'Follow each truck from gate arrival to departure and separate waiting from unloading.',
      image: stage1Img,
      imageAlt: 'Dock turnaround 3D display',
    },
    {
      id: 'labor-cost-per-order',
      number: '04',
      title: 'Labor Cost per Order',
      description:
        'Include replenishment, picking, packing and correction time in the cost of each shipped order.',
      image: stage2Img,
      imageAlt: 'Labor cost per order 3D display',
    },
  ],

  techStackTitle1: 'Technology Behind Our',
  techStackTitle2: 'Warehouse Solutions',
  techStackSubtitle:
    'We select tools to fit your current systems, user needs and operating environment.',

  testimonialsTitle: (
    <>
      What <span className="wk-testimonials__title-accent">Our Clients</span> Say About Webkorps
    </>
  ),
  testimonialsSubtitle:
    'Clients share how their teams use the software we built together.',

  faqTitle: (
    <>
      Everything You Need to Know:{' '}
      <span className="wk-faq__title-accent">Warehouse Management Software Development FAQs</span>
    </>
  ),
  faqSubtitle:
    'Answers to common questions about warehouse management software, system integrations, and multi-warehouse support.',
  faqs: [
    {
      id: 'faq-1',
      question: 'What is Warehouse Management Software (WMS)?',
      answer:
        'WMS is a technology-driven solution that streamlines warehouse operations, optimizes inventory management, automates workflows, and enhances supply chain visibility for seamless logistics.',
      isApproved: true,
    },
    {
      id: 'faq-2',
      question: 'How does WMS improve warehouse efficiency?',
      answer:
        'It eliminates manual errors, automates inventory tracking, optimizes picking and packing, enhances order accuracy, and improves overall warehouse productivity.',
      isApproved: true,
    },
    {
      id: 'faq-3',
      question: 'Can WMS integrate with other business systems?',
      answer:
        'Yes, WMS seamlessly integrates with ERP, CRM, TMS, e-commerce platforms, barcode scanners, and third-party applications for end-to-end supply chain automation.',
      isApproved: true,
    },
    {
      id: 'faq-4',
      question: 'What security measures does WMS include?',
      answer:
        'Advanced WMS solutions feature role-based access control, encrypted data protection, compliance tracking, and real-time cybersecurity monitoring.',
      isApproved: true,
    },
    {
      id: 'faq-5',
      question: 'How does WMS optimize warehouse space utilization?',
      answer:
        'WMS analyzes storage patterns, suggests optimal slotting, minimizes dead space, and improves picking efficiency for maximum warehouse productivity.',
      isApproved: true,
    },
    {
      id: 'faq-6',
      question: 'Can WMS support multi-warehouse operations?',
      answer:
        'Yes, it offers centralized control over multiple locations, real-time stock synchronization, automated warehouse transfers, and unified reporting dashboards.',
      isApproved: true,
    },
  ],
  ctaTitle: 'Plan Your Warehouse Software Project',
  ctaDesc:
    'Share your facility layout, daily order profile and current equipment. We’ll help identify which process to connect first.',
  ctaButtonText: 'Discuss Your Warehouse Project',
};
