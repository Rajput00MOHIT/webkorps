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
 * SECTION 02: What a Day on the Road Can Tell You
 */
export const LOGISTICS_STATS_DATA = {
  featured: {
    badge: 'FLEET UTILIZATION',
    value: '20%',
    label: 'Empty Miles',
    description:
      'Trucks travel 200 of 1,000 miles without a load. Look for return freight along those routes.',
    source: 'Illustrative example • Webkorps',
  },
  secondary: [
    {
      badge: 'SERVICE',
      value: '92%',
      label: 'On-Time Deliveries',
      description:
        'Drivers reach 92 of 100 stops within the promised window. Review the eight missed stops by route.',
      source: 'Illustrative example • Webkorps',
    },
    {
      badge: 'LOADING',
      value: '45 min',
      label: 'Dock Wait',
      description:
        'A truck checks in at 9 a.m. and starts unloading at 9:45. Compare that wait with the booked slot.',
      source: 'Illustrative example • Webkorps',
    },
    {
      badge: 'DELIVERY',
      value: '4%',
      label: 'Repeat Visits',
      description:
        'Four of 100 stops require a second trip. Check whether a gate code or delivery instruction was missing.',
      source: 'Illustrative example • Webkorps',
    },
  ],
};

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
    id: 'empty-miles',
    metric: '20%',
    title: 'Empty Miles',
    description:
      'Trucks travel 200 of 1,000 miles without a load. Look for return freight along those routes.',
    source: 'Illustrative example • Webkorps',
    year: '2026',
    region: 'Global',
  },
  {
    id: 'on-time-deliveries',
    metric: '92%',
    title: 'On-Time Deliveries',
    description:
      'Drivers reach 92 of 100 stops within the promised window. Review the eight missed stops by route.',
    source: 'Illustrative example • Webkorps',
    year: '2026',
    region: 'Global',
  },
  {
    id: 'dock-wait',
    metric: '45 min',
    title: 'Dock Wait',
    description:
      'A truck checks in at 9 a.m. and starts unloading at 9:45. Compare that wait with the booked slot.',
    source: 'Illustrative example • Webkorps',
    year: '2026',
    region: 'Global',
  },
  {
    id: 'repeat-visits',
    metric: '4%',
    title: 'Repeat Visits',
    description:
      'Four of 100 stops require a second trip. Check whether a gate code or delivery instruction was missing.',
    source: 'Illustrative example • Webkorps',
    year: '2026',
    region: 'Global',
  },
];

