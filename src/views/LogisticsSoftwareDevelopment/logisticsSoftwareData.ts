import demoPlaceholder from '../../assets/services/logistics-software-development/logistics-demo-placeholder.png';
import tmsImg from '../../assets/industries/logistics/Transportation Management.png';
import wmsImg from '../../assets/industries/logistics/Warehouse Management.png';
import fleetImg from '../../assets/industries/logistics/Fleet Management Software.png';
import supplyChainImg from '../../assets/industries/logistics/Supply Chain Management.png';
import trackingImg from '../../assets/industries/logistics/Shipment Tracking.png';
import freightImg from '../../assets/industries/logistics/Freight Management.png';
import logisticsHeroImg from '../../assets/Logistic.png';
import procurementEcoImg from '../../assets/industries/logistics/logistic eco system/Procurement & Inbound.png';
import warehouseEcoImg from '../../assets/industries/logistics/logistic eco system/Warehouse & Inventory.png';
import orderEcoImg from '../../assets/industries/logistics/logistic eco system/Order Processing.png';
import freightEcoImg from '../../assets/industries/logistics/logistic eco system/Freight & Transportation.png';
import trackingEcoImg from '../../assets/industries/logistics/logistic eco system/Shipment Tracking.png';
import lastMileEcoImg from '../../assets/industries/logistics/logistic eco system/Last-Mile Delivery.png';
import automateImg from '../../assets/Webkorps 3/custom-software-development/outcomes/01-automate-business-operations.png';
import smarterDecisionsImg from '../../assets/Webkorps 3/custom-software-development/outcomes/02-make-smarter-business-decisions.png';
import seamlessExpImg from '../../assets/Webkorps 3/custom-software-development/outcomes/03-create-connected-experiences.png';
import scaleLimitsImg from '../../assets/Webkorps 3/custom-software-development/outcomes/04-scale-with-confidence.png';
import iotAssetImg from '../../assets/Webkorps/iot-application-development/02-iot-software-development.png';
import analyticsImg from '../../assets/Webkorps/ai-ml-development/07-ai-driven-data-analytics-forecasting.png';
import complianceImg from '../../assets/Webkorps/enterprise-software-development/11-cybersecurity-services.png';
import orderMgmtImg from '../../assets/Webkorps/ecommerce-solutions/06-e-commerce-integration.png';
import inventoryImg from '../../assets/Webkorps/ai-ml-development/08-ai-ml-solutions-for-automation.png';
import routeOptImg from '../../assets/Webkorps/iot-application-development/07-iot-integration-implementation.png';
import dispatchImg from '../../assets/Webkorps/mobile-app-development/03-on-demand-app-development.png';

import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness/softwareForEveryBusinessData';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { EcosystemStage } from './components/LogisticsEcosystem';
import type { PartnerCapabilityRow } from './components/LogisticsPartner';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const LOGISTICS_DEMO_PLACEHOLDER = demoPlaceholder;
export const LOGISTICS_HERO_IMAGE = logisticsHeroImg;

/**
 * SECTION 02: The Numbers Shaping Today's Logistics Industry
 */
export interface LogisticsStatItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  source: string;
  year: string;
  region: 'India' | 'Global';
}

export const LOGISTICS_INDUSTRY_STATS: LogisticsStatItem[] = [
  {
    id: 'tech-investment',
    metric: '78%',
    title: 'Transportation Technology Investment',
    description:
      "According to Descartes' 2026 transportation benchmark, 78% of surveyed North American organizations planned to increase transportation management technology investment, highlighting the growing importance of digital logistics operations.",
    source: "Descartes' 2026 Transportation Benchmark",
    year: '2026',
    region: 'Global',
  },
  {
    id: 'competitive-advantage',
    metric: '85%',
    title: 'Transportation as a Competitive Advantage',
    description:
      '85% of surveyed organizations view transportation as either a competitive weapon or a customer service differentiator.',
    source: "Descartes' 2026 Transportation Benchmark",
    year: '2026',
    region: 'Global',
  },
  {
    id: 'ai-at-scale',
    metric: '19%',
    title: 'Shippers Using AI at Scale',
    description:
      'Only 19% of surveyed shippers reported using AI at scale, showing the opportunity for logistics businesses to move beyond experimentation toward practical AI adoption.',
    source: 'Industry Shipper Benchmark',
    year: '2026',
    region: 'Global',
  },
  {
    id: 'spreadsheets-email',
    metric: '35%',
    title: 'Shippers Still Rely on Spreadsheets or Email',
    description:
      '35% of surveyed shippers still use spreadsheets or post-delivery emails to obtain shipment visibility, highlighting opportunities to modernize tracking and communication workflows.',
    source: 'Industry Shipper Benchmark',
    year: '2026',
    region: 'Global',
  },
];

