import type { StaticImageData } from 'next/image';

// Retail 3D Ecosystem Assets
import storefrontImg from '../../assets/industries/retail/ecosystem/Omnichannel Storefront.png';
import catalogSearchImg from '../../assets/industries/retail/ecosystem/AI Smart Catalog Search.png';
import checkoutImg from '../../assets/industries/retail/ecosystem/Frictionless Checkout & Payments.png';
import fulfillmentImg from '../../assets/industries/retail/ecosystem/Multi-Hub Inventory Fulfillment.png';
import lastMileImg from '../../assets/industries/retail/ecosystem/Last-Mile Delivery & Dispatch.png';
import cartImg from '../../assets/industries/logistics/ecosystem_cart.png';
import retailHeroImg from '../../assets/industries/hero-visuals/Retail ecom.png';

import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export { storefrontImg, catalogSearchImg, checkoutImg, fulfillmentImg, lastMileImg, cartImg, retailHeroImg };

/**
 * 1. Market Intelligence & Statistics
 */
export const RETAIL_STATS = {
  featured: {
    badge: 'Product discovery',
    value: '25%',
    label: 'Search to Cart',
    description:
      'Of 400 shoppers who search, 100 add an item. Check which queries return no available products.',
    source: 'Illustrative example • Webkorps',
  },
  secondary: [
    {
      id: 'checkout',
      badge: 'Checkout',
      value: '75%',
      label: 'Completed Orders',
      description:
        'Of 100 carts, 75 become paid orders. Compare drop-offs before and after delivery fees appear.',
      source: 'Illustrative example • Webkorps',
    },
    {
      id: 'inventory',
      badge: 'Inventory',
      value: '72/75',
      label: 'Orders Filled in Full',
      description:
        'Three orders need an alternative location or a stock correction. Check the last reservation event.',
      source: 'Illustrative example • Webkorps',
    },
    {
      id: 'delivery',
      badge: 'Delivery',
      value: '68',
      label: 'Single Parcels',
      description:
        'Sixty-eight orders ship in one parcel. Compare the cost of splitting the rest with the promised delivery date.',
      source: 'Illustrative example • Webkorps',
    },
  ],
};

/**
 * 2. How the Retail Ecosystem Works (6 Stages)
 */
export const RETAIL_ECOSYSTEM_STAGES: {
  id: string;
  stageNumber: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
}[] = [
  {
    id: 'connected-storefronts',
    stageNumber: '01',
    title: 'Connected Storefronts',
    description:
      'Display local stock, prices and collection options for the customer’s preferred store.',
    image: storefrontImg,
    imageAlt: 'Connected retail storefront 3D illustration',
  },
  {
    id: 'product-discovery',
    stageNumber: '02',
    title: 'Product Discovery',
    description:
      'Recognize common search terms and show available sizes, colors and alternatives.',
    image: catalogSearchImg,
    imageAlt: 'Product discovery and search 3D illustration',
  },
  {
    id: 'checkout-payments',
    stageNumber: '03',
    title: 'Checkout & Payments',
    description:
      'Show taxes and delivery charges early and let shoppers reuse saved payment details with consent.',
    image: checkoutImg,
    imageAlt: 'Checkout and payments 3D illustration',
  },
  {
    id: 'order-allocation',
    stageNumber: '04',
    title: 'Order Allocation',
    description:
      'Reserve stock at a location that can meet the delivery promise at a reasonable cost.',
    image: fulfillmentImg,
    imageAlt: 'Order allocation and fulfillment 3D illustration',
  },
  {
    id: 'delivery-tracking',
    stageNumber: '05',
    title: 'Delivery Tracking',
    description:
      'Send dispatch updates and make missed deliveries visible to customer service.',
    image: lastMileImg,
    imageAlt: 'Delivery tracking 3D illustration',
  },
  {
    id: 'loyalty-retention',
    stageNumber: '06',
    title: 'Loyalty & Retention',
    description:
      'Apply rewards across channels and adjust the balance after exchanges or returns.',
    image: cartImg,
    imageAlt: 'Loyalty and retention 3D illustration',
  },
];

/**
 * 3. Retail Business Challenges
 */