/**
 * SECTION 03: From Procurement to Proof of Delivery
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
    id: 'inbound-logistics',
    number: '01',
    title: 'Inbound Logistics',
    shortDesc: 'Supplier notices & receiving slots',
    detail:
      'Match supplier notices to purchase orders and reserve a receiving slot before the truck arrives.',
    dataFlow: 'Supplier notices sync with receiving dock schedules.',
  },
  {
    id: 'warehouse-management',
    number: '02',
    title: 'Warehouse Management',
    shortDesc: 'Stock scanning & allocation',
    detail:
      'Scan goods into a location and make only accepted stock available for allocation.',
    dataFlow: 'Accepted stock updates across warehouse locations.',
  },
  {
    id: 'order-fulfillment',
    number: '03',
    title: 'Order Fulfillment',
    shortDesc: 'Destination grouping & cutoffs',
    detail:
      'Group compatible orders by destination and dispatch deadline before picking starts.',
    dataFlow: 'Grouped pick lists feed directly into dispatch.',
  },
  {
    id: 'freight-planning',
    number: '04',
    title: 'Freight Planning',
    shortDesc: 'Carrier rates & vehicle capacity',
    detail:
      'Compare carrier rates, vehicle capacity and service windows for each load.',
    dataFlow: 'Load assignments sync with carrier manifests.',
  },
  {
    id: 'shipment-tracking',
    number: '05',
    title: 'Shipment Tracking',
    shortDesc: 'Driver check-ins & arrival estimates',
    detail:
      'Update arrival estimates from driver check-ins and traffic conditions. Flag the next stop at risk.',
    dataFlow: 'Live ETAs update dispatchers and customer portals.',
  },
  {
    id: 'last-mile-delivery',
    number: '06',
    title: 'Last-Mile Delivery',
    shortDesc: 'Digital proof of delivery & billing',
    detail:
      'Capture signatures, photos or refusal reasons and send the result to billing.',
    dataFlow: 'Signed proof of delivery closes the billing loop.',
  },
];

export const LOGISTICS_ECOSYSTEM_CARDS: EcosystemStage[] = [
  {
    id: 'inbound-logistics',
    stepNumber: '01',
    title: '01. Inbound Logistics',
    description:
      'Match supplier notices to purchase orders and reserve a receiving slot before the truck arrives.',
    image: procurementEcoImg,
  },
  {
    id: 'warehouse-management',
    stepNumber: '02',
    title: '02. Warehouse Management',
    description:
      'Scan goods into a location and make only accepted stock available for allocation.',
    image: warehouseEcoImg,
  },
  {
    id: 'order-fulfillment',
    stepNumber: '03',
    title: '03. Order Fulfillment',
    description:
      'Group compatible orders by destination and dispatch deadline before picking starts.',
    image: orderEcoImg,
  },
  {
    id: 'freight-planning',
    stepNumber: '04',
    title: '04. Freight Planning',
    description:
      'Compare carrier rates, vehicle capacity and service windows for each load.',
    image: freightEcoImg,
  },
  {
    id: 'shipment-tracking',
    stepNumber: '05',
    title: '05. Shipment Tracking',
    description:
      'Update arrival estimates from driver check-ins and traffic conditions. Flag the next stop at risk.',
    image: trackingEcoImg,
  },
  {
    id: 'last-mile-delivery',
    stepNumber: '06',
    title: '06. Last-Mile Delivery',
    description:
      'Capture signatures, photos or refusal reasons and send the result to billing.',
    image: lastMileEcoImg,
  },
];

/**
 * SECTION 04: Where Logistics Teams Lose Time and Margin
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
    id: 'shipment-visibility',
    number: '01',
    title: 'Shipment Visibility',
    problem: 'Carrier updates arrive in different formats.',
    impact: 'Customer service has to call dispatch for an accurate ETA.',
  },
  {
    id: 'empty-return-trips',
    number: '02',
    title: 'Empty Return Trips',
    problem: 'Outbound and return loads are planned separately.',
    impact: 'Vehicles travel paid miles in only one direction.',
  },
  {
    id: 'disconnected-systems',
    number: '03',
    title: 'Disconnected Systems',
    problem: 'The warehouse changes a pallet count after dispatch receives the manifest.',
    impact: 'Planners may assign the wrong vehicle.',
  },
  {
    id: 'paper-delivery-records',
    number: '04',
    title: 'Paper Delivery Records',
    problem: 'Signed receipts arrive days after delivery.',
    impact: 'Billing waits for proof and disputes stay open.',
  },
  {
    id: 'missed-delivery-windows',
    number: '05',
    title: 'Missed Delivery Windows',
    problem: 'Routes overlook site access and unloading time.',
    impact: 'One late arrival pushes later stops off schedule.',
  },
  {
    id: 'inventory-shortfalls',
    number: '06',
    title: 'Inventory Shortfalls',
    problem: "Planning uses yesterday's stock figures.",
    impact: 'Trucks wait for orders that cannot be filled.',
  },
];

/**
 * SECTION 05: Logistics Software Built Around Your Network
 */