/**
 * SECTION 03: From Procurement to Delivery: One Connected Journey
 */
export interface LogisticsEcosystemStage {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  detail: string;
  dataFlow: string;
}

export const LOGISTICS_ECOSYSTEM_STAGES: LogisticsEcosystemStage[] = [
  {
    id: 'procurement-inbound',
    number: '01',
    title: '01. Procurement & Inbound Logistics',
    shortDesc: 'Supplier orders & inbound notifications',
    detail:
      'Coordinate supplier orders, delivery schedules, purchase information, and inbound shipment notifications to improve receiving operations.',
    dataFlow: 'Inbound supplier schedules sync directly into receiving docks.',
  },
  {
    id: 'warehouse-inventory',
    number: '02',
    title: '02. Warehouse & Inventory Management',
    shortDesc: 'Stock movement & barcode/RFID scanning',
    detail:
      'Manage stock movement, barcode and RFID scanning, storage allocation, and inventory synchronization across multiple facilities.',
    dataFlow: 'Stock counts update across multi-facility inventory ledgers.',
  },
  {
    id: 'order-processing',
    number: '03',
    title: '03. Order Processing & Fulfillment',
    shortDesc: 'Picking, packing & fulfillment workflows',
    detail:
      'Connect incoming orders with inventory availability, picking workflows, packing operations, and fulfillment systems.',
    dataFlow: 'Validated orders route into warehouse picking and dispatch queues.',
  },
  {
    id: 'freight-transportation',
    number: '04',
    title: '04. Freight & Transportation Management',
    shortDesc: 'Routes, carriers & load allocation',
    detail:
      'Plan transportation routes, coordinate carriers, manage freight rates, and optimize load allocation across delivery networks.',
    dataFlow: 'Carrier rates and load assignments sync with dispatch operations.',
  },
  {
    id: 'realtime-tracking',
    number: '05',
    title: '05. Real-Time Shipment Tracking',
    shortDesc: 'Vehicle locations & shipment milestones',
    detail:
      'Monitor vehicle locations, shipment milestones, delivery progress, and environmental conditions through connected tracking systems.',
    dataFlow: 'Live telemetry streams update shipment status and milestone alerts.',
  },
  {
    id: 'last-mile',
    number: '06',
    title: '06. Last-Mile Delivery',
    shortDesc: 'Route planning & digital proof of delivery',
    detail:
      'Improve final-mile operations through route planning, delivery notifications, driver applications, and digital proof of delivery.',
    dataFlow: 'Digital POD and delivery confirmations close the fulfillment loop.',
  },
];

export const LOGISTICS_ECOSYSTEM_CARDS: EcosystemStage[] = [
  {
    id: 'procurement-inbound',
    stepNumber: '01',
    title: '01. Procurement & Inbound Logistics',
    description:
      'Coordinate supplier orders, delivery schedules, purchase information, and inbound shipment notifications to improve receiving operations.',
    image: procurementEcoImg,
  },
  {
    id: 'warehouse-inventory',
    stepNumber: '02',
    title: '02. Warehouse & Inventory Management',
    description:
      'Manage stock movement, barcode and RFID scanning, storage allocation, and inventory synchronization across multiple facilities.',
    image: warehouseEcoImg,
  },
  {
    id: 'order-processing',
    stepNumber: '03',
    title: '03. Order Processing & Fulfillment',
    description:
      'Connect incoming orders with inventory availability, picking workflows, packing operations, and fulfillment systems.',
    image: orderEcoImg,
  },
  {
    id: 'freight-transportation',
    stepNumber: '04',
    title: '04. Freight & Transportation Management',
    description:
      'Plan transportation routes, coordinate carriers, manage freight rates, and optimize load allocation across delivery networks.',
    image: freightEcoImg,
  },
  {
    id: 'realtime-tracking',
    stepNumber: '05',
    title: '05. Real-Time Shipment Tracking',
    description:
      'Monitor vehicle locations, shipment milestones, delivery progress, and environmental conditions through connected tracking systems.',
    image: trackingEcoImg,
  },
  {
    id: 'last-mile',
    stepNumber: '06',
    title: '06. Last-Mile Delivery',
    description:
      'Improve final-mile operations through route planning, delivery notifications, driver applications, and digital proof of delivery.',
    image: lastMileEcoImg,
  },
];

/**
 * SECTION 04: The Operational Challenges Holding Logistics Businesses Back
 */
export interface LogisticsChallengeItem {
  id: string;
  number: string;
  title: string;
  problem: string;
  impact: string;
}