export const RETAIL_CHALLENGES = [
  {
    number: '01',
    title: 'Checkout Friction',
    description: 'Shipping costs appear only after account registration.',
    impact: 'Shoppers may leave before payment.',
  },
  {
    number: '02',
    title: 'Inconsistent Stock',
    description: 'A store sells the last unit while it is still available online.',
    impact: 'Staff must cancel a paid order.',
  },
  {
    number: '03',
    title: 'Slow Storefront Updates',
    description: 'A small promotion requires a full platform release.',
    impact: 'Merchandising misses a selling window.',
  },
  {
    number: '04',
    title: 'Split Shipments',
    description: 'Every item is allocated independently.',
    impact: 'One order generates several shipping charges.',
  },
  {
    number: '05',
    title: 'Poor Search Results',
    description: 'The catalog uses technical names shoppers rarely type.',
    impact: 'Available products stay hidden.',
  },
  {
    number: '06',
    title: 'Cross-Border Pricing',
    description: 'Taxes and currency conversions vary between storefront and checkout.',
    impact: 'Customers question the final charge.',
  },
];

/**
 * 4. AI Use Cases in Retail
 */
export const RETAIL_AI_USE_CASES = [
  {
    id: 'visual-text-search',
    number: '01',
    title: 'Visual & Text Search',
    problem: 'Shoppers describe products differently from suppliers.',
    approach: 'Match a phrase or photo with catalog attributes and available variants.',
    dataUsed: 'Product images, descriptions and stock',
    benefit: 'Searches ending in a purchase',
  },
  {
    id: 'pricing-analysis',
    number: '02',
    title: 'Pricing Analysis',
    problem: 'Discounts can erode margin on fast sellers.',
    approach: 'Estimate the margin effect of a proposed promotion before approval.',
    dataUsed: 'Costs, sales and discount rules',
    benefit: 'Gross margin after returns',
  },
  {
    id: 'regional-demand-planning',
    number: '03',
    title: 'Regional Demand Planning',
    problem: 'One branch sells out while another holds excess stock.',
    approach: 'Forecast demand by store and recommend transfers.',
    dataUsed: 'Local sales, events and lead times',
    benefit: 'Stockout days',
  },
  {
    id: 'personalized-recommendations',
    number: '04',
    title: 'Personalized Recommendations',
    problem: 'Suggestions include products that cannot ship locally.',
    approach: 'Rank eligible items by relevance and consented preferences.',
    dataUsed: 'Browsing signals and local availability',
    benefit: 'Relevant items added to cart',
  },
  {
    id: 'catalog-enrichment',
    number: '05',
    title: 'Catalog Enrichment',
    problem: 'Supplier feeds omit searchable attributes.',
    approach: 'Draft missing attributes from verified specifications for review.',
    dataUsed: 'Supplier records and product images',
    benefit: 'Corrections per listing',
  },
  {
    id: 'shopping-returns-assistant',
    number: '06',
    title: 'Shopping & Returns Assistant',
    problem: 'Customers struggle to find exchange terms.',
    approach: 'Retrieve the order and explain the applicable return window from policy.',
    dataUsed: 'Order history and return rules',
    benefit: 'Repeat contacts per return',
  },
];

/**
 * 5. Solutions for Different Retail Business Models
 */
export const RETAIL_BUSINESS_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'dtc-brands',
    name: 'Direct-to-Consumer Brands',
    badge: 'D2C COMMERCE',
    solutionTitle: 'Storefronts and Subscriptions',
    challenge: 'A subscriber needs to skip a delivery after a payment date changes.',
    engineering: 'We connect customer controls to billing and fulfillment deadlines.',
    bulletPoints: [
      'Manage subscriptions',
      'Update delivery dates',
      'Show renewal totals',
    ],
  },
  {
    id: 'b2b-wholesalers',
    name: 'B2B Wholesalers',
    badge: 'B2B & WHOLESALE',
    solutionTitle: 'Account Pricing and Bulk Orders',
    challenge: 'Buyers require negotiated rates and internal approvals.',
    engineering: 'We apply customer contracts to quotes, repeat orders and invoices.',
    bulletPoints: [
      'Import item lists',
      'Route approvals',
      'Check credit limits',
    ],
  },
  {
    id: 'multi-vendor-marketplaces',
    name: 'Multi-Vendor Marketplaces',
    badge: 'MARKETPLACE',
    solutionTitle: 'Seller Operations and Payouts',
    challenge: 'One basket includes goods from several sellers.',
    engineering: 'We split fulfillment by seller and keep a single customer order history.',
    bulletPoints: [
      'Approve listings',
      'Calculate commissions',
      'Reconcile refunds',
    ],
  },
];

/**
 * 6. Core Retail Capabilities
 */