export const LOGISTICS_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'logistics-transportation-management-software',
    number: '01',
    title: 'Logistics & Transportation Management Software',
    description:
      'Our logistics and transportation management software is engineered to bolster operational efficiency through AI-driven route optimization, real-time fleet tracking, automated scheduling, and seamless dispatching. Tailored for logistics providers, this solution facilitates cost-effective and data-centric decision-making aimed at optimizing supply chain performance.',
    image: tmsImg,
    imageAlt: 'Logistics & Transportation Management Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'fleet-management-goods-transportation',
    number: '02',
    title: 'Fleet Management & Goods Transportation Tracking Solutions',
    description:
      'Enhance fleet performance with our sophisticated fleet management software, which provides real-time vehicle tracking, transportation monitoring, and predictive maintenance capabilities. Our fleet management solutions are designed to improve fuel efficiency, minimize downtime, and bolster driver safety, ensuring smooth logistics operations.',
    image: fleetImg,
    imageAlt: 'Fleet Management & Goods Transportation Tracking Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'supply-chain-management-solutions',
    number: '03',
    title: 'Supply Chain Management Solutions',
    description:
      'Increase agility within the supply chain through our advanced supply chain management solutions, which incorporate inventory control, demand forecasting, and supplier collaboration for streamlined operations. Our technological expertise guarantees real-time visibility, optimized workflows, and data-driven decision-making, ultimately maximizing efficiency while lowering costs.',
    image: supplyChainImg,
    imageAlt: 'Supply Chain Management Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'warehouse-management-solutions',
    number: '04',
    title: 'Warehouse Management Solutions',
    description:
      'Optimize warehouse operations with our intelligent warehouse management solutions, specifically designed to improve inventory control, maximize storage utilization, and expedite order fulfillment. Our AI-driven system provides real-time stock updates, minimizes errors, and enhances overall operational efficiency.',
    image: wmsImg,
    imageAlt: 'Warehouse Management Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'vehicle-management-solutions',
    number: '05',
    title: 'Vehicle Management Solutions',
    description:
      'Increase fleet performance and reduce costs through our advanced vehicle management solutions, which feature real-time diagnostics, predictive maintenance, and AI-driven driver monitoring. This system enhances safety, operational efficiency, and fuel optimization, supporting seamless and cost-effective operations for logistics and transportation providers.',
    image: trackingImg,
    imageAlt: 'Vehicle Management Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'smart-inventory-management-solutions',
    number: '06',
    title: 'Smart Inventory Management Solutions',
    description:
      'Improve inventory management with our AI-powered smart inventory management solutions, which are designed to achieve optimal stock levels, reduce costs, and enhance accuracy. This inventory management system supports seamless operations across warehouses and supply chains through real-time tracking and automated replenishment processes.',
    image: inventoryImg,
    imageAlt: 'Smart Inventory Management Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'compliance-management-software',
    number: '07',
    title: 'Compliance Management Software',
    description:
      'Achieve regulatory compliance effortlessly through our AI-driven compliance management software, which automates tracking, documentation, and reporting activities. This solution mitigates risks, streamlines audit processes, and enhances operational efficiency, thereby enabling logistics businesses to maintain compliance while optimizing operations and alleviating administrative burdens.',
    image: complianceImg,
    imageAlt: 'Compliance Management Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'order-management-software',
    number: '08',
    title: 'Order Management Software',
    description:
      'Optimize order processing with our sophisticated order management software, which is designed to streamline workflows, enhance accuracy, and improve fulfillment speed. This AI-powered order management system ensures seamless coordination among inventory, suppliers, and customers, thereby facilitating efficient logistics operations.',
    image: orderMgmtImg,
    imageAlt: 'Order Management Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'iot-enabled-asset-tracking',
    number: '09',
    title: 'IoT-Enabled Asset Tracking',
    description:
      'Enhance asset visibility and security through our IoT-powered tracking solutions. By utilizing GPS, RFID, and cloud analytics, we enable real-time monitoring, predictive maintenance, and geofencing alerts, ensuring optimal asset utilization and seamless logistics operations.',
    image: iotAssetImg,
    imageAlt: 'IoT-Enabled Asset Tracking 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'dispatch-delivery-management-solutions',
    number: '10',
    title: 'Dispatch and Delivery Management Solutions',
    description:
      'Improve delivery efficiency with our advanced dispatch and delivery management solutions, which are designed to automate order assignments, optimize routes, and provide real-time tracking. This AI-driven system ensures seamless coordination, minimizes delays, and enhances customer satisfaction through accurate estimated time of arrivals (ETAs) and real-time notifications.',
    image: dispatchImg,
    imageAlt: 'Dispatch and Delivery Management Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'freight-management-software',
    number: '11',
    title: 'Freight Management Software',
    description:
      'Streamline freight operations with our AI-driven freight management software, which enhances shipment tracking, automates documentation, and improves logistics efficiency. This solution is designed for cost-effective and seamless management, thereby enhancing visibility, reducing delays, and improving overall supply chain performance.',
    image: freightImg,
    imageAlt: 'Freight Management Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'logistics-route-optimization',
    number: '12',
    title: 'Logistics Route Optimization',
    description:
      'Enhance delivery efficiency with our AI-powered logistics route optimization software, which aims to reduce costs and travel time. This solution enables faster, fuel-efficient, and data-driven route planning, ensuring seamless logistics operations and improved supply chain performance.',
    image: routeOptImg,
    imageAlt: 'Logistics Route Optimization 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'predictive-analytics-tools',
    number: '13',
    title: 'Predictive Analytics Tools',
    description:
      'Leverage AI-driven predictive analytics to enhance logistics efficiency and decision-making. Our solutions provide real-time insights, demand forecasting, and risk assessment, ensuring smarter resource allocation, minimized disruptions, and cost-effective operations within seamless supply chain management.',
    image: analyticsImg,
    imageAlt: 'Predictive Analytics Tools 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
];