export const LOGISTICS_CHALLENGES: LogisticsChallengeItem[] = [
  {
    id: 'limited-visibility',
    number: '01',
    title: 'Limited End-to-End Visibility',
    problem:
      'Logistics businesses often coordinate shipments across multiple carriers, suppliers, warehouses, and distribution partners using disconnected tracking systems.',
    impact:
      'Limited visibility makes it harder to identify delays, monitor shipment progress, and communicate accurate delivery updates to customers.',
  },
  {
    id: 'rising-costs',
    number: '02',
    title: 'Rising Transportation & Operating Costs',
    problem:
      'Fuel expenses, inefficient route planning, underutilized vehicles, and unplanned transportation requirements put pressure on logistics margins.',
    impact:
      'Poor resource utilization increases operating expenses and reduces the profitability of transportation and delivery operations.',
  },
  {
    id: 'disconnected-systems',
    number: '03',
    title: 'Disconnected Systems & Data Silos',
    problem:
      'TMS, WMS, ERP, accounting software, and carrier platforms frequently operate independently without consistent data exchange.',
    impact:
      'Teams spend additional time managing spreadsheets, reconciling records, and manually transferring information between systems.',
  },
  {
    id: 'manual-processes',
    number: '04',
    title: 'Manual Processes & Operational Errors',
    problem:
      'Manual dispatch coordination, paper-based documentation, repetitive data entry, and physical delivery records slow down daily operations.',
    impact:
      'Administrative overhead increases, documentation becomes harder to track, and resolving delivery or billing disputes takes longer.',
  },
  {
    id: 'delivery-delays',
    number: '05',
    title: 'Delivery Delays & Last-Mile Complexity',
    problem:
      'Traffic congestion, changing delivery locations, inaccurate addresses, and limited delivery windows make last-mile operations difficult to manage.',
    impact:
      'Missed delivery commitments, repeat delivery attempts, and inefficient route planning can affect customer satisfaction and operating costs.',
  },
  {
    id: 'inventory-inaccuracy',
    number: '06',
    title: 'Inventory Inaccuracy & Poor Forecasting',
    problem:
      'Delayed stock updates, inaccurate inventory records, and changing customer demand make it difficult to plan replenishment across distribution centers.',
    impact:
      'Businesses face avoidable stockouts, excess inventory, emergency replenishment, and inefficient warehouse utilization.',
  },
];

/**
 * SECTION 05: Digital Solutions That Keep Your Logistics Moving
 */