export const RETAIL_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'custom-retail-software-solutions',
    number: '01',
    title: 'Custom Retail Software Solutions',
    description:
      'Boost your business efficiency with our custom retail software solution, designed to streamline operations, enhance sales performance, and drive customer engagement. Our retail solutions offer real-time data insights, automated processes, and seamless integration, ensuring optimized business workflows and improved profitability for your retail operations.',
    image: storefrontImg,
    imageAlt: 'Custom Retail Software Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
  {
    id: 'order-management-system-oms',
    number: '02',
    title: 'Order Management System (OMS)',
    description:
      'Streamline order processing, inventory management, and order fulfillment with our advanced order management system (OMS). Our solution ensures real-time inventory tracking, automated order processing, and accurate fulfillment, enhancing operational efficiency, reducing errors, and improving customer satisfaction across multiple sales channels.',
    image: fulfillmentImg,
    imageAlt: 'Order Management System (OMS) 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
  {
    id: 'point-of-sale-software',
    number: '03',
    title: 'Point of Sale Software',
    description:
      'Enhance your retail operations with our advanced POS software, designed to streamline transactions, optimize sales processes, and improve customer experiences. Our solution offers real-time data tracking, seamless payment integrations, and inventory synchronization, ensuring smooth and efficient retail management.',
    image: checkoutImg,
    imageAlt: 'Point of Sale Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
  {
    id: 'inventory-management-software',
    number: '04',
    title: 'Inventory Management Software',
    description:
      'Optimize stock levels, reduce waste, and enhance supply chain efficiency with our intelligent inventory management software. Gain real-time visibility into stock movement, automate replenishment, and prevent overstocking or shortages with data-driven insights.',
    image: catalogSearchImg,
    imageAlt: 'Inventory Management Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
  {
    id: 'customer-relationship-management-software',
    number: '05',
    title: 'Customer Relationship Management Software',
    description:
      'Boost customer retention and maximize sales with our CRM software, designed to centralize customer data, personalize interactions, and enhance engagement. Leverage powerful insights and automation tools to build strong customer relationships and drive business growth.',
    image: lastMileImg,
    imageAlt: 'Customer Relationship Management Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/salesforce-development',
  },
  {
    id: 'retail-erp-software',
    number: '06',
    title: 'Retail ERP Software',
    description:
      'Manage your entire retail business seamlessly with our comprehensive ERP software. From finance and inventory to sales and human resources, our solution ensures streamlined operations, real-time insights, and data-driven decision-making for improved efficiency.',
    image: cartImg,
    imageAlt: 'Retail ERP Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/enterprise-software-development',
  },
  {
    id: 'product-information-management-systems',
    number: '07',
    title: 'Product Information Management Systems',
    description:
      'Centralize and streamline product data management with our advanced PIM system. Ensure accurate, consistent, and up-to-date product information across all platforms, reducing manual errors, improving product visibility, and enhancing customer experiences through seamless data synchronization and efficient product updates.',
    image: storefrontImg,
    imageAlt: 'Product Information Management Systems 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
  {
    id: 'payment-processing-software',
    number: '08',
    title: 'Payment Processing Software',
    description:
      'Ensure fast, secure, and seamless payment transactions with our advanced payment processing software. Accept multiple payment methods, reduce transaction time, and enhance customer satisfaction with a reliable and integrated payment solution.',
    image: fulfillmentImg,
    imageAlt: 'Payment Processing Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
  {
    id: 'retail-software-integrations',
    number: '09',
    title: 'Retail Software Integrations',
    description:
      'Seamlessly integrate your retail operations with ERP, CRM, POS, and third-party platforms to enhance efficiency, improve customer experiences, and streamline business processes. Our integration solutions ensure real-time data synchronization, reducing manual errors and boosting overall operational productivity for sustained business growth.',
    image: checkoutImg,
    imageAlt: 'Retail Software Integrations 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
  {
    id: 'retail-solutions-consulting-10',
    number: '10',
    title: 'Retail Solutions Consulting',
    description:
      'Leverage our expert retail software consulting services to align your business with the latest technology trends. We help optimize operations, improve customer experiences, and implement innovative solutions, ensuring scalability, efficiency, and long-term business growth in the competitive retail market.',
    image: catalogSearchImg,
    imageAlt: 'Retail Solutions Consulting 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
  {
    id: 'intelligent-integrations',
    number: '11',
    title: 'Intelligent Integrations',
    description:
      'Leverage AI and automation to streamline retail operations, boost customer engagement, and enhance decision-making. Our advanced solutions offer real-time data insights, personalized customer experiences, and operational efficiency, helping retailers optimize inventory, improve sales, and drive business growth with smarter, data-driven strategies.',
    image: lastMileImg,
    imageAlt: 'Intelligent Integrations 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ai-ml-development',
  },
  {
    id: 'm-commerce-and-retail-apps',
    number: '12',
    title: 'M-Commerce and Retail Apps',
    description:
      'Develop custom m-commerce and mobile retail apps to provide seamless shopping experiences, enabling businesses to boost sales, enhance customer engagement, and streamline operations. Our retail solutions ensure real-time product updates, secure payments, and personalized offers, delivering a convenient and efficient shopping journey for customers.',
    image: cartImg,
    imageAlt: 'M-Commerce and Retail Apps 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'retail-analytics-solutions',
    number: '13',
    title: 'Retail Analytics Solutions',
    description:
      'Empower your business with advanced retail analytics solutions that deliver deep insights into sales performance, inventory levels, and customer behavior. Leverage data-driven reports, demand forecasting, and real-time analytics to optimize operations, improve decision-making, and drive higher profitability across your retail business.',
    image: storefrontImg,
    imageAlt: 'Retail Analytics Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ai-ml-development',
  },
  {
    id: 'retail-solutions-consulting-14',
    number: '14',
    title: 'Retail Solutions Consulting',
    description:
      'Leverage our expert retail software consulting services to align your business with the latest technology trends. We help optimize operations, improve customer experiences, and implement innovative solutions, ensuring scalability, efficiency, and long-term business growth in the competitive retail market.',
    image: fulfillmentImg,
    imageAlt: 'Retail Solutions Consulting 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ecommerce-solutions',
  },
];

/**
 * 7. Partner Capabilities (Why Choose Webkorps)
 */
export const RETAIL_PARTNER_CAPABILITIES = [
  {
    number: '01',
    title: 'Proven Industry Expertise',
    description:
      'Extensive 10+ years of experience in developing retail software solutions to streamline operations and boost growth.',
    highlight: '10+ Years Experience',
  },
  {
    number: '02',
    title: 'Scalable & Flexible Solutions',
    description:
      'Our custom retail software adapts to evolving business needs, ensuring seamless scalability.',
    highlight: 'Adaptive Architecture',
  },
  {
    number: '03',
    title: 'Omnichannel Integration',
    description:
      'Enable smooth integration with ERP, CRM, POS, and third-party platforms for efficient operations.',
    highlight: 'ERP, CRM & POS Sync',
  },
  {
    number: '04',
    title: 'AI-Driven Insights',
    description:
      'Leverage AI-powered analytics for accurate demand forecasting and enhanced decision-making capabilities.',
    highlight: 'Demand Forecasting',
  },
  {
    number: '05',
    title: 'Enhanced Customer Experience',
    description:
      'Provide personalized shopping experiences through advanced customer insights and data-driven strategies.',
    highlight: 'Personalized Shopping',
  },
  {
    number: '06',
    title: 'Cost Optimization',
    description:
      'Reduce operational costs by automating processes and optimizing inventory management.',
    highlight: 'Automated Efficiency',
  },
  {
    number: '07',
    title: 'Data Security & Compliance',
    description:
      'Ensure maximum data protection and regulatory compliance with secure, cloud-based solutions.',
    highlight: 'Cloud Data Protection',
  },
  {
    number: '08',
    title: 'Faster Time-to-Market',
    description:
      'Accelerate software deployment with agile development processes for rapid product delivery.',
    highlight: 'Agile Delivery',
  },
  {
    number: '09',
    title: 'Real-Time Inventory Management',
    description:
      'Track stock levels accurately to avoid overstocking or stockouts for business continuity.',
    highlight: 'Live Stock Tracking',
  },
  {
    number: '10',
    title: 'Customizable Solutions',
    description:
      'Develop tailored software solutions designed to meet your specific retail business requirements.',
    highlight: 'Tailored Retail Fit',
  },
];

/**
 * 8. Delivery Process Steps
 */
const RETAIL_STEP_DESCRIPTIONS = [
  {
    title: 'Discovery and Strategy',
    description:
      'We assess business requirements, analyze retail trends, and formulate tailored software strategies to boost operational efficiency and growth.',
  },
  {
    title: 'Design and Prototyping',
    description:
      'Our team creates intuitive, user-centric designs ensuring seamless navigation, enhanced user experience, and simplified retail operations.',
  },
  {
    title: 'Development and Integration',
    description:
      'We develop scalable, AI-powered retail solutions integrated with predictive analytics, demand planning, and personalized search capabilities.',
  },
  {
    title: 'Testing and Quality Assurance',
    description:
      'We conduct rigorous performance, security, and usability tests, ensuring the delivery of flawless, high-performing retail software solutions.',
  },
  {
    title: 'Deployment and Launch',
    description:
      'We ensure hassle-free deployment with smooth software integration, allowing uninterrupted business operations and optimized performance.',
  },
  {
    title: 'Ongoing Support and Maintenance',
    description:
      'We provide 24/7 technical support, regular updates, and performance enhancements, ensuring long-term software efficiency and reliability.',
  },
];

export const RETAIL_DELIVERY_STEPS: DeliveryProcessStep[] = PROVEN_DELIVERY_STEPS.map(
  (baseStep, index) => ({
    ...baseStep,
    title: RETAIL_STEP_DESCRIPTIONS[index]?.title ?? baseStep.title,
    description: RETAIL_STEP_DESCRIPTIONS[index]?.description ?? baseStep.description,
  })
);

/**
 * 9. Measurable Business Outcomes
 */
export const RETAIL_OUTCOMES: OutcomeItem[] = [
  {
    id: 'checkout-completion',
    number: '01',
    title: 'Checkout Completion',
    description:
      'Compare paid orders with checkout starts and group exits by payment method and device.',
    image: checkoutImg,
    imageAlt: 'Checkout completion 3D illustration',
  },
  {
    id: 'stock-accuracy',
    number: '02',
    title: 'Stock Accuracy',
    description:
      'Check whether available-to-sell quantities match physical counts after reservations and returns.',
    image: fulfillmentImg,
    imageAlt: 'Stock accuracy 3D illustration',
  },
  {
    id: 'search-performance',
    number: '03',
    title: 'Search Performance',
    description:
      'Identify searches that lead to purchases and those that repeatedly return no results.',
    image: catalogSearchImg,
    imageAlt: 'Search performance 3D illustration',
  },
  {
    id: 'peak-trading-reliability',
    number: '04',
    title: 'Peak Trading Reliability',
    description:
      'Measure checkout errors and response times during campaigns against an ordinary trading day.',
    image: storefrontImg,
    imageAlt: 'Peak trading reliability 3D illustration',
  },
];

/**
 * 10. Frequently Asked Questions
 */
export const RETAIL_FAQS: FAQItemData[] = [
  {
    id: 'faq-1',
    question: 'What is retail software development?',
    answer:
      'Retail software development involves designing, developing, and deploying customized software solutions for the retail industry. It helps businesses manage inventory, sales, customer relationships, and operations efficiently while driving growth, enhancing customer experiences, and boosting profitability.',
    isApproved: true,
  },
  {
    id: 'faq-2',
    question: 'Why do retail businesses need custom retail software solutions?',
    answer:
      'Custom retail software solutions address specific business needs, offering seamless inventory management, automated workflows, personalized customer experiences, and real-time insights. This boosts operational efficiency, reduces costs, and improves overall business performance in a competitive retail market.',
    isApproved: true,
  },
  {
    id: 'faq-3',
    question: 'How long does it take to develop a custom retail software solution?',
    answer:
      'The development timeline varies based on project complexity, required features, and third-party integrations. Simple retail solutions may take 3-6 months, while complex enterprise-level retail software can take 12 months or longer to ensure high performance and scalability.',
    isApproved: true,
  },
  {
    id: 'faq-4',
    question: 'Do you offer post-launch support and maintenance?',
    answer:
      'Yes, we provide 24/7 post-launch support, including software updates, bug fixes, performance monitoring, and feature enhancements to ensure seamless retail operations. Our maintenance services help your software stay updated and optimized for business growth.',
    isApproved: true,
  },
  {
    id: 'faq-5',
    question: 'What technologies do you use for retail software development?',
    answer:
      'We utilize advanced technologies like Artificial Intelligence (AI), Machine Learning (ML), Internet of Things (IoT), Cloud Computing, Blockchain, and Predictive Analytics to develop scalable, secure, and future-ready retail software solutions.',
    isApproved: true,
  },
  {
    id: 'faq-6',
    question: 'Can retail software optimize inventory management and reduce stockouts?',
    answer:
      'Yes, our retail software solutions provide real-time inventory tracking, demand forecasting, and automated stock replenishment. This minimizes stockouts, prevents overstocking, and optimizes inventory management to reduce operational costs and boost profitability.',
    isApproved: true,
  },
];