/**
 * SECTION 06: AI for Dispatch and Supply Chain Planning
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
    id: 'route-planning',
    number: '01',
    title: 'Route Planning',
    problem: 'A road closure puts several stops at risk.',
    aiApproach:
      'Rank alternative stop sequences that respect vehicle and delivery restrictions.',
    integrations: 'Traffic, GPS and time windows',
    benefit: 'Preserve delivery windows with minimal route disruption.',
  },
  {
    id: 'demand-forecasting',
    number: '02',
    title: 'Demand Forecasting',
    problem: 'Regional orders rise ahead of holidays.',
    aiApproach: 'Estimate volume by depot and date, with a range for staffing decisions.',
    integrations: 'Sales history and promotions',
    benefit: 'Align depot staffing and fleet capacity ahead of seasonal peaks.',
  },
  {
    id: 'fleet-maintenance',
    number: '03',
    title: 'Fleet Maintenance',
    problem: 'A vehicle fails during a loaded trip.',
    aiApproach:
      'Flag unusual sensor readings for inspection before the next assignment.',
    integrations: 'Mileage, service history and fault codes',
    benefit: 'Catch equipment issues before they disrupt active routes.',
  },
  {
    id: 'shipment-monitoring',
    number: '04',
    title: 'Shipment Monitoring',
    problem: 'A late inbound truck threatens a connection.',
    aiApproach:
      'Predict the missed handoff and show dispatch the available alternatives.',
    integrations: 'Scan history and carrier schedules',
    benefit: 'Re-route connecting freight before missed handoffs cascade.',
  },
  {
    id: 'warehouse-planning',
    number: '05',
    title: 'Warehouse Planning',
    problem: 'Picking queues build near dispatch cutoff.',
    aiApproach: 'Predict which waves need extra capacity from current order mix.',
    integrations: 'WMS tasks and departure times',
    benefit: 'Balance wave capacity to meet carrier departure cutoffs.',
  },
  {
    id: 'cost-analysis',
    number: '06',
    title: 'Cost Analysis',
    problem: 'A profitable lane starts losing money.',
    aiApproach:
      'Identify changes in wait time, fuel use and empty miles behind the increase.',
    integrations: 'Fuel, trip and invoice records',
    benefit: 'Pinpoint lane cost drivers for faster margin recovery.',
  },
];

/**
 * SECTION 07: Software for Every Logistics Business Model
 */