export const LOGISTICS_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'logistics-tms',
    number: '01',
    title: 'Logistics & Transportation Management Software',
    description:
      'Our logistics and transportation management software is engineered to bolster operational efficiency through AI-driven route optimization, real-time fleet tracking, automated scheduling, and seamless dispatching. Tailored for logistics providers, this solution facilitates cost-effective and data-centric decision-making aimed at optimizing supply chain performance.',
    image: tmsImg,
    imageAlt: 'Logistics and transportation management software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'fleet-management',
    number: '02',
    title: 'Fleet Management & Goods Transportation Tracking Solutions',
    description:
      'Enhance fleet performance with our sophisticated fleet management software, which provides real-time vehicle tracking, transportation monitoring, and predictive maintenance capabilities. Our fleet management solutions are designed to improve fuel efficiency, minimize downtime, and bolster driver safety, ensuring smooth logistics operations.',
    image: fleetImg,
    imageAlt: 'Fleet management and goods transportation tracking 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'supply-chain-mgmt',
    number: '03',
    title: 'Supply Chain Management Solutions',
    description:
      'Increase agility within the supply chain through our advanced supply chain management solutions, which incorporate inventory control, demand forecasting, and supplier collaboration for streamlined operations. Our technological expertise guarantees real-time visibility, optimized workflows, and data-driven decision-making, ultimately maximizing efficiency while lowering costs.',
    image: supplyChainImg,
    imageAlt: 'Supply chain management solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'warehouse-mgmt',
    number: '04',
    title: 'Warehouse Management Solutions',
    description:
      'Optimize warehouse operations with our intelligent warehouse management solutions, specifically designed to improve inventory control, maximize storage utilization, and expedite order fulfillment. Our AI-driven system provides real-time stock updates, minimizes errors, and enhances overall operational efficiency.',
    image: wmsImg,
    imageAlt: 'Warehouse management solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'vehicle-mgmt',
    number: '05',
    title: 'Vehicle Management Solutions',
    description:
      'Increase fleet performance and reduce costs through our advanced vehicle management solutions, which feature real-time diagnostics, predictive maintenance, and AI-driven driver monitoring. This system enhances safety, operational efficiency, and fuel optimization, supporting seamless and cost-effective operations for logistics and transportation providers.',
    image: trackingImg,
    imageAlt: 'Vehicle management solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'smart-inventory-mgmt',
    number: '06',
    title: 'Smart Inventory Management Solutions',
    description:
      'Improve inventory management with our AI-powered smart inventory management solutions, which are designed to achieve optimal stock levels, reduce costs, and enhance accuracy. This inventory management system supports seamless operations across warehouses and supply chains through real-time tracking and automated replenishment processes.',
    image: inventoryImg,
    imageAlt: 'Smart inventory management solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'compliance-mgmt',
    number: '07',
    title: 'Compliance Management Software',
    description:
      'Achieve regulatory compliance effortlessly through our AI-driven compliance management software, which automates tracking, documentation, and reporting activities. This solution mitigates risks, streamlines audit processes, and enhances operational efficiency, thereby enabling logistics businesses to maintain compliance while optimizing operations and alleviating administrative burdens.',
    image: complianceImg,
    imageAlt: 'Compliance management software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'order-mgmt',
    number: '08',
    title: 'Order Management Software',
    description:
      'Optimize order processing with our sophisticated order management software, which is designed to streamline workflows, enhance accuracy, and improve fulfillment speed. This AI-powered order management system ensures seamless coordination among inventory, suppliers, and customers, thereby facilitating efficient logistics operations.',
    image: orderMgmtImg,
    imageAlt: 'Order management software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-asset-tracking',
    number: '09',
    title: 'IoT-Enabled Asset Tracking',
    description:
      'Enhance asset visibility and security through our IoT-powered tracking solutions. By utilizing GPS, RFID, and cloud analytics, we enable real-time monitoring, predictive maintenance, and geofencing alerts, ensuring optimal asset utilization and seamless logistics operations.',
    image: iotAssetImg,
    imageAlt: 'IoT-enabled asset tracking 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'dispatch-delivery-mgmt',
    number: '10',
    title: 'Dispatch and Delivery Management Solutions',
    description:
      'Improve delivery efficiency with our advanced dispatch and delivery management solutions, which are designed to automate order assignments, optimize routes, and provide real-time tracking. This AI-driven system ensures seamless coordination, minimizes delays, and enhances customer satisfaction through accurate estimated time of arrivals (ETAs) and real-time notifications.',
    image: dispatchImg,
    imageAlt: 'Dispatch and delivery management solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'freight-mgmt',
    number: '11',
    title: 'Freight Management Software',
    description:
      'Streamline freight operations with our AI-driven freight management software, which enhances shipment tracking, automates documentation, and improves logistics efficiency. This solution is designed for cost-effective and seamless management, thereby enhancing visibility, reducing delays, and improving overall supply chain performance.',
    image: freightImg,
    imageAlt: 'Freight management software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'route-optimization',
    number: '12',
    title: 'Logistics Route Optimization',
    description:
      'Enhance delivery efficiency with our AI-powered logistics route optimization software, which aims to reduce costs and travel time. This solution enables faster, fuel-efficient, and data-driven route planning, ensuring seamless logistics operations and improved supply chain performance.',
    image: routeOptImg,
    imageAlt: 'Logistics route optimization 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'predictive-analytics',
    number: '13',
    title: 'Predictive Analytics Tools',
    description:
      'Leverage AI-driven predictive analytics to enhance logistics efficiency and decision-making. Our solutions provide real-time insights, demand forecasting, and risk assessment, ensuring smarter resource allocation, minimized disruptions, and cost-effective operations within seamless supply chain management.',
    image: analyticsImg,
    imageAlt: 'Predictive analytics tools 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

/**
 * SECTION 06: Bring Intelligence into Every Logistics Decision
 */
export interface LogisticsAIUseCase {
  id: string;
  number: string;
  title: string;
  problem: string;
  aiApproach: string;
  integrations: string;
  benefit: string;
}

