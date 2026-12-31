import mobileAppCustomImg from '../../assets/Webkorps/mobile-app-development/01-android-app-development.png';
import mobileDevImg from '../../assets/Webkorps/mobile-app-development/02-ios-app-development.png';
import onDemandAppImg from '../../assets/Webkorps/mobile-app-development/03-on-demand-app-development.png';
import enterpriseImg from '../../assets/Webkorps/mobile-app-development/04-enterprise-app-development.png';
import flutterAppImg from '../../assets/Webkorps/mobile-app-development/05-flutter-app-development.png';
import reactNativeAppImg from '../../assets/Webkorps/mobile-app-development/06-react-native-app-development.png';
import nativeMobileAppImg from '../../assets/Webkorps/mobile-app-development/07-native-mobile-app-development.png';
import crossPlatformAppImg from '../../assets/Webkorps/mobile-app-development/08-cross-platform-app-development.png';
import ecommerceAppImg from '../../assets/Webkorps/mobile-app-development/09-e-commerce-app-development.png';
import webDevImg from '../../assets/Webkorps/mobile-app-development/10-progressive-web-app-development.png';
import iotImg from '../../assets/Webkorps/mobile-app-development/11-iot-app-development.png';
import serviceMobileImg from '../../assets/Webkorps/mobile-app-development/12-wearable-app-development.png';
import arVrAppImg from '../../assets/Webkorps/mobile-app-development/13-ar-vr-app-development.png';
import integrationsImg from '../../assets/Webkorps/mobile-app-development/14-app-migration-modernization.png';

import automateImg from '../../assets/Webkorps 3/mobile-app-development/outcomes/01-high-performance-user-experience.png';
import smarterDecisionsImg from '../../assets/Webkorps 3/mobile-app-development/outcomes/02-cross-platform-development.png';
import seamlessExpImg from '../../assets/Webkorps 3/mobile-app-development/outcomes/03-seamless-offline-functionality.png';
import scaleLimitsImg from '../../assets/Webkorps 3/mobile-app-development/outcomes/04-secure-mobile-architecture.png';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const MOBILE_DEV_OUTCOMES: OutcomeItem[] = [
  {
    id: 'high-performance-ux',
    number: '01',
    title: '01. High-Performance User Experience',
    description:
      'Deliver fast, responsive, and intuitive mobile experiences that keep users engaged and make everyday interactions seamless.',
    image: automateImg,
    imageAlt: 'High-performance mobile user experience 3D illustration',
  },
  {
    id: 'cross-platform-dev',
    number: '02',
    title: '02. Cross-Platform Development',
    description:
      'Reach wider audiences with efficient mobile applications built for both iOS and Android using modern cross-platform technologies.',
    image: smarterDecisionsImg,
    imageAlt: 'Cross-platform mobile development 3D illustration',
  },
  {
    id: 'offline-functionality',
    number: '03',
    title: '03. Seamless Offline Functionality',
    description:
      'Keep essential app features accessible even without an internet connection through offline data storage and automatic synchronization.',
    image: seamlessExpImg,
    imageAlt: 'Offline mobile functionality and synchronization 3D illustration',
  },
  {
    id: 'secure-mobile-arch',
    number: '04',
    title: '04. Secure Mobile Architecture',
    description:
      'Protect user information and business data with secure authentication, encryption, access controls, and privacy-focused development practices.',
    image: scaleLimitsImg,
    imageAlt: 'Secure mobile architecture 3D illustration',
  },
];

