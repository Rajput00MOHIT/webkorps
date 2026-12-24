import discoveryImg from '../../assets/Webkorps/iot-application-development/01-iot-consulting-services.png';
import iotPageImg from '../../assets/Webkorps/iot-application-development/02-iot-software-development.png';
import mobileAppImg from '../../assets/Webkorps/iot-application-development/03-iot-mobile-application-development.png';
import webAppImg from '../../assets/Webkorps/iot-application-development/04-iot-web-application-development.png';
import serviceIotImg from '../../assets/Webkorps/iot-application-development/05-iot-wearable-application-development-services.png';
import aiMlImg from '../../assets/Webkorps/iot-application-development/06-artificial-intelligence-of-things.png';
import integrationsImg from '../../assets/Webkorps/iot-application-development/07-iot-integration-implementation.png';
import enterpriseImg from '../../assets/Webkorps/iot-application-development/08-iot-product-development.png';
import industrialIotImg from '../../assets/Webkorps/iot-application-development/09-industrial-iot-services-solutions.png';
import cloudDevopsImg from '../../assets/Webkorps/iot-application-development/10-iot-application-upgrade-modernization.png';
import itServiceImg from '../../assets/Webkorps/iot-application-development/11-iot-application-management-support.png';

import smarterDecisionsImg from '../../assets/Webkorps 3/iot-application-development/outcomes/01-real-time-operational-visibility.png';
import automateImg from '../../assets/Webkorps 3/iot-application-development/outcomes/02-predictive-maintenance-asset-health.png';
import seamlessExpImg from '../../assets/Webkorps 3/iot-application-development/outcomes/03-intelligent-automation.png';
import scaleLimitsImg from '../../assets/Webkorps 3/iot-application-development/outcomes/04-secure-device-connectivity.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const IOT_APP_OUTCOMES: OutcomeItem[] = [
  {
    id: 'realtime-visibility',
    number: '01',
    title: '01. Real-Time Operational Visibility',
    description:
      'Collect and monitor live data from connected devices, machines, and equipment. Get better visibility into operational performance, asset conditions, and system activity.',
    image: smarterDecisionsImg,
    imageAlt: 'Real-time IoT operational visibility 3D illustration',
  },
  {
    id: 'predictive-maintenance',
    number: '02',
    title: '02. Predictive Maintenance & Asset Health',
    description:
      'Use sensor data and analytics to identify unusual equipment behavior, detect potential issues, and support proactive maintenance decisions.',
    image: automateImg,
    imageAlt: 'Predictive maintenance and asset health 3D illustration',
  },
  {
    id: 'intelligent-automation',
    number: '03',
    title: '03. Intelligent Automation',
    description:
      'Connect devices, applications, and business systems to automate routine operations, reduce manual intervention, and improve workflow efficiency.',
    image: seamlessExpImg,
    imageAlt: 'Intelligent IoT automation 3D illustration',
  },
  {
    id: 'secure-device-connectivity',
    number: '04',
    title: '04. Secure Device Connectivity',
    description:
      'Protect connected devices and data through secure communication protocols, device authentication, encryption, access management, and controlled firmware updates.',
    image: scaleLimitsImg,
    imageAlt: 'Secure IoT device connectivity 3D illustration',
  },
];

