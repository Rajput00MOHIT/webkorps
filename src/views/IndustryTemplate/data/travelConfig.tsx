import React from 'react';
import type { IndustryPageConfig } from '../IndustryDetailView';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

import travelHeroImg from '../../../assets/industries/hero-visuals/Travel.png';
import stage1Img from '../../../assets/industries/travel-hospitality/ecosystem/stage-1.png';
import stage2Img from '../../../assets/industries/travel-hospitality/ecosystem/stage-2.png';
import stage3Img from '../../../assets/industries/travel-hospitality/ecosystem/stage-3.png';
import stage4Img from '../../../assets/industries/travel-hospitality/ecosystem/stage-4.png';
import stage5Img from '../../../assets/industries/travel-hospitality/ecosystem/stage-5.png';
import stage6Img from '../../../assets/industries/travel-hospitality/ecosystem/stage-6.png';

const TRAVEL_STEP_DESCRIPTIONS = [
  {
    title: 'Discovery and Strategy',
    description:
      'We analyze your business goals, market trends, and customer demands to define a tailored development roadmap for maximum impact.',
  },
  {
    title: 'Design and Prototyping',
    description:
      'Our designers craft visually appealing, user-friendly interfaces to ensure seamless navigation, enhancing customer booking experiences.',
  },
  {
    title: 'Development and Integration',
    description:
      'We build feature-rich, scalable software solutions with real-time booking, payment integration, and process automation.',
  },
  {
    title: 'Testing and Quality Assurance',
    description:
      'Comprehensive testing ensures error-free, secure, and high-performing software that delivers a seamless user experience.',
  },
  {
    title: 'Deployment and Launch',
    description:
      'We ensure a smooth deployment process by integrating software with your business systems for uninterrupted operations.',
  },
  {
    title: 'Ongoing Support and Maintenance',
    description:
      'Our team provides 24/7 technical support, regular updates, and scalability enhancements to ensure consistent performance.',
  },
];

const TRAVEL_DELIVERY_STEPS: DeliveryProcessStep[] = PROVEN_DELIVERY_STEPS.map(
  (baseStep, index) => ({
    ...baseStep,
    title: TRAVEL_STEP_DESCRIPTIONS[index]?.title ?? baseStep.title,
    description: TRAVEL_STEP_DESCRIPTIONS[index]?.description ?? baseStep.description,
  })
);