export const LOGISTICS_AI_USE_CASES: LogisticsAIUseCase[] = [
  {
    id: 'ai-route-optimization',
    number: '01',
    title: 'AI Route Optimization',
    problem:
      'Static route planning overlooks live traffic, changing delivery windows, and vehicle load limits.',
    aiApproach:
      'Analyze traffic, delivery locations, vehicle capacity, and route restrictions to help plan efficient transportation routes and reduce unnecessary travel.',
    integrations:
      'Google Maps Platform, HERE Technologies, and live fleet GPS telemetry streams.',
    benefit:
      'More efficient transportation routes, lower fuel spend, and reduced unnecessary travel.',
  },
  {
    id: 'predictive-demand-forecasting',
    number: '02',
    title: 'Predictive Demand Forecasting',
    problem:
      'Manual forecasting struggles to account for seasonal swings and shifting customer order patterns.',
    aiApproach:
      'Analyze historical orders, seasonal trends, and market patterns to improve demand planning and inventory allocation.',
    integrations:
      'ERP order histories, warehouse stock ledgers, and e-commerce demand channels.',
    benefit:
      'Improved demand planning accuracy and balanced inventory allocation across facilities.',
  },
  {
    id: 'predictive-fleet-maintenance',
    number: '03',
    title: 'Predictive Fleet Maintenance',
    problem:
      'Unexpected vehicle breakdowns disrupt delivery schedules and increase emergency repair expenses.',
    aiApproach:
      'Use vehicle performance data and maintenance history to identify potential equipment issues and support proactive maintenance planning.',
    integrations:
      'AIS-140, OBD-II, CAN-bus telematics, and fleet maintenance schedules.',
    benefit:
      'Proactive maintenance planning, higher fleet availability, and fewer unplanned delays.',
  },
  {
    id: 'intelligent-shipment-monitoring',
    number: '04',
    title: 'Intelligent Shipment Monitoring',
    problem:
      'Exceptions and transit delays often go unnoticed until customers report missed deliveries.',
    aiApproach:
      'Analyze shipment activity and tracking information to identify potential delays, detect unusual movement patterns, and improve delivery coordination.',
    integrations:
      'Carrier tracking APIs, GPS/RFID feeds, and automated dispatch alert channels.',
    benefit:
      'Early anomaly detection and faster coordination when transit disruptions occur.',
  },
  {
    id: 'warehouse-intelligence',
    number: '05',
    title: 'Warehouse Intelligence',
    problem:
      'Suboptimal slotting and static picking paths slow down warehouse throughput and fulfillment.',
    aiApproach:
      'Use operational data to improve inventory placement, picking strategies, resource allocation, and warehouse productivity.',
    integrations:
      'WMS platforms, barcode/RFID scanners, and order fulfillment systems.',
    benefit:
      'Smarter inventory placement, faster picking workflows, and higher warehouse productivity.',
  },
  {
    id: 'ai-logistics-analytics',
    number: '06',
    title: 'AI-Powered Logistics Analytics',
    problem:
      'Fragmented operational logs make it difficult to spot bottlenecks across transportation and fulfillment.',
    aiApproach:
      'Convert transportation, inventory, and fulfillment data into actionable insights through predictive dashboards and operational reporting.',
    integrations:
      'TMS, WMS, ERP, and carrier billing data pipelines.',
    benefit:
      'Actionable operational visibility through predictive dashboards and clear reporting.',
  },
];

/**
 * SECTION 07: Technology Designed Around Your Logistics Business
 */
export const LOGISTICS_BUSINESS_DOMAINS: DomainSolutionItem[] = [
  {
    id: '3pl-4pl-providers',
    name: '3PL & 4PL Logistics Providers',
    badge: '3PL / 4PL PLATFORMS',
    solutionTitle: 'Multi-Tenant Portals, Automated Billing & Client Management',
    challenge:
      'Third-party logistics providers manage multiple customer accounts, warehouse locations, service-level agreements, and complex billing arrangements across different operations.',
    engineering:
      'We develop centralized logistics platforms with customer-specific access, automated billing workflows, inventory visibility, and self-service tracking portals.',
    bulletPoints: [
      'Multi-client account and user management.',
      'Customer-specific pricing and billing rules.',
      'Centralized inventory and shipment visibility.',
      'Automated operational reporting.',
      'Customer portals and tracking dashboards.',
    ],
  },
  {
    id: 'freight-forwarders',
    name: 'Freight Forwarders & Logistics Brokers',
    badge: 'FREIGHT BROKERAGE',
    solutionTitle: 'Connected Freight Operations & Carrier Coordination',
    challenge:
      'Freight forwarders coordinate shipments across carriers, transportation modes, customs processes, and international delivery networks. Managing these activities through disconnected systems can create delays and documentation challenges.',
    engineering:
      'We build freight management platforms that simplify shipment coordination, carrier communication, and operational documentation.',
    bulletPoints: [
      'Shipment booking and freight management.',
      'Carrier rate comparison and selection.',
      'Digital shipping documentation.',
      'Customs and compliance workflow integrations.',
      'Freight tracking and billing management.',
    ],
  },
  {
    id: 'fleet-operators',
    name: 'Transportation & Fleet Operators',
    badge: 'FLEET OPERATIONS',
    solutionTitle: 'Smarter Fleet Management & Vehicle Visibility',
    challenge:
      'Fleet operators need to manage vehicle availability, driver performance, fuel consumption, maintenance, and delivery schedules while controlling operational costs.',
    engineering:
      'We develop connected fleet management platforms that help businesses monitor vehicles and coordinate transportation activities.',
    bulletPoints: [
      'GPS-based vehicle tracking.',
      'Driver and trip management.',
      'Fuel and vehicle performance monitoring.',
      'Maintenance scheduling and alerts.',
      'Fleet analytics and operational dashboards.',
    ],
  },
  {
    id: 'warehousing-fulfillment',
    name: 'Warehousing & Fulfillment Centers',
    badge: 'WAREHOUSE & WMS',
    solutionTitle: 'Connected Warehouse Operations & Inventory Control',
    challenge:
      'High-volume warehouses manage incoming shipments, stock movement, order picking, packing, and dispatch across multiple storage locations.',
    engineering:
      'We build warehouse management solutions that improve inventory accuracy and coordinate warehouse workflows.',
    bulletPoints: [
      'Real-time inventory management.',
      'Barcode and RFID integrations.',
      'Picking, packing, and dispatch workflows.',
      'Multi-warehouse stock synchronization.',
      'Warehouse performance reporting.',
    ],
  },
  {
    id: 'ecommerce-retail-logistics',
    name: 'E-Commerce & Retail Logistics',
    badge: 'RETAIL & D2C',
    solutionTitle: 'Faster Order Fulfillment & Last-Mile Coordination',
    challenge:
      'Retailers and e-commerce businesses must coordinate high order volumes, inventory availability, shipping partners, returns, and customer delivery expectations.',
    engineering:
      'We develop integrated logistics platforms that connect e-commerce systems with fulfillment and delivery operations.',
    bulletPoints: [
      'E-commerce and marketplace integrations.',
      'Order and inventory synchronization.',
      'Shipment tracking and delivery notifications.',
      'Returns and reverse logistics management.',
      'Last-mile delivery coordination.',
    ],
  },
  {
    id: 'manufacturing-distribution',
    name: 'Manufacturing & Distribution',
    badge: 'MANUFACTURING LOGISTICS',
    solutionTitle: 'Connected Material Movement & Distribution Operations',
    challenge:
      'Manufacturers and distributors coordinate raw materials, finished goods, warehouse inventory, transportation, and delivery schedules across multiple facilities.',
    engineering:
      'We develop systems that connect manufacturing, inventory, and distribution workflows for better operational coordination.',
    bulletPoints: [
      'Inbound and outbound logistics management.',
      'Supplier and purchase order integrations.',
      'Inventory and warehouse synchronization.',
      'Distribution planning and tracking.',
      'ERP and production system integrations.',
    ],
  },
];