export const IOT_APP_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'iot-consulting',
    number: '01',
    title: 'IoT Consulting Services',
    description:
      'Navigate IoT complexities with expert consulting. We help businesses identify opportunities, craft tailored IoT strategies, and implement scalable solutions aligned with industry standards, business goals, and emerging technologies for seamless innovation.',
    image: discoveryImg,
    imageAlt: 'IoT consulting services 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-software-dev',
    number: '02',
    title: 'IoT Software Development',
    description:
      'Leverage the power of intelligent technology with our custom IoT software development services. We design scalable and secure IoT software solutions that enable smooth connectivity and effective data management.',
    image: iotPageImg,
    imageAlt: 'IoT software development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-mobile-app-dev',
    number: '03',
    title: 'IoT Mobile Application Development',
    description:
      'Empower your organization with user-friendly IoT mobile applications. Our IoT-based mobile app development services ensure real-time connectivity and remote control of smart devices, providing intuitive user experiences.',
    image: mobileAppImg,
    imageAlt: 'IoT mobile application development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-web-app-dev',
    number: '04',
    title: 'IoT Web Application Development',
    description:
      'Create robust and interactive web applications for monitoring and managing IoT devices. Our IoT web solutions incorporate advanced features to enable seamless data access and control, thereby enhancing the user experience.',
    image: webAppImg,
    imageAlt: 'IoT web application development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-wearable-app-dev',
    number: '05',
    title: 'IoT Wearable Application Development Services',
    description:
      'Boost connectivity with our IoT wearable application development services. We create smart solutions for smartwatches, fitness trackers, and AR glasses, ensuring seamless IoT integration, real-time data processing, and enhanced user engagement.',
    image: serviceIotImg,
    imageAlt: 'IoT wearable application development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'aiot-solutions',
    number: '06',
    title: 'Artificial Intelligence of Things',
    description:
      'Integrate AI with IoT for smarter insights and automation. Our AIoT solutions enable predictive analytics, real-time data processing, and intelligent decision-making, enhancing operational efficiency, connectivity, and seamless IoT integration.',
    image: aiMlImg,
    imageAlt: 'Artificial Intelligence of Things (AIoT) 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-integration-impl',
    number: '07',
    title: 'IoT Integration & Implementation',
    description:
      'Simplify the adoption of IoT technologies with our integration and implementation services. We ensure seamless connectivity among devices, applications, and existing IT infrastructure, fostering a unified and efficient IoT ecosystem.',
    image: integrationsImg,
    imageAlt: 'IoT integration and implementation 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-product-dev',
    number: '08',
    title: 'IoT Product Development',
    description:
      'From initial concept to deployment, our IoT product development services transform innovative ideas into reality. We create high-performance IoT products tailored to meet specific industry requirements and standards.',
    image: enterpriseImg,
    imageAlt: 'IoT product development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'industrial-iot-solutions',
    number: '09',
    title: 'Industrial IoT Services & Solutions',
    description:
      'Enhance industrial processes with our customized Industrial IoT solutions. We develop intelligent IoT systems for monitoring, automation, and predictive maintenance, thereby improving productivity and reducing downtime.',
    image: industrialIotImg,
    imageAlt: 'Industrial IoT services and solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-upgrade-modernization',
    number: '10',
    title: 'IoT Application Upgrade & Modernization',
    description:
      'Modernize your IoT applications with our upgrade services. We enhance the functionality, performance, and security of legacy IoT applications to align them with contemporary technological trends.',
    image: cloudDevopsImg,
    imageAlt: 'IoT application upgrade and modernization 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-management-support',
    number: '11',
    title: 'IoT Application Management & Support',
    description:
      'Ensure your IoT applications operate optimally with our comprehensive management and support services. We provide regular updates, troubleshooting, and performance optimization to maintain a highly efficient IoT ecosystem.',
    image: itServiceImg,
    imageAlt: 'IoT application management and support 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const IOT_APP_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'smart-device-fleet',
    number: '01',
    title: 'Smart Device Monitoring & Fleet Management',
    description:
      'Monitor connected devices, track their status, manage configurations, and receive alerts when devices require attention. Support remote device administration across distributed environments.',
  },
  {
    id: 'industrial-iot-maintenance',
    number: '02',
    title: 'Industrial IoT & Predictive Maintenance',
    description:
      'Connect industrial machinery and equipment to capture performance data, monitor machine health, and identify potential maintenance requirements before they disrupt operations.',
  },
  {
    id: 'smart-buildings-energy',
    number: '03',
    title: 'Smart Buildings & Energy Management',
    description:
      'Integrate building sensors, HVAC systems, occupancy monitoring, and smart meters to improve energy visibility, automate building operations, and support efficient resource utilization.',
  },
  {
    id: 'connected-healthcare-iomt',
    number: '04',
    title: 'Connected Healthcare & IoMT',
    description:
      'Develop connected healthcare solutions for wearable devices, remote patient monitoring, medical equipment connectivity, and secure healthcare data exchange.',
  },
  {
    id: 'asset-tracking-cold-chain',
    number: '05',
    title: 'Asset Tracking & Cold-Chain Logistics',
    description:
      'Track assets and shipments using GPS, Bluetooth, and environmental sensors. Monitor location, temperature, and other relevant conditions to improve supply chain visibility.',
  },
  {
    id: 'edge-computing-gateways',
    number: '06',
    title: 'Edge Computing & Intelligent IoT Gateways',
    description:
      'Process selected data closer to connected devices to support faster local responses, reduce unnecessary data transfers, and maintain important operations when cloud connectivity is limited.',
  },
];