export const LOGISTICS_BUSINESS_DOMAINS: DomainSolutionItem[] = [
  {
    id: '3pl-4pl-providers',
    name: '3PL & 4PL Providers',
    badge: '3PL & 4PL PROVIDERS',
    solutionTitle: 'Client Portals and Contract Billing',
    challenge: 'Clients use different service terms and fee schedules.',
    engineering: 'We connect each billable event to the correct contract and client portal.',
    bulletPoints: [
      'Separate client access',
      'Capture storage days',
      'Apply handling rates',
      'Track service targets',
      'Explain invoice adjustments',
    ],
  },
  {
    id: 'freight-forwarders-brokers',
    name: 'Freight Forwarders & Brokers',
    badge: 'FREIGHT FORWARDERS & BROKERS',
    solutionTitle: 'Carrier Booking and Documentation',
    challenge: 'A schedule change affects several carriers and customs documents.',
    engineering: 'We connect each transport leg to one shipment file.',
    bulletPoints: [
      'Compare rates',
      'Reserve space',
      'Record customs status',
      'Track transfers',
      'Match carrier invoices',
    ],
  },
  {
    id: 'fleet-operators',
    name: 'Fleet Operators',
    badge: 'FLEET OPERATORS',
    solutionTitle: 'Vehicle Planning and Driver Coordination',
    challenge: 'A breakdown leaves dispatch with a load and a shrinking delivery window.',
    engineering: 'We show available vehicles and routes that can absorb the affected stops.',
    bulletPoints: [
      'Check capacity',
      'Verify driver availability',
      'Reassign stops',
      'Notify customers',
      'Collect proof of delivery',
    ],
  },
  {
    id: 'fulfillment-centers',
    name: 'Fulfillment Centers',
    badge: 'FULFILLMENT CENTERS',
    solutionTitle: 'Warehouse and Dispatch Coordination',
    challenge: 'Packing teams finish orders after the carrier has left.',
    engineering: 'We prioritize pick waves by cutoff and show dispatch which pallets are ready.',
    bulletPoints: [
      'Book docks',
      'Assign waves',
      'Verify cartons',
      'Stage by route',
      'Confirm loading',
    ],
  },
  {
    id: 'retail-logistics',
    name: 'Retail Logistics',
    badge: 'RETAIL LOGISTICS',
    solutionTitle: 'Home Delivery and Returns',
    challenge: 'A customer changes the delivery date after dispatch.',
    engineering: 'We connect order changes to route planning and customer notifications.',
    bulletPoints: [
      'Offer slots',
      'Update ETAs',
      'Capture delivery notes',
      'Schedule returns',
      'Track refunds',
    ],
  },
  {
    id: 'manufacturers-distributors',
    name: 'Manufacturers & Distributors',
    badge: 'MANUFACTURERS & DISTRIBUTORS',
    solutionTitle: 'Inbound Supply and Plant Distribution',
    challenge: 'A delayed component threatens the production plan.',
    engineering:
      'We link inbound shipments to material requirements and finished goods orders.',
    bulletPoints: [
      'Track suppliers',
      'Monitor shortages',
      'Schedule transfers',
      'Reserve vehicles',
      'Update distributors',
    ],
  },
];

/**
 * SECTION 08: Connect Your Logistics Systems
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
    category: 'ERP systems',
    description: 'How shipment details and tracking updates move between systems.',
    systems: ['SAP', 'Oracle', 'NetSuite'],
  },
  {
    id: 'crm-platforms',
    category: 'CRM platforms',
    description: 'Customer accounts and delivery updates synchronized with CRM.',
    systems: ['Salesforce', 'HubSpot'],
  },
  {
    id: 'tms-wms',
    category: 'TMS and WMS',
    description: 'Unified dispatch, yard, and warehouse execution workflows.',
    systems: ['Manhattan', 'Infor'],
  },
  {
    id: 'gps-telematics',
    category: 'GPS and telematics',
    description: 'Live vehicle location, diagnostics, and route adherence.',
    systems: ['AIS-140', 'OBD-II', 'CAN'],
  },
  {
    id: 'iot-sensors',
    category: 'IoT sensors',
    description: 'Continuous cold-chain and container condition monitoring.',
    systems: ['Cold chain', 'RFID'],
  },
  {
    id: 'mapping',
    category: 'Mapping',
    description: 'Routing, geocoding, and live traffic ETA calculation.',
    systems: ['Google Maps', 'HERE'],
  },
  {
    id: 'online-stores',
    category: 'Online stores',
    description: 'Real-time order import and fulfillment status sync.',
    systems: ['Shopify', 'Magento'],
  },
  {
    id: 'carrier-apis',
    category: 'Carrier APIs',
    description: 'Automated labels, manifests, and multi-carrier tracking.',
    systems: ['FedEx', 'DHL', 'BlueDart'],
  },
];

/**
 * SECTION 09: Why Webkorps is Your Trusted Partner for Innovative Logistics Software Development Solutions
 */
export const LOGISTICS_PARTNER_CAPABILITIES: PartnerCapabilityRow[] = [
  {
    number: '01',
    title: 'Industry Expertise',
    description:
      'Extensive experience in developing tailored logistics software solutions for efficient supply chain management.',
  },
  {
    number: '02',
    title: 'End-to-End Solutions',
    description:
      'Comprehensive logistics software development, covering aspects from fleet management to warehouse automation.',
  },
  {
    number: '03',
    title: 'Cutting-Edge Technology',
    description:
      'Integration of AI, IoT, and blockchain technologies to heighten operational efficiency, tracking, and security.',
  },
  {
    number: '04',
    title: 'Customizable & Scalable Solutions',
    description:
      'Our logistics solutions are designed to adapt to your evolving logistics requirements and grow alongside your business.',
  },
  {
    number: '05',
    title: 'Real-Time Tracking & Visibility',
    description:
      'Optimize fleet and inventory management using advanced data analytics and GPS tracking systems.',
  },
  {
    number: '06',
    title: 'Seamless System Integration',
    description:
      'Our logistics solutions can integrate with existing ERP, CRM, and third-party logistics providers to ensure smooth operations.',
  },
  {
    number: '07',
    title: 'Faster Deliveries & Route Optimization',
    description:
      'Our AI-driven route planning software guarantees timely deliveries with minimal disruptions.',
  },
  {
    number: '08',
    title: 'Regulatory Compliance & Security',
    description:
      'Assurance of adherence to global logistics regulations through secure and compliant software deployment.',
  },
  {
    number: '09',
    title: 'Cloud-Based & On-Premise Solutions',
    description:
      'Options available to align with your operational preferences and requirements.',
  },
  {
    number: '10',
    title: 'Cost Optimization & Efficiency',
    description:
      'Automate workflows, reduce manual efforts, and minimize operational costs.',
  },
];