export const travelConfig: IndustryPageConfig = {
  seoTitle: 'Travel & Hospitality Software Development | Webkorps',
  seoDescription:
    'Connect hotel reservations, channel management, guest apps and housekeeping with custom travel and hospitality software from Webkorps.',
  canonicalUrl: 'https://www.webkorps.com/industries/travel-hospitality',

  badge: 'Travel & Hospitality Software',
  heroFirstWordPrefix: 'Connect',
  heroFirstWordLetter: 'E',
  heroSvgPath: (
    <path
      d="M14 20L23.5 14L33 20M17 28H30M20 33H27"
      stroke="#1887C9"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  heroFirstWordSuffix: 'very Booking',
  heroTitleLine2: (
    <>
      to a <span className="wk-service-hero__title-accent">Better Guest Experience</span>
    </>
  ),
  heroDescription:
    'Webkorps builds reservation systems, hotel management platforms and guest apps. Keep room availability current across channels and help staff act on requests before guests arrive.',
  ctaText: 'Discuss Your Hospitality Project',

  statsTitle: (
    <>
      What One Night Reveals{' '}
      <span className="wk-ind-stats__title-accent">About Hotel Operations</span>
    </>
  ),
  statsSubtitle:
    'Use this sample 100-room hotel to see how reservations, revenue and room readiness fit together.',
  statsData: {
    featured: {
      badge: 'Occupancy',
      value: '80%',
      label: 'Rooms Sold',
      description:
        'The hotel sells 80 of its 100 available rooms. Compare demand by room type before adjusting the next rate.',
      source: 'Illustrative example • Webkorps',
    },
    secondary: [
      {
        id: 'distribution',
        badge: 'Distribution',
        value: '30%',
        label: 'Direct Bookings',
        description:
          'Of 80 bookings, 24 come through the hotel website. Compare acquisition costs across channels.',
        source: 'Illustrative example • Webkorps',
      },
      {
        id: 'revenue',
        badge: 'Revenue',
        value: '$120',
        label: 'Revenue per Available Room',
        description:
          'Room revenue of $12,000 divided by 100 available rooms gives a RevPAR of $120.',
        source: 'Illustrative example • Webkorps',
      },
      {
        id: 'arrivals',
        badge: 'Arrivals',
        value: '15',
        label: 'Rooms Still in Service',
        description:
          'At noon, 15 rooms due for arrivals still need cleaning. Prioritize by confirmed arrival time.',
        source: 'Illustrative example • Webkorps',
      },
    ],
  },

  ecosystemTitle: (
    <>
      From the First Search{' '}
      <span className="wk-ind-eco__title-accent">to the Next Stay</span>
    </>
  ),
  ecosystemSubtitle:
    'Connect availability, room preparation and guest requests to the same reservation.',
  ecosystemStages: [
    {
      id: 'direct-booking',
      stepNumber: '01',
      title: 'Direct Booking',
      description:
        'Show available rooms, included amenities and cancellation terms before the guest pays.',
      image: stage1Img,
    },
    {
      id: 'channel-management',
      stepNumber: '02',
      title: 'Channel Management',
      description:
        'Update room availability across connected travel agencies when a reservation changes.',
      image: stage2Img,
    },
    {
      id: 'mobile-check-in',
      stepNumber: '03',
      title: 'Mobile Check-In',
      description:
        'Collect arrival details securely and issue a digital key only after identity and room checks.',
      image: stage3Img,
    },
    {
      id: 'hotel-operations',
      stepNumber: '04',
      title: 'Hotel Operations',
      description:
        'Give housekeeping a live queue of departures, inspections and early arrivals.',
      image: stage4Img,
    },
    {
      id: 'guest-services',
      stepNumber: '05',
      title: 'Guest Services',
      description:
        'Let guests book a table or request towels and see when staff accept the request.',
      image: stage5Img,
    },
    {
      id: 'loyalty-programs',
      stepNumber: '06',
      title: 'Loyalty Programs',
      description:
        'Recognize returning guests and apply eligible benefits to the next reservation.',
      image: stage6Img,
    },
  ],

  challengesTitle: (
    <>
      Where Hotel Operations{' '}
      <span className="wk-ind-ch__title-accent">Lose Revenue and Time</span>
    </>
  ),
  challengesSubtitle:
    'A delayed inventory update can affect the rate a guest sees, the room they book and the welcome they receive.',
  challenges: [
    {
      number: '01',
      title: 'Booking Commissions',
      description: 'Guests leave the hotel website to confirm basic terms elsewhere.',
      impact: 'The property pays commission on a booking it could have secured directly.',
    },
    {
      number: '02',
      title: 'Legacy Hotel Systems',
      description: 'Reception and housekeeping rely on printed room lists.',
      impact: 'Staff call each other to confirm readiness.',
    },
    {
      number: '03',
      title: 'Channel Conflicts',
      description: 'The last room remains available on another channel after sale.',
      impact: 'Staff may have to relocate a guest.',
    },
    {
      number: '04',
      title: 'Arrival Queues',
      description: 'Guests repeat details already supplied at booking.',
      impact: 'The front desk slows down during group arrivals.',
    },
    {
      number: '05',
      title: 'Fragmented Guest Profiles',
      description: 'A repeat visitor’s preferences stay with a previous reservation.',
      impact: 'Staff miss requests the guest already shared.',
    },
    {
      number: '06',
      title: 'Group Reporting',
      description: 'Hotels close their business day at different times.',
      impact: 'Regional teams compare incomplete revenue figures.',
    },
  ],

  capabilitiesTitle: (
    <>
      Travel and Hospitality{' '}
      <span className="wk-capabilities__title-accent">Software Development Services</span>
    </>
  ),
  capabilitiesSubtitle:
    'Connect reservations, hotel operations and on-site services while keeping each property’s policies in place.',
  capabilities: [
    {
      id: 'direct-booking-engines',
      number: '01',
      title: 'Direct Booking Engines',
      description:
        'Let guests compare room types, see the full stay price and manage date changes directly.',
      image: travelHeroImg,
      imageAlt: 'Direct booking engines 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/cloud-application-development',
    },
    {
      id: 'hotel-property-management-systems',
      number: '02',
      title: 'Hotel Property Management Systems',
      description:
        'Maintain a shared view of arrivals, room assignments, housekeeping and guest balances.',
      image: travelHeroImg,
      imageAlt: 'Hotel property management systems 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/cloud-application-development',
    },
    {
      id: 'channel-management-software',
      number: '03',
      title: 'Channel Management Software',
      description:
        'Sync rates and room allocations with travel agencies and flag unconfirmed updates.',
      image: travelHeroImg,
      imageAlt: 'Channel management software 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/cloud-application-development',
    },
    {
      id: 'guest-mobile-applications',
      number: '04',
      title: 'Guest Mobile Applications',
      description:
        'Support pre-arrival registration, digital keys and service requests with a front-desk alternative.',
      image: travelHeroImg,
      imageAlt: 'Guest mobile applications 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/cloud-application-development',
    },
    {
      id: 'revenue-management-tools',
      number: '05',
      title: 'Revenue Management Tools',
      description:
        'Compare booking pace and cancellation trends to recommend rate changes for manager approval.',
      image: travelHeroImg,
      imageAlt: 'Revenue management tools 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/cloud-application-development',
    },
    {
      id: 'dining-activity-reservations',
      number: '06',
      title: 'Dining & Activity Reservations',
      description:
        'Book restaurant tables, spa appointments and tours against live capacity and post charges to the correct room.',
      image: travelHeroImg,
      imageAlt: 'Dining and activity reservations 3D illustration',
      ctaLabel: 'Know More',
      ctaHref: '/services/cloud-application-development',
    },
  ],

  aiTitle: (
    <>
      AI for Hotel Operations{' '}
      <span className="wk-ind-ai__title-accent">and Guest Service</span>
    </>
  ),
  aiSubtitle:
    'Anticipate demand and help staff prioritize the requests that matter during a guest’s stay.',
  aiImage: travelHeroImg,
  aiUseCases: [
    {
      id: 'room-rate-recommendations',
      number: '01',
      title: 'Room Rate Recommendations',
      problem: 'A local event changes expected demand.',
      aiApproach:
        'Compare booking pace with similar dates and suggest rates within approved limits.',
      integrations: 'Reservations, cancellations and events',
      benefit: 'Revenue per available room',
    },
    {
      id: 'multilingual-concierge',
      number: '02',
      title: 'Multilingual Concierge',
      problem: 'Guests ask for directions or services in different languages.',
      aiApproach:
        'Retrieve approved property information and hand complex requests to staff.',
      integrations: 'Service directories and hotel policies',
      benefit: 'Requests resolved correctly',
    },
    {
      id: 'housekeeping-planning',
      number: '03',
      title: 'Housekeeping Planning',
      problem: 'Early arrivals change room priorities.',
      aiApproach:
        'Predict likely turnaround times and suggest a cleaning sequence.',
      integrations: 'Departures and room status',
      benefit: 'Rooms ready by check-in',
    },
    {
      id: 'guest-feedback-review',
      number: '04',
      title: 'Guest Feedback Review',
      problem: 'A guest reports a recurring issue in several messages.',
      aiApproach:
        'Group related requests and flag unresolved complaints for a manager.',
      integrations: 'Guest messages and service tickets',
      benefit: 'Time to resolution',
    },
    {
      id: 'kitchen-demand-forecasts',
      number: '05',
      title: 'Kitchen Demand Forecasts',
      problem: 'Breakfast covers vary with group departures.',
      aiApproach:
        'Estimate portions from occupancy, meal plans and previous waste.',
      integrations: 'Bookings and kitchen logs',
      benefit: 'Waste per cover',
    },
    {
      id: 'return-visit-offers',
      number: '06',
      title: 'Return Visit Offers',
      problem: 'Generic campaigns reach guests with different interests.',
      aiApproach:
        'Suggest relevant offers for opted-in guests using their stated preferences.',
      integrations: 'Consent, stay history and offers',
      benefit: 'Repeat bookings and opt-outs',
    },
  ],

  domainsTitle: (
    <>
      Software for Hotels, Resorts{' '}
      <span className="wk-domain-sol__title-accent">and Tour Operators</span>
    </>
  ),
  domainsSubtitle:
    'Adapt the booking journey to the way you sell rooms, packages and experiences.',
  domainsEngineeringLabel: 'How We Help',
  domains: [
    {
      id: 'boutique-hotels-resorts',
      name: 'Boutique Hotels & Resorts',
      badge: 'GUEST SERVICES',
      solutionTitle: 'Personalized Stays and Guest Services',
      challenge: 'Special requests get lost between reservations and reception.',
      engineering: 'We attach preferences and service tasks to each stay.',
      bulletPoints: [
        'Offer room upgrades',
        'Reserve spa appointments',
        'Confirm arrival requests',
      ],
    },
    {
      id: 'hotel-groups',
      name: 'Hotel Groups',
      badge: 'MULTI-PROPERTY',
      solutionTitle: 'Multi-Property Reservations and Reporting',
      challenge: 'Individual hotels use different rate and room codes.',
      engineering:
        'We map local inventory to shared categories for central booking and reporting.',
      bulletPoints: [
        'Manage group rates',
        'Compare occupancy',
        'Track property revenue',
      ],
    },
    {
      id: 'tour-activity-operators',
      name: 'Tour & Activity Operators',
      badge: 'EXPERIENCE BOOKINGS',
      solutionTitle: 'Departure Scheduling and Ticketing',
      challenge: 'Agents and direct customers compete for the last places on a tour.',
      engineering: 'We connect departure capacity to every sales channel.',
      bulletPoints: [
        'Set group limits',
        'Issue digital tickets',
        'Manage weather changes',
      ],
    },
  ],

  partnerTitle: (
    <>
      Why Businesses Trust Webkorps for{' '}
      <span className="wk-ind-pt__title-accent">
        Travel and Hospitality Software Solutions
      </span>
    </>
  ),
  partnerSubtitle:
    'At Webkorps, we specialize in delivering custom travel & hospitality software development solutions designed to transform business operations, enhance guest experiences, and drive revenue growth. Our innovative travel & hospitality solutions empower businesses to automate bookings, optimize resource utilization, and provide personalized guest services, ensuring higher efficiency and profitability.',
  partnerImage: travelHeroImg,
  partnerCapabilities: [
    {
      number: '01',
      title: 'Extensive Industry Expertise',
      description:
        'We offer custom travel & hospitality software development services, ensuring seamless operations and exceptional guest experiences.',
      highlight: 'Custom Hospitality Engineering',
    },
    {
      number: '02',
      title: 'End-to-End Travel Solutions',
      description:
        'From hotel management systems to travel booking platforms, we provide tailored solutions for smooth business operations.',
      highlight: 'PMS & Booking Platforms',
    },
    {
      number: '03',
      title: 'AI-Driven Customer Insights',
      description:
        'Leverage AI-powered data analytics to understand guest behavior, enhance experiences, and boost revenue generation.',
      highlight: 'Guest Behavior Analytics',
    },
    {
      number: '04',
      title: 'Real-Time Booking Management',
      description:
        'Our travel booking software provides real-time updates on reservations, cancellations, and occupancy status.',
      highlight: 'Live Occupancy Updates',
    },
    {
      number: '05',
      title: 'Seamless Third-Party Integration',
      description:
        'Integrate with CRMs, payment gateways, and OTAs to streamline operations and increase business efficiency.',
      highlight: 'CRM, Payment & OTA Sync',
    },
    {
      number: '06',
      title: 'Scalable & Customizable Solutions',
      description:
        'Our custom solutions for travel & hospitality grow with your business and adapt to your evolving needs.',
      highlight: 'Built to Grow',
    },
    {
      number: '07',
      title: 'Enhanced Guest Experience',
      description:
        'Deliver personalized guest experiences through automated check-ins, digital room services, and smart assistance.',
      highlight: 'Personalized Guest Service',
    },
    {
      number: '08',
      title: 'Regulatory Compliance & Data Security',
      description:
        'Ensure GDPR, PCI DSS, and data security compliance, protecting customer information and minimizing risks.',
      highlight: 'GDPR & PCI DSS Ready',
    },
    {
      number: '09',
      title: 'Cost Optimization & Resource Efficiency',
      description:
        'Reduce operational costs by automating tasks, managing resources effectively, and minimizing manual interventions.',
      highlight: 'Automated Efficiency',
    },
    {
      number: '10',
      title: 'Cloud-Based & On-Premise Solutions',
      description:
        'Opt for cloud-based or on-premise software solutions to ensure seamless accessibility and data security.',
      highlight: 'Flexible Deployment',
    },
  ],

  processTitle: (
    <>
      Our Streamlined Travel and Hospitality{' '}
      <span className="wk-delivery-proc__title-accent">Software Development Process</span>
    </>
  ),
  processSubtitle:
    'At Webkorps, we follow a result-driven, agile development process to create custom travel & hospitality software solutions that enhance guest experiences, optimize operations, and drive business growth, ensuring seamless deployment and scalability.',
  processSteps: TRAVEL_DELIVERY_STEPS,

  outcomesTitle: (
    <>
      How to Measure{' '}
      <span className="wk-service-outcomes__title-accent">the Guest Experience</span>
    </>
  ),
  outcomesSubtitle:
    'Track booking performance alongside the quality of service guests receive at the property.',
  outcomes: [
    {
      id: 'direct-booking-share',
      number: '01',
      title: 'Direct Booking Share',
      description:
        'Compare confirmed website bookings with total bookings after cancellations.',
      image: travelHeroImg,
      imageAlt: 'Direct booking share 3D illustration',
    },
    {
      id: 'room-revenue',
      number: '02',
      title: 'Room Revenue',
      description:
        'Divide room revenue by available rooms and compare similar dates and room mixes.',
      image: travelHeroImg,
      imageAlt: 'Room revenue 3D illustration',
    },
    {
      id: 'arrival-experience',
      number: '03',
      title: 'Arrival Experience',
      description:
        'Track time from arrival to room access and identify delays caused by room readiness.',
      image: travelHeroImg,
      imageAlt: 'Arrival experience 3D illustration',
    },
    {
      id: 'on-site-services',
      number: '04',
      title: 'On-Site Services',
      description:
        'Compare spend per occupied room with completed bookings for dining, spa and activities.',
      image: travelHeroImg,
      imageAlt: 'On-site services 3D illustration',
    },
  ],

  techStackTitle1: 'Technology Behind Our',
  techStackTitle2: 'Travel & Hospitality Solutions',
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
      <span className="wk-faq__title-accent">Travel and Hospitality Development FAQs</span>
    </>
  ),
  faqSubtitle:
    'Answers to common questions about travel and hospitality software timelines, integrations, and security.',
  faqs: [
    {
      id: 'faq-1',
      question: 'How long does it take to develop travel and hospitality software?',
      answer:
        'The development timeline varies based on the complexity of the software, desired features, and custom requirements. On average, it takes 3-6 months to build standard travel software, while advanced solutions may take up to 12 months for full deployment.',
      isApproved: true,
    },
    {
      id: 'faq-2',
      question: 'Can you develop a multi-destination travel booking system?',
      answer:
        'Yes, we specialize in custom multi-destination travel booking systems that allow users to plan, book, and manage itineraries across multiple destinations, enhancing customer convenience, operational efficiency, and increasing business revenue.',
      isApproved: true,
    },
    {
      id: 'faq-3',
      question: 'Can your software reduce overbooking and optimize inventory management?',
      answer:
        'Yes, our travel and hospitality software is designed to prevent overbooking, streamline inventory management, and offer real-time availability updates, ensuring smooth operations, enhanced customer satisfaction, and optimized resource utilization.',
      isApproved: true,
    },
    {
      id: 'faq-4',
      question: 'How do you ensure data security in travel and hospitality software?',
      answer:
        'We prioritize data security by implementing SSL encryption, two-factor authentication (2FA), GDPR compliance, cloud-based security architecture, and real-time threat detection, ensuring complete data protection for customers and businesses.',
      isApproved: true,
    },
    {
      id: 'faq-5',
      question: 'Can you develop cross-platform mobile apps for travel and hospitality services?',
      answer:
        'Yes, we build cross-platform mobile applications compatible with iOS, Android, and web platforms, ensuring seamless accessibility, enhanced user experiences, and maximum customer engagement, ultimately boosting your business revenue.',
      isApproved: true,
    },
    {
      id: 'faq-6',
      question: 'What is Hospitality Management Software, and how does it benefit businesses?',
      answer:
        'Hospitality Management Software is a powerful solution that streamlines hotel operations, reservations, guest management, inventory control, billing, and reporting, enabling faster operations, enhanced guest experiences, and improved operational efficiency for hospitality businesses.',
      isApproved: true,
    },
  ],
  ctaTitle: 'Plan a Better Booking Experience',
  ctaDesc:
    'Tell us where bookings, staff updates or guest requests fall out of sync. We’ll map the connections your property needs.',
  ctaButtonText: 'Discuss Your Hospitality Project',
};