export const IOT_APP_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'iot-discovery',
    stepNumber: 1,
    title: '01. Product Discovery & Requirements',
    description:
      'Understand your business objectives, device requirements, user needs, operating environment, and connectivity expectations.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'iot-hardware-arch',
    stepNumber: 2,
    title: '02. Hardware & System Architecture',
    description:
      'Define the hardware configuration, communication protocols, embedded architecture, cloud infrastructure, and application components.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'iot-firmware-dev',
    stepNumber: 3,
    title: '03. Firmware & Application Development',
    description:
      'Develop embedded software, device integrations, cloud services, APIs, and web or mobile interfaces required for the connected ecosystem.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'iot-testing-validation',
    stepNumber: 4,
    title: '04. Testing & Device Validation',
    description:
      'Test device connectivity, firmware behavior, data accuracy, application functionality, security configurations, and system performance under relevant operating conditions.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'iot-deployment-integration',
    stepNumber: 5,
    title: '05. Deployment & Integration',
    description:
      'Deploy the IoT platform, onboard connected devices, integrate business systems, and configure device management and monitoring workflows.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'iot-monitoring-improvement',
    stepNumber: 6,
    title: '06. Monitoring & Continuous Improvement',
    description:
      'Monitor connected devices and application performance, release firmware improvements, optimize data pipelines, and support the evolving IoT ecosystem.',
  },
];