/**
 * SECTION 08: Bring Every Logistics System Together
 */
export interface LogisticsIntegrationCategory {
  id: string;
  category: string;
  description: string;
  systems: string[];
}

export const LOGISTICS_INTEGRATIONS: LogisticsIntegrationCategory[] = [
  {
    id: 'erp-systems',
    category: 'ERP Systems',
    description:
      'Synchronize orders, item masters, inventory ledgers, and financial workflows across enterprise ERP platforms.',
    systems: ['SAP', 'Oracle', 'NetSuite', 'Microsoft Dynamics'],
  },
  {
    id: 'crm-platforms',
    category: 'CRM Platforms',
    description:
      'Connect customer accounts, service tickets, and shipment status updates with leading CRM systems.',
    systems: ['Salesforce', 'HubSpot'],
  },
  {
    id: 'tms-wms-platforms',
    category: 'TMS & WMS Platforms',
    description:
      'Integrate transportation and warehouse management platforms for unified dispatch and fulfillment visibility.',
    systems: ['Manhattan Associates', 'Infor', 'Compatible TMS & WMS Systems'],
  },
  {
    id: 'gps-telematics',
    category: 'GPS & Telematics',
    description:
      'Ingest real-time vehicle location, diagnostics, and driver behavior telemetry directly from fleet hardware.',
    systems: ['AIS-140', 'OBD-II', 'CAN bus', 'GPS Tracking Devices'],
  },
  {
    id: 'iot-devices',
    category: 'IoT Devices',
    description:
      'Monitor warehouse assets, cold-chain conditions, and equipment status through connected IoT sensors.',
    systems: ['RFID Scanners', 'Temperature Sensors', 'Vehicle Tracking Devices', 'Connected Warehouse Equipment'],
  },
  {
    id: 'maps-routing',
    category: 'Maps & Routing',
    description:
      'Power route planning, geocoding, ETA calculation, and fleet navigation with enterprise mapping APIs.',
    systems: ['Google Maps Platform', 'HERE Technologies'],
  },
  {
    id: 'ecommerce-platforms',
    category: 'E-Commerce Platforms',
    description:
      'Sync online store orders, inventory availability, and fulfillment milestones automatically.',
    systems: ['Shopify', 'Magento / Adobe Commerce', 'WooCommerce'],
  },
  {
    id: 'carrier-shipping-apis',
    category: 'Carrier & Shipping APIs',
    description:
      'Automate label generation, carrier booking, manifest exchange, and live shipment tracking.',
    systems: ['FedEx', 'DHL', 'Blue Dart', 'Supported Carrier Integrations'],
  },
];

/**
 * SECTION 09: Engineering Better Outcomes for Logistics Businesses
 */