export const MOBILE_DEV_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'android-app-dev',
    number: '01',
    title: 'Android App Development',
    description:
      'Expand your market reach with our bespoke Android app development services. We create scalable & user-friendly mobile apps optimized for Android devices, ensuring exceptional performance and user engagement.',
    image: mobileAppCustomImg,
    imageAlt: 'Android app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ios-app-dev',
    number: '02',
    title: 'iOS App Development',
    description:
      'We develop sophisticated and feature-rich iOS mobile applications that deliver outstanding user experiences. Our iOS app development services prioritize performance, scalability, and intuitive design tailored specifically for Apple devices.',
    image: mobileDevImg,
    imageAlt: 'iOS app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'on-demand-app-dev',
    number: '03',
    title: 'On-Demand App Development',
    description:
      'Provide convenience and efficiency to your customers through our on-demand application development services. We design responsive and user-friendly applications that address real-time needs across multiple industries.',
    image: onDemandAppImg,
    imageAlt: 'On-demand app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'enterprise-app-dev',
    number: '04',
    title: 'Enterprise App Development',
    description:
      'Optimize your business operations with our robust and secure enterprise application solutions. Our enterprise app development services are designed to improve collaboration, enhance productivity, and support organizational growth.',
    image: enterpriseImg,
    imageAlt: 'Enterprise app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'flutter-app-dev',
    number: '05',
    title: 'Flutter App Development',
    description:
      'Accelerate the app development process with our Flutter app development services, which provide cross-platform solutions that deliver a native-like user experience on both iOS and Android platforms while optimizing costs.',
    image: flutterAppImg,
    imageAlt: 'Flutter app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'react-native-app-dev',
    number: '06',
    title: 'React Native App Development',
    description:
      'Utilize the benefits of React Native to create high-performance, cross-platform mobile applications. We develop applications that guarantee a smooth user experience while reducing both development time and expenses.',
    image: reactNativeAppImg,
    imageAlt: 'React Native app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'native-mobile-app-dev',
    number: '07',
    title: 'Native Mobile App Development',
    description:
      'Experience superior performance with our native mobile application development services. We specialize in the creation of platform-specific applications optimized for iOS and Android, thereby delivering a seamless & efficient user experience.',
    image: nativeMobileAppImg,
    imageAlt: 'Native mobile app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'cross-platform-app-dev',
    number: '08',
    title: 'Cross-Platform App Development',
    description:
      'Widen your audience reach with our cross-platform app development services. By employing a single codebase, we ensure that applications perform seamlessly on both iOS and Android devices.',
    image: crossPlatformAppImg,
    imageAlt: 'Cross-platform app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ecommerce-app-dev',
    number: '09',
    title: 'E-Commerce App Development',
    description:
      'Elevate your online business with our e-commerce application development services. We design secure, feature-rich shopping applications equipped with seamless payment integration, personalized recommendations, and intuitive user interfaces.',
    image: ecommerceAppImg,
    imageAlt: 'E-commerce app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'pwa-dev',
    number: '10',
    title: 'Progressive Web App Development',
    description:
      'Merge the best features of web and mobile technologies with our Progressive Web App (PWA) development services. PWAs offer rapid load times, offline capabilities, and a smooth, app-like experience.',
    image: webDevImg,
    imageAlt: 'Progressive Web App development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'iot-app-dev',
    number: '11',
    title: 'IoT App Development',
    description:
      'Transform your business operations with our innovative IoT applications. Our services in IoT app development facilitate the integration of smart devices and enable real-time data sharing, enhancing connectivity and productivity.',
    image: iotImg,
    imageAlt: 'IoT app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'wearable-app-dev',
    number: '12',
    title: 'Wearable App Development',
    description:
      'Capitalize on the potential of wearable technology for your business. Our wearable app development services are designed to create innovative applications for smart devices such as smartwatches and fitness trackers.',
    image: serviceMobileImg,
    imageAlt: 'Wearable app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'ar-vr-app-dev',
    number: '13',
    title: 'AR/VR App Development',
    description:
      'Enhance customer engagement through advanced AR and VR technology. Our AR/VR app development services facilitate the creation of immersive experiences that revolutionize user interaction and offer innovative solutions.',
    image: arVrAppImg,
    imageAlt: 'AR and VR app development 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'app-migration-modernization',
    number: '14',
    title: 'App Migration & Modernization',
    description:
      'Modernize your applications through our app migration services. We assist in transitioning legacy applications to contemporary platforms and technologies, ensuring improved performance, scalability, and future readiness.',
    image: integrationsImg,
    imageAlt: 'App migration and modernization 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const MOBILE_DEV_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'consumer-on-demand',
    number: '01',
    title: 'Consumer & On-Demand Applications',
    description:
      'Build user-friendly applications with real-time tracking, location-based services, online bookings, push notifications, and seamless service access.',
  },
  {
    id: 'enterprise-workforce',
    number: '02',
    title: 'Enterprise & Workforce Applications',
    description:
      'Simplify internal operations with mobile CRM, employee management, task tracking, field service applications, and business workflow automation.',
  },
  {
    id: 'fintech-payments',
    number: '03',
    title: 'Mobile Commerce & FinTech Applications',
    description:
      'Create secure digital experiences with mobile shopping, digital wallets, online payments, transaction management, and streamlined checkout processes.',
  },
  {
    id: 'healthcare-telehealth',
    number: '04',
    title: 'Healthcare & Telehealth Applications',
    description:
      'Improve patient engagement with appointment scheduling, teleconsultation, digital health records, prescription management, and secure communication.',
  },
  {
    id: 'iot-smart-device',
    number: '05',
    title: 'IoT & Smart Device Applications',
    description:
      'Connect mobile applications with smart devices through Bluetooth, sensor integrations, real-time monitoring, and remote device management.',
  },
  {
    id: 'social-community',
    number: '06',
    title: 'Social & Community Applications',
    description:
      'Build engaging digital communities with user profiles, interactive feeds, multimedia sharing, real-time messaging, and personalized experiences.',
  },
];