export const IOT_APP_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE IOT',
    solutionTitle: 'Wearables, Remote Monitoring & AI Diagnostics',
    challenge:
      'Healthcare teams need continuous patient telemetry from wearables and medical devices without sacrificing clinical security or data accuracy.',
    engineering:
      'Integrate IoT-enabled healthcare applications for wearable technology, remote patient monitoring, and AI-driven diagnostics, improving patient care, automating alerts, and enabling seamless real-time health tracking and data sharing.',
    bulletPoints: [
      'Wearable technology and remote patient monitoring integration.',
      'Automated health alerts and AI-driven diagnostics.',
      'Seamless real-time health tracking and data sharing.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS IOT',
    solutionTitle: 'GPS Tracking, RFID & Predictive Fleet Analytics',
    challenge:
      'Logistics operators face shipment blindspots, inventory discrepancies, and delayed transit responses across distributed supply chains.',
    engineering:
      'Enhance IoT-powered logistics with GPS tracking, RFID-based inventory management, and predictive analytics, ensuring real-time shipment monitoring, optimized fleet operations, and improved supply chain efficiency.',
    bulletPoints: [
      'GPS shipment monitoring and RFID-based inventory management.',
      'Predictive analytics for optimized fleet operations.',
      'Improved end-to-end supply chain efficiency.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH IOT',
    solutionTitle: 'Contactless Payments & Biometric Security',
    challenge:
      'Connected financial terminals and payment devices require seamless contactless interactions backed by biometric authentication and fraud prevention.',
    engineering:
      'Merge IoT and fintech for contactless payments, biometric authentication, fraud prevention, and AI-driven financial insights, ensuring secure, automated, and data-driven transaction experiences.',
    bulletPoints: [
      'Contactless payment terminals and biometric authentication.',
      'Real-time fraud prevention and AI-driven financial insights.',
      'Secure, automated transaction experiences.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH IOT',
    solutionTitle: 'Smart Building Automation & Energy Efficiency',
    challenge:
      'Property operators struggle with rising utility costs, reactive maintenance, and fragmented building security controls.',
    engineering:
      'Implement IoT-driven real estate solutions for smart building automation, energy-efficient management, and advanced security, optimizing tenant experiences, predictive maintenance, and AI-powered insights.',
    bulletPoints: [
      'Smart building automation and energy-efficient management.',
      'Advanced connected security and access controls.',
      'Predictive maintenance and AI-powered tenant insights.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL IOT',
    solutionTitle: 'IoT Inventory Tracking & Smart Checkouts',
    challenge:
      'Physical retail stores need real-time shelf visibility, faster checkout experiences, and actionable in-store customer analytics.',
    engineering:
      'Empower retail businesses with IoT-integrated inventory tracking, smart checkouts, and AI-driven analytics, optimizing customer engagement, operational efficiency, and sales growth.',
    bulletPoints: [
      'IoT-integrated inventory tracking and smart checkouts.',
      'AI-driven retail analytics and customer engagement.',
      'Higher operational efficiency and sales growth.',
    ],
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    badge: 'WAREHOUSE IOT',
    solutionTitle: 'Sensor-Driven Automation & Real-Time Tracking',
    challenge:
      'High-volume warehouses experience picking delays and inventory errors without automated sensor tracking and demand forecasting.',
    engineering:
      'Enhance warehouse efficiency with sensor-driven automation, real-time tracking, and AI-powered demand forecasting, optimizing inventory management, order fulfillment, and workflow automation.',
    bulletPoints: [
      'Sensor-driven automation and real-time asset tracking.',
      'AI-powered demand forecasting and inventory management.',
      'Streamlined order fulfillment and workflow automation.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL IOT',
    solutionTitle: 'Real-Time Tracking & Intelligent Ticketing',
    challenge:
      'Travel operators need connected fleet visibility, smart ticketing, and real-time passenger safety and itinerary updates.',
    engineering:
      'Transform travel experiences with real-time tracking, AI-powered itinerary planning, and intelligent ticketing, enhancing passenger safety, fleet operations, and personalized recommendations.',
    bulletPoints: [
      'Real-time tracking and intelligent ticketing workflows.',
      'AI-powered itinerary planning and personalized recommendations.',
      'Enhanced passenger safety and fleet operations.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness and Wellness',
    badge: 'WELLNESS IOT',
    solutionTitle: 'Wearable Integration & Real-Time Health Tracking',
    challenge:
      'Fitness platforms need seamless wearable connectivity to deliver real-time health metrics, adaptive workouts, and sustained member engagement.',
    engineering:
      'Enable IoT-driven fitness solutions with wearable integration, AI-powered workouts, and real-time health tracking, improving user engagement, progress monitoring, and motivation.',
    bulletPoints: [
      'Seamless integration with smartwatches and fitness wearables.',
      'AI-powered workouts and real-time health tracking.',
      'Improved user engagement, progress monitoring, and motivation.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH IOT',
    solutionTitle: 'Automated Irrigation & Smart Farming',
    challenge:
      'Farms face water waste, unpredictable yields, and manual livestock monitoring across large agricultural footprints.',
    engineering:
      'Advance precision farming with IoT-based automated irrigation, smart livestock monitoring, and drone technology, optimizing crop yields, sustainability, and resource efficiency.',
    bulletPoints: [
      'IoT-based automated irrigation and soil sensing.',
      'Smart livestock monitoring and drone technology.',
      'Optimized crop yields, sustainability, and resource efficiency.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA IOT',
    solutionTitle: 'Connected Streaming & Immersive Experiences',
    challenge:
      'Entertainment venues and platforms need synchronized connected devices, personalized content delivery, and real-time audience engagement.',
    engineering:
      'Revolutionize entertainment with IoT-powered streaming, AI-driven personalization, and immersive experiences, enhancing real-time engagement, seamless device synchronization, and interactive content delivery.',
    bulletPoints: [
      'IoT-powered streaming and seamless device synchronization.',
      'AI-driven personalization and interactive content delivery.',
      'Immersive experiences and real-time audience engagement.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING IOT',
    solutionTitle: 'IoT-Integrated Multiplayer & Cloud Gameplay',
    challenge:
      'Next-gen gaming hardware and connected accessories require real-time synchronization and adaptive cloud-backed gameplay.',
    engineering:
      'Elevate gaming experiences with IoT-integrated multiplayer functionality, AI-driven game dynamics, and cloud-based gameplay, ensuring real-time synchronization and immersive interactions.',
    bulletPoints: [
      'IoT-integrated multiplayer functionality and device sync.',
      'AI-driven game dynamics and cloud-based gameplay.',
      'Real-time synchronization and immersive interactions.',
    ],
  },
];

export const IOT_APP_FAQS: FAQItemData[] = [
  {
    id: 'iot-protocols-hardware',
    question: '01. Which IoT communication protocols and hardware platforms do you support?',
    answer:
      'We work with commonly used IoT communication technologies such as MQTT, CoAP, HTTP/HTTPS, WebSockets, Bluetooth Low Energy, Zigbee, and LoRaWAN. Depending on project requirements, we can integrate platforms such as ESP32, ARM-based microcontrollers, Raspberry Pi, sensors, gateways, and industrial PLC systems.',
    isApproved: true,
  },
  {
    id: 'iot-aws-azure',
    question: '02. Can you integrate IoT applications with AWS IoT Core or Azure IoT Hub?',
    answer:
      'Yes. We can develop and integrate IoT applications with platforms such as AWS IoT Core and Azure IoT Hub. We also work with suitable MQTT brokers and IoT platforms based on device compatibility, architecture, data requirements, and deployment preferences.',
    isApproved: true,
  },
  {
    id: 'iot-security',
    question: '03. How do you secure connected IoT devices?',
    answer:
      'IoT security requires protection across devices, communication channels, applications, and cloud infrastructure. Depending on the hardware, we can implement device authentication, TLS/mTLS encryption, certificate-based identity, secure boot, signed firmware updates, access controls, and network segmentation.',
    isApproved: true,
  },
  {
    id: 'iot-offline-connectivity',
    question: '04. What happens if an IoT device loses internet connectivity?',
    answer:
      'IoT systems can be designed to support intermittent connectivity through local data buffering, edge processing, and store-and-forward mechanisms. When connectivity is restored, the device or gateway can synchronize stored information with the central platform. The exact data-retention and recovery behavior depends on the hardware and storage architecture.',
    isApproved: true,
  },
  {
    id: 'iot-poc',
    question: '05. Can you develop a Proof of Concept (PoC) for an IoT product?',
    answer:
      'Yes. We can help develop an IoT Proof of Concept to validate device connectivity, hardware integration, data collection, application workflows, and technical feasibility. The scope and timeline depend on hardware availability, integration complexity, and project requirements.',
    isApproved: true,
  },
  {
    id: 'iot-enterprise-systems',
    question: '06. Can you integrate IoT applications with existing enterprise systems?',
    answer:
      'Yes. We can integrate IoT platforms with existing ERP, CRM, MES, warehouse management, analytics, and other enterprise applications through APIs, middleware, and supported communication interfaces.',
    isApproved: true,
  },
  {
    id: 'iot-ota-firmware',
    question: '07. Can you manage firmware updates for connected devices remotely?',
    answer:
      'Yes. We can develop over-the-air firmware update workflows that allow authorized teams to distribute firmware updates to connected devices. Depending on the platform, these workflows can include device authentication, signed firmware packages, update monitoring, and recovery mechanisms.',
    isApproved: true,
  },
  {
    id: 'iot-timeline',
    question: '08. How long does it take to develop an IoT application?',
    answer:
      'The timeline depends on the number of connected devices, hardware requirements, communication protocols, cloud architecture, application features, and testing needs. A focused prototype may take significantly less time than a complete industrial IoT ecosystem. We define a delivery roadmap after understanding the project scope.',
    isApproved: true,
  },
];