export const LOGISTICS_PARTNER_CAPABILITIES: PartnerCapabilityRow[] = [
  {
    number: '01',
    title: 'Custom Development',
    description:
      'We develop logistics applications around your business workflows, transportation models, carrier agreements, and operational requirements.',
    highlight: 'Workflows, Carrier Agreements & Models',
  },
  {
    number: '02',
    title: 'Scalable Architecture',
    description:
      'Build cloud-ready systems designed to handle growing shipment volumes, connected devices, multiple facilities, and increasing transaction activity.',
    highlight: 'Cloud-Ready Multi-Facility Scale',
  },
  {
    number: '03',
    title: 'Seamless Integration',
    description:
      'Connect logistics applications with ERP, CRM, TMS, WMS, GPS, telematics, and third-party carrier systems through reliable integration architecture.',
    highlight: 'ERP, CRM, TMS, WMS & Carrier APIs',
  },
  {
    number: '04',
    title: 'Security-Focused Engineering',
    description:
      'Protect business information through role-based access, authentication, encryption, secure API design, and activity monitoring.',
    highlight: 'RBAC, Encryption & Audit Monitoring',
  },
  {
    number: '05',
    title: 'Ongoing Support & Optimization',
    description:
      'Maintain and improve your logistics platforms through technical support, performance monitoring, integration maintenance, and continuous enhancements.',
    highlight: 'Continuous Monitoring & Enhancements',
  },
];

/**
 * SECTION 10: From Business Requirements to Successful Deployment
 */
export const LOGISTICS_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'log-discovery-strategy',
    stepNumber: 1,
    title: '01. Discovery and Strategy',
    description:
      'We assess logistics requirements, analyze prevailing trends, and devise customized software strategies that align with your organizational objectives.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'log-design-prototyping',
    stepNumber: 2,
    title: '02. Design and Prototyping',
    description:
      'Our team of experts designs intuitive and user-friendly interfaces, ensuring streamlined navigation and an enriched user experience in logistics management.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'log-development-integration',
    stepNumber: 3,
    title: '03. Development and Integration',
    description:
      'Employing advanced technologies, we develop scalable, cloud-based logistics solutions featuring real-time tracking, automated workflows, and AI-driven optimizations.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'log-testing-qa',
    stepNumber: 4,
    title: '04. Testing and Quality Assurance',
    description:
      'We conduct comprehensive performance, security, and usability testing to ensure the delivery of an impeccable logistics management system that enhances operational efficiency.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'log-deployment-launch',
    stepNumber: 5,
    title: '05. Deployment and Launch',
    description:
      'We facilitate the seamless integration of logistics software, enabling smooth adoption within existing supply chain frameworks to ensure uninterrupted operations.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'log-ongoing-support',
    stepNumber: 6,
    title: '06. Ongoing Support and Maintenance',
    description:
      'We provide 24/7 assistance, alongside regular updates and enhancements, to maintain the optimization, security, and readiness of your logistics software within the industry.',
  },
];

/**
 * SECTION 11: Turn Operational Complexity into Business Efficiency
 */
export const LOGISTICS_OUTCOMES: OutcomeItem[] = [
  {
    id: 'faster-deliveries-ontime',
    number: '01',
    title: '01. Faster Deliveries & Improved On-Time Performance',
    description:
      'Optimize delivery planning, coordinate dispatch operations, and use real-time tracking to improve delivery visibility and support service-level commitments.',
    image: automateImg,
    imageAlt: 'Faster deliveries and improved on-time performance 3D illustration',
  },
  {
    id: 'cost-control-fleet-utilization',
    number: '02',
    title: '02. Better Cost Control & Fleet Utilization',
    description:
      'Monitor vehicle performance, plan efficient routes, improve load utilization, and identify opportunities to reduce avoidable transportation expenses.',
    image: scaleLimitsImg,
    imageAlt: 'Better cost control and fleet utilization 3D illustration',
  },
  {
    id: 'end-to-end-visibility',
    number: '03',
    title: '03. End-to-End Operational Visibility',
    description:
      'Give dispatchers, warehouse managers, logistics partners, and customers access to relevant shipment, inventory, and delivery information.',
    image: seamlessExpImg,
    imageAlt: 'End-to-end operational visibility 3D illustration',
  },
  {
    id: 'data-driven-decisions',
    number: '04',
    title: '04. Data-Driven Business Decisions',
    description:
      'Use centralized dashboards, operational reports, and predictive analytics to identify inefficiencies and make informed logistics decisions.',
    image: smarterDecisionsImg,
    imageAlt: 'Data-driven logistics business decisions 3D illustration',
  },
];