export const MOBILE_DEV_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'discovery-strategy',
    stepNumber: 1,
    title: '01. Discovery and Strategy',
    description:
      'We analyze business needs, target audiences, and market trends to craft a tailored mobile app strategy.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'design-prototyping',
    stepNumber: 2,
    title: '02. Design and Prototyping',
    description:
      'Our experts create intuitive, visually appealing interfaces prioritizing user engagement and seamless experiences.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'development-integration',
    stepNumber: 3,
    title: '03. Development and Integration',
    description:
      'We build robust, scalable mobile apps using advanced technologies for Android, iOS, and cross-platform solutions.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'testing-qa',
    stepNumber: 4,
    title: '04. Testing and Quality Assurance',
    description:
      'Our rigorous testing ensures security, usability, and flawless performance across multiple devices.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'deployment-launch',
    stepNumber: 5,
    title: '05. Deployment and Launch',
    description:
      'We manage app store submissions and final optimizations for a smooth, successful launch.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'ongoing-support',
    stepNumber: 6,
    title: '06. Ongoing Support and Maintenance',
    description:
      'We provide continuous updates, optimizations, and technical support to keep your app efficient and future-ready.',
  },
];

export const MOBILE_DEV_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE MOBILE',
    solutionTitle: 'Telemedicine & Patient Care Applications',
    challenge:
      'Patients and medical staff need secure, convenient mobile access to appointments, records, and consultations without compromising privacy.',
    engineering:
      'Enhance patient care, telemedicine, and hospital management with our healthcare apps that streamline interactions between patients, providers, and medical professionals.',
    bulletPoints: [
      'Secure appointment scheduling and teleconsultation workflows.',
      'Real-time digital health records and prescription access.',
      'Streamlined communication between patients and care teams.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'LOGISTICS MOBILE',
    solutionTitle: 'Real-Time Delivery Tracking & Route Planning',
    challenge:
      'Disconnected dispatch systems and delayed delivery visibility increase transit costs and reduce operational efficiency.',
    engineering:
      'Improve supply chain visibility, delivery tracking, and route planning with our logistics solutions designed for real-time monitoring and operational efficiency.',
    bulletPoints: [
      'Live fleet GPS tracking and dynamic route optimization.',
      'Instant driver dispatch and proof-of-delivery updates.',
      'End-to-end supply chain status monitoring.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH MOBILE',
    solutionTitle: 'Secure Transactions & Digital Payments',
    challenge:
      'Users expect instant mobile payments and seamless financial access backed by strict security and trust.',
    engineering:
      'Secure transactions, enhance payment gateways, and improve financial services with our fintech application solutions that foster trust, efficiency, and security.',
    bulletPoints: [
      'Biometric authentication and encrypted payment processing.',
      'Streamlined digital wallets and transaction management.',
      'Built for financial reliability and regulatory security.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH MOBILE',
    solutionTitle: 'Property Listings & Virtual Tours',
    challenge:
      'Buyers and agents struggle with fragmented property discovery, slow scheduling, and static listing experiences.',
    engineering:
      'Simplify property listings, enable virtual tours, and connect buyers and sellers with our real estate application solutions for an enhanced purchasing experience.',
    bulletPoints: [
      'Interactive property search with rich media and virtual tours.',
      'Direct buyer-to-agent messaging and visit scheduling.',
      'Streamlined listing and portfolio management on mobile.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL MOBILE',
    solutionTitle: 'Omnichannel Shopping & Inventory Sync',
    challenge:
      'Retailers need fast, engaging mobile shopping experiences that connect seamlessly with live inventory and checkout.',
    engineering:
      'Boost customer engagement and sales with our retail apps solution offering seamless shopping experiences, payment integration, and real-time inventory management.',
    bulletPoints: [
      'Personalized product discovery and frictionless checkout.',
      'Integrated multi-method mobile payment gateways.',
      'Real-time stock availability and order tracking.',
    ],
  },
  {
    id: 'warehouse',
    name: 'Warehouse',
    badge: 'WAREHOUSE MOBILE',
    solutionTitle: 'Inventory Tracking & Order Fulfillment',
    challenge:
      'Manual stock counts and slow order processing lead to fulfillment delays and inventory inaccuracies.',
    engineering:
      'Optimize inventory tracking, streamline order processing, and enhance warehouse operations with our warehouse management solutions designed for efficiency and accuracy.',
    bulletPoints: [
      'Mobile barcode/QR scanning for instant stock updates.',
      'Guided picking, packing, and dispatch workflows.',
      'Real-time warehouse inventory visibility.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL MOBILE',
    solutionTitle: 'Seamless Booking & Personalized Itineraries',
    challenge:
      'Travelers expect unified booking flows, live itinerary updates, and instant support while on the move.',
    engineering:
      'Create seamless booking experiences for flights, hotels, and vacation packages with our travel app solutions, offering personalized itineraries and real-time assistance.',
    bulletPoints: [
      'Unified flight, hotel, and package booking flows.',
      'Personalized day-by-day travel itineraries.',
      'Real-time notifications and on-trip assistance.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness & Wellness',
    badge: 'WELLNESS MOBILE',
    solutionTitle: 'Personalized Workouts & Progress Tracking',
    challenge:
      'Users lose motivation without tailored workout routines, clear progress metrics, and holistic nutrition guidance.',
    engineering:
      'Deliver personalized workouts, track progress, and provide nutrition guidance with our fitness app solutions that promote healthier lifestyles and business growth.',
    bulletPoints: [
      'Customized workout plans and goal milestones.',
      'Activity tracking and wearable device sync.',
      'Integrated nutrition guidance and user engagement tools.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH MOBILE',
    solutionTitle: 'Farm Management & Resource Tracking',
    challenge:
      'Field operations lack connected mobile tools for monitoring crops, supply chains, and agricultural resources.',
    engineering:
      'Enhance farm management, supply chains, and resource tracking with our agriculture app solutions designed to improve efficiency and sustainability.',
    bulletPoints: [
      'Mobile field data collection and crop monitoring.',
      'Supply chain and harvest tracking from farm to market.',
      'Resource optimization for sustainable yields.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA MOBILE',
    solutionTitle: 'Streaming & Interactive Content Apps',
    challenge:
      'Audiences expect buffer-free streaming, social engagement, and intuitive content discovery across mobile devices.',
    engineering:
      'Engage users with entertainment apps for streaming, gaming, and social interaction, delivering seamless content consumption experiences.',
    bulletPoints: [
      'High-performance audio and video streaming playback.',
      'Interactive social features and community engagement.',
      'Personalized content feeds and offline downloads.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING MOBILE',
    solutionTitle: 'Multiplayer & High-FPS Mobile Games',
    challenge:
      'Mobile gamers demand responsive controls, smooth graphics, and reliable real-time multiplayer connectivity.',
    engineering:
      'Build immersive gaming experiences with high-quality graphics, real-time multiplayer functionality, and interactive gameplay for enhanced user engagement.',
    bulletPoints: [
      'Smooth 60fps rendering and responsive touch controls.',
      'Low-latency real-time multiplayer matchmaking.',
      'Engaging progression, leaderboards, and live events.',
    ],
  },
];

export const MOBILE_DEV_FAQS: FAQItemData[] = [
  {
    id: 'mobile-cost',
    question: 'How much does it cost to develop a mobile application?',
    answer:
      'Mobile app development costs depend on application complexity, features, platform requirements, integrations, design, and development timelines. We evaluate your requirements to provide a suitable project estimate.',
    isApproved: true,
  },
  {
    id: 'mobile-native-vs-cross',
    question: 'Should I choose native or cross-platform mobile app development?',
    answer:
      'Native development is suitable when an application requires advanced device-specific functionality, deep operating system integration, or specialized performance. Cross-platform development with Flutter or React Native can be a practical choice when targeting both iOS and Android with a shared codebase.',
    isApproved: true,
  },
  {
    id: 'mobile-timeline',
    question: 'How long does it take to develop a mobile application?',
    answer:
      "Development timelines vary depending on the application's scope, functionality, integrations, and complexity. A basic application may require less time than a feature-rich enterprise platform. We define a realistic timeline after evaluating your project requirements.",
    isApproved: true,
  },
  {
    id: 'mobile-ios-android',
    question: 'Can you develop applications for both iOS and Android?',
    answer:
      'Yes. We develop native applications for iOS and Android, as well as cross-platform applications using Flutter and React Native, depending on your business and technical requirements.',
    isApproved: true,
  },
  {
    id: 'mobile-third-party-apis',
    question: 'Can you integrate third-party APIs into my mobile application?',
    answer:
      "Yes. We integrate third-party services such as payment gateways, maps, authentication systems, CRM platforms, cloud services, and other business applications to extend your mobile app's functionality.",
    isApproved: true,
  },
  {
    id: 'mobile-security',
    question: 'How do you ensure mobile application security?',
    answer:
      "We incorporate secure authentication, encryption, access controls, secure API communication, and appropriate data protection practices throughout the development process. Security requirements are aligned with the application's industry and regulatory needs.",
    isApproved: true,
  },
  {
    id: 'mobile-post-launch-support',
    question: 'Do you provide mobile app maintenance and support after launch?',
    answer:
      'Yes. We provide ongoing maintenance, bug fixes, performance improvements, compatibility updates, and technical support to help your application remain reliable as platforms and business requirements evolve.',
    isApproved: true,
  },
  {
    id: 'mobile-modernize-existing',
    question: 'Can you upgrade or modernize an existing mobile application?',
    answer:
      'Yes. We can help modernize existing applications by improving their architecture, updating frameworks, enhancing user interfaces, integrating new features, and optimizing performance.',
    isApproved: true,
  },
];