/**
 * SECTION 10: Our End-to-End Logistics Software Development Process for Seamless Operations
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
 * SECTION 11: How Connected Logistics Operations Perform
 */
export const LOGISTICS_OUTCOMES: OutcomeItem[] = [
  {
    id: 'on-time-delivery',
    number: '01',
    title: '01. On-Time Delivery',
    description:
      'Compare promised windows with signed delivery times and group exceptions by cause.',
    image: automateImg,
    imageAlt: 'On-time delivery tracking 3D illustration',
  },
  {
    id: 'fleet-utilization',
    number: '02',
    title: '02. Fleet Utilization',
    description:
      'Compare loaded miles with total miles and check whether return freight covers its cost.',
    image: scaleLimitsImg,
    imageAlt: 'Fleet utilization tracking 3D illustration',
  },
  {
    id: 'shipment-visibility',
    number: '03',
    title: '03. Shipment Visibility',
    description:
      'Measure how many active loads have a recent status update and a credible arrival estimate.',
    image: seamlessExpImg,
    imageAlt: 'Shipment visibility 3D illustration',
  },
  {
    id: 'faster-decisions',
    number: '04',
    title: '04. Faster Decisions',
    description:
      'Track the time between a delay alert and a confirmed change to the route.',
    image: smarterDecisionsImg,
    imageAlt: 'Faster logistics decisions 3D illustration',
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
 * SECTION 14: Everything You Need to Know: Logistics Software Development FAQs
 */
export const LOGISTICS_FAQS: FAQItemData[] = [
  {
    id: 'log-faq-1',
    question: 'What is AI-powered logistics software, and how can it benefit my business?',
    answer:
      'AI-powered logistics software optimizes supply chain operations by integrating advanced technologies like machine learning, predictive analytics, and real-time tracking. It enhances efficiency, reduces costs, improves route optimization, and enables data-driven decision-making.',
    isApproved: true,
  },
  {
    id: 'log-faq-2',
    question: 'How does AI improve fleet management and transportation tracking?',
    answer:
      'AI enhances fleet management and goods transportation tracking by optimizing routes, reducing fuel consumption, monitoring driver behavior, and enabling predictive maintenance to prevent breakdowns.',
    isApproved: true,
  },
  {
    id: 'log-faq-3',
    question: 'Why should I choose custom logistics software over off-the-shelf solutions?',
    answer:
      'Custom logistics and transportation software is tailored to your specific business needs, ensuring seamless integration, scalability, and advanced AI-driven features that improve efficiency and customer satisfaction.',
    isApproved: true,
  },
  {
    id: 'log-faq-4',
    question: 'How does AI improve last-mile delivery in logistics?',
    answer:
      'AI-driven route optimization software minimizes delivery delays, suggests the fastest routes, and adapts to real-time traffic conditions, ensuring timely and cost-effective last-mile deliveries.',
    isApproved: true,
  },
  {
    id: 'log-faq-5',
    question: 'Is cloud-based logistics software better than on-premise solutions?',
    answer:
      'Cloud-based logistics and supply chain management software offers better scalability, real-time data access, enhanced security, and lower infrastructure costs compared to on-premise systems.',
    isApproved: true,
  },
  {
    id: 'log-faq-6',
    question: 'How does AI contribute to compliance management in logistics?',
    answer:
      'AI automates regulatory compliance checks, monitors industry standards, and ensures adherence to legal requirements, reducing the risk of penalties and operational disruptions.',
    isApproved: true,
  },
];