export const LOGISTICS_SOLUTIONS_FOR_BUSINESS: SolutionCardItem[] = [
  {
    id: 'sol-tms',
    number: '01',
    title: 'Transportation Management Systems',
    description: 'Centralized load consolidation, dynamic dispatch, carrier rate benchmarking, and transit billing.',
  },
  {
    id: 'sol-wms',
    number: '02',
    title: 'Warehouse Management Systems',
    description: 'Barcode/RFID automated pick-pack-ship operations, dock scheduling, and multi-site balancing.',
  },
  {
    id: 'sol-fleet',
    number: '03',
    title: 'Fleet & Telematics Platforms',
    description: 'Continuous GPS telemetry, fuel monitoring, driver safety scoring, and predictive servicing alerts.',
  },
  {
    id: 'sol-lastmile',
    number: '04',
    title: 'Last-Mile Delivery Portals',
    description: 'Dynamic route sequencing, contactless ePOD, live customer tracking links, and instant proof capture.',
  },
  {
    id: 'sol-supplychain',
    number: '05',
    title: 'Supply Chain Control Towers',
    description: 'Unified cross-network operational visibility across suppliers, freight carriers, and regional hubs.',
  },
  {
    id: 'sol-freight',
    number: '06',
    title: 'Freight Audit & Compliance Suites',
    description: 'Automated freight invoicing, custom rate rule checks, e-way bills, and automated EDI 204/214 sync.',
  },
];

/**
 * SECTION 14: Everything You Need to Know About Logistics Software
 */
export const LOGISTICS_FAQS: FAQItemData[] = [
  {
    id: 'log-faq-1',
    question: 'What is logistics management software, and why do businesses need custom development?',
    answer:
      'Logistics management software helps businesses coordinate transportation, warehousing, inventory, shipments, and delivery operations. Custom development is useful when standard platforms cannot fully support your operational workflows, business rules, system integrations, or reporting requirements.',
    isApproved: true,
  },
  {
    id: 'log-faq-2',
    question: 'What types of logistics software can Webkorps develop?',
    answer:
      'We develop custom Transportation Management Systems (TMS), Warehouse Management Systems (WMS), fleet management applications, shipment tracking portals, freight management platforms, last-mile delivery applications, and supply chain visibility solutions.',
    isApproved: true,
  },
  {
    id: 'log-faq-3',
    question: 'Can you build a custom Transportation Management System?',
    answer:
      'Yes. We can develop custom TMS platforms with route planning, load management, carrier coordination, freight rate management, dispatch workflows, shipment tracking, and transportation reporting based on your business requirements.',
    isApproved: true,
  },
  {
    id: 'log-faq-4',
    question: 'How does logistics software provide real-time shipment tracking?',
    answer:
      'Logistics platforms can collect location information from GPS devices, mobile applications, telematics systems, and supported tracking APIs. This data can be used to display shipment locations, estimate arrival times, monitor delivery milestones, and generate automated notifications.',
    isApproved: true,
  },
  {
    id: 'log-faq-5',
    question: 'How can artificial intelligence improve logistics operations?',
    answer:
      'AI can support route optimization, demand forecasting, predictive maintenance, warehouse planning, and shipment monitoring. These capabilities help logistics teams identify patterns, anticipate operational challenges, and make better-informed decisions.',
    isApproved: true,
  },
  {
    id: 'log-faq-6',
    question: 'Can custom logistics software integrate with existing ERP and WMS platforms?',
    answer:
      'Yes. We can integrate logistics applications with compatible enterprise systems such as SAP, Oracle NetSuite, Microsoft Dynamics, Manhattan Associates, and Infor through APIs, middleware, and supported EDI workflows.',
    isApproved: true,
  },
  {
    id: 'log-faq-7',
    question: 'Can you develop mobile applications for drivers and delivery teams?',
    answer:
      'Yes. We develop mobile applications for drivers, warehouse employees, and delivery agents. Depending on project requirements, features can include GPS navigation, offline data access, barcode scanning, delivery confirmation, photo capture, OTP verification, and digital signatures.',
    isApproved: true,
  },
  {
    id: 'log-faq-8',
    question: 'Can you modernize an existing logistics platform?',
    answer:
      'Yes. We can help modernize legacy logistics applications through architecture improvements, API development, system integrations, cloud migration, and modern web or mobile interfaces. Migration can be planned incrementally to reduce disruption to ongoing operations.',
    isApproved: true,
  },
  {
    id: 'log-faq-9',
    question: 'How do you approach security for logistics software?',
    answer:
      "We implement security measures based on the application's requirements, including encryption, role-based access control, secure authentication, API protection, audit logging, and infrastructure monitoring. Applicable compliance requirements are assessed according to the operating environment and project scope.",
    isApproved: true,
  },
  {
    id: 'log-faq-10',
    question: 'How long does it take to develop custom logistics software?',
    answer:
      "Timelines depend on the platform's complexity, features, integrations, and deployment requirements. A focused MVP may take a few weeks to a few months, while comprehensive enterprise platforms involving multiple systems and facilities generally require a longer development cycle. We establish a realistic timeline after technical discovery.",
    isApproved: true,
  },
];
