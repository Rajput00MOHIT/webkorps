import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const CUSTOM_SOFTWARE_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'discovery-strategy',
    stepNumber: 1,
    title: '01. Discovery and Strategy',
    description:
      'We analyze requirements and craft a strategic roadmap to align software solutions with your business objectives.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'design-prototyping',
    stepNumber: 2,
    title: '02. Design and Prototyping',
    description:
      'Our dedicated design team creates intuitive, user-friendly interfaces that enhance engagement and usability.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'development-integration',
    stepNumber: 3,
    title: '03. Development and Integration',
    description:
      'We build scalable, high-performance software using cutting-edge technologies tailored to your needs.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'testing-qa',
    stepNumber: 4,
    title: '04. Testing and Quality Assurance',
    description:
      'We undertake comprehensive testing procedures to confirm that the software is secure and reliable.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'deployment-launch',
    stepNumber: 5,
    title: '05. Deployment and Launch',
    description:
      'Our experts handle seamless deployment and integration for optimal performance from day one.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'ongoing-support',
    stepNumber: 6,
    title: '06. Ongoing Support and Maintenance',
    description:
      'We provide continuous updates, performance optimization, and technical support to keep your software future-ready.',
  },
];

export const CUSTOM_SOFTWARE_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE SOFTWARE',
    solutionTitle: 'Patient Care, Telemedicine & Hospital Management',
    challenge:
      'Healthcare organizations struggle with disconnected clinical tools, manual patient coordination, and strict regulatory compliance requirements.',
    engineering:
      'Improve patient care, streamline telemedicine, and enhance hospital management with our healthcare software solutions designed for seamless collaboration and regulatory compliance.',
    bulletPoints: [
      'Streamlined clinical workflows and patient care coordination.',
      'Integrated telemedicine and hospital management systems.',
      'Built for seamless collaboration and regulatory compliance.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS SOFTWARE',
    solutionTitle: 'Supply Chain Visibility & Route Optimization',
    challenge:
      'Manual dispatch tracking and fragmented supply chain systems reduce visibility and increase operational delivery costs.',
    engineering:
      'Enhance supply chain visibility, automate delivery tracking, and optimize route planning with our logistics software solutions for improved operational efficiency.',
    bulletPoints: [
      'Real-time supply chain visibility across transit stages.',
      'Automated delivery tracking and fleet route optimization.',
      'Connected dispatch and logistics operations.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH SOFTWARE',
    solutionTitle: 'Secure Transactions & Financial Automation',
    challenge:
      'Financial organizations require high-trust software that automates complex processes while safeguarding sensitive transaction data.',
    engineering:
      'Secure transactions, automate financial processes, and enhance user experience with our fintech software solutions designed for security, trust, and efficiency.',
    bulletPoints: [
      'High-security transaction processing and access controls.',
      'Automated financial workflows and reconciliation.',
      'Streamlined customer financial experiences.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH SOFTWARE',
    solutionTitle: 'Property Management & Virtual Tours',
    challenge:
      'Disconnected listing management and manual buyer-seller coordination slow down real estate transactions.',
    engineering:
      'Simplify property management, integrate virtual tours, and connect buyers and sellers with our real estate software solutions for an enhanced transaction experience.',
    bulletPoints: [
      'Centralized property management and listing workflows.',
      'Interactive virtual tours and buyer-seller portals.',
      'Streamlined transaction and inquiry management.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL SOFTWARE',
    solutionTitle: 'POS Integration & Personalized Shopping',
    challenge:
      'Retailers need unified software connecting point-of-sale systems, inventory levels, and personalized customer journeys.',
    engineering:
      'Boost sales, improve inventory management, and enhance customer engagement with our retail software solutions featuring seamless POS and personalized shopping experiences.',
    bulletPoints: [
      'Seamless POS and omnichannel inventory synchronization.',
      'Personalized shopping experiences that drive sales.',
      'Real-time stock visibility and customer engagement.',
    ],
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    badge: 'WAREHOUSE SOFTWARE',
    solutionTitle: 'Inventory Tracking & Order Processing',
    challenge:
      'Inaccurate stock records and slow manual order processing create fulfillment bottlenecks across warehouse operations.',
    engineering:
      'Optimize inventory tracking, streamline order processing, and improve warehouse efficiency with our warehouse management software solutions.',
    bulletPoints: [
      'Real-time inventory tracking and stock accuracy.',
      'Streamlined order processing and fulfillment flows.',
      'Improved warehouse operational efficiency.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL SOFTWARE',
    solutionTitle: 'Booking Platforms & Personalized Itineraries',
    challenge:
      'Travel platforms need fast, unified booking engines paired with real-time traveler assistance and dynamic itinerary tools.',
    engineering:
      'Facilitate seamless flight, hotel, and vacation bookings with our travel software solutions, offering personalized itineraries and real-time assistance.',
    bulletPoints: [
      'Unified flight, hotel, and vacation booking workflows.',
      'Personalized trip itineraries and schedule management.',
      'Real-time traveler support and updates.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness and Wellness',
    badge: 'WELLNESS SOFTWARE',
    solutionTitle: 'Workout Plans, Progress & Nutrition Insights',
    challenge:
      'Wellness platforms need engaging digital tools that deliver tailored workout plans, progress tracking, and nutrition guidance.',
    engineering:
      'Deliver customized workout plans, track progress, and provide nutritional insights with our fitness and wellness software solutions for enhanced user engagement.',
    bulletPoints: [
      'Customized workout plans and goal tracking.',
      'Progress analytics and nutritional insights.',
      'Engaging digital experiences for members.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH SOFTWARE',
    solutionTitle: 'Farm Management & Crop Monitoring',
    challenge:
      'Modern agricultural operations need connected software to coordinate farm management, supply chains, and crop monitoring.',
    engineering:
      'Enhance farm management, streamline supply chains, and optimize crop monitoring with our agriculture software solutions designed for modern farming needs.',
    bulletPoints: [
      'Centralized farm management and field tracking.',
      'Streamlined agricultural supply chains.',
      'Data-driven crop monitoring and resource planning.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA SOFTWARE',
    solutionTitle: 'Streaming & Interactive Content Platforms',
    challenge:
      'Media and entertainment brands need reliable software for smooth streaming, interactive content, and digital audience engagement.',
    engineering:
      'Enable seamless streaming, interactive content, and gaming experiences with our entertainment software solutions, enhancing digital engagement.',
    bulletPoints: [
      'Smooth high-availability media streaming.',
      'Interactive content and audience engagement tools.',
      'Cross-platform entertainment experiences.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING SOFTWARE',
    solutionTitle: 'Multiplayer & High-Performance Gaming',
    challenge:
      'Gaming products require high-performance graphics, low-latency multiplayer infrastructure, and engaging interactive features.',
    engineering:
      'Create immersive gaming experiences with high-performance graphics, real-time multiplayer capabilities, and interactive gameplay features.',
    bulletPoints: [
      'High-performance graphics and responsive gameplay.',
      'Real-time multiplayer infrastructure and matchmaking.',
      'Interactive features that boost player retention.',
    ],
  },
];
