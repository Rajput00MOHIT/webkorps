'use client';

import React from 'react';
import {
  DomainSpecificSolutions,
  DomainSolutionItem,
} from '../../../components/DomainSpecificSolutions';

const DOMAINS: DomainSolutionItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    badge: 'HEALTHCARE AI',
    solutionTitle: 'AI-Driven Diagnostics & Predictive Care',
    challenge:
      'Healthcare teams face rising patient volumes, manual triage bottlenecks, and fragmented diagnostic data across clinical workflows.',
    engineering:
      'We enhance patient care with AI-driven diagnostics, predictive analytics, and automated management, improving disease detection and treatment personalization.',
    bulletPoints: [
      'AI-assisted diagnostic triaging and clinical decision support.',
      'Predictive analytics for proactive patient risk monitoring.',
      'Automated clinical scheduling and treatment personalization.',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    badge: 'SUPPLY CHAIN AI',
    solutionTitle: 'Route Optimization & Demand Forecasting',
    challenge:
      'Volatile shipping schedules, inefficient routing, and delayed shipment visibility drive up operational costs and delivery delays.',
    engineering:
      'Our AI algorithms revolutionize supply chain operations through route optimization, demand forecasting, and real-time tracking, reducing costs and delays.',
    bulletPoints: [
      'Dynamic route optimization across multi-stop delivery networks.',
      'Predictive demand forecasting to prevent bottlenecks.',
      'Real-time shipment tracking and automated exception alerts.',
    ],
  },
  {
    id: 'fintech',
    name: 'Fintech',
    badge: 'FINTECH AI',
    solutionTitle: 'Fraud Detection & Intelligent Risk Management',
    challenge:
      'Financial platforms face real-time fraud threats, manual risk assessment delays, and evolving compliance requirements.',
    engineering:
      'We secure transactions and optimize risk management via AI-driven fraud detection and automated trading, enhancing credit scoring and customer profiling.',
    bulletPoints: [
      'Real-time anomaly and fraud detection on payment streams.',
      'AI-powered credit scoring and customer risk profiling.',
      'Automated trading insights and risk mitigation workflows.',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    badge: 'PROPTECH AI',
    solutionTitle: 'Property Valuation & Market Analytics',
    challenge:
      'Manual property pricing, slow buyer matching, and static listing experiences create friction across real estate transactions.',
    engineering:
      'Webkorps transforms real estate with AI-powered property valuation, market analytics, and virtual tours, streamlining interactions and improving management.',
    bulletPoints: [
      'Automated property valuation models using live market signals.',
      'Interactive virtual tours and intelligent buyer matching.',
      'Streamlined portfolio and property management workflows.',
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    badge: 'RETAIL AI',
    solutionTitle: 'Personalized Experiences & Smart Inventory',
    challenge:
      'Retailers struggle to deliver individualized shopping journeys while balancing stock availability across channels.',
    engineering:
      'We enhance customer engagement with AI-based recommendation systems and personalized experiences, ensuring smooth retail operations through intelligent inventory management.',
    bulletPoints: [
      'Personalized product recommendations that lift conversion rates.',
      'Intelligent inventory forecasting and replenishment.',
      'Omnichannel customer behavior analytics.',
    ],
  },
  {
    id: 'warehouse-management',
    name: 'Warehouse Management',
    badge: 'WAREHOUSE AI',
    solutionTitle: 'Inventory Tracking & Order Fulfillment',
    challenge:
      'Inaccurate stock counts, manual picking paths, and unpredictable demand surges slow down warehouse fulfillment.',
    engineering:
      'Our solutions optimize warehouse operations with AI-driven inventory tracking and demand prediction, improving accuracy and streamlining order fulfillment.',
    bulletPoints: [
      'Real-time AI-driven inventory tracking and cycle accuracy.',
      'Demand prediction for smarter stock placement.',
      'Streamlined order picking, packing, and dispatch workflows.',
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    badge: 'TRAVEL AI',
    solutionTitle: 'Smart Itinerary Planning & Real-Time Support',
    challenge:
      'Travelers expect instant personalized itineraries and responsive booking assistance across dynamic schedules.',
    engineering:
      'We elevate travel experiences using AI for itinerary planning, booking systems, and real-time support, enhancing customer satisfaction with predictive insights.',
    bulletPoints: [
      'AI-curated itinerary planning tailored to traveler preferences.',
      'Intelligent booking flows and dynamic pricing insights.',
      '24/7 automated real-time travel support.',
    ],
  },
  {
    id: 'fitness-wellness',
    name: 'Fitness and Wellness',
    badge: 'WELLNESS AI',
    solutionTitle: 'AI Coaching & Health Analytics',
    challenge:
      'Generic fitness plans fail to adapt to individual progress, recovery patterns, and personal wellness goals.',
    engineering:
      'We improve fitness tracking with AI-driven coaching and health analytics, offering customized workout plans and interactive solutions.',
    bulletPoints: [
      'Adaptive workout plans driven by user performance data.',
      'Real-time health and activity trend analytics.',
      'Interactive AI coaching and milestone tracking.',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    badge: 'AGRITECH AI',
    solutionTitle: 'Precision Farming & Automated Irrigation',
    challenge:
      'Unpredictable weather, resource waste, and manual crop monitoring limit agricultural yield and sustainability.',
    engineering:
      'Webkorps empowers farmers with AI-powered precision farming, automated irrigation, and weather forecasting, enhancing yield and sustainability.',
    bulletPoints: [
      'Precision crop monitoring and yield optimization.',
      'Automated irrigation scheduling based on soil and weather data.',
      'Predictive weather and pest risk forecasting.',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    badge: 'MEDIA AI',
    solutionTitle: 'Audience Analytics & Content Recommendations',
    challenge:
      'Media platforms need to keep audiences engaged amidst vast content libraries and shifting viewer preferences.',
    engineering:
      'We innovate content creation with AI-driven audience analytics and automated recommendations, boosting user engagement and enhancing streaming quality.',
    bulletPoints: [
      'Real-time audience engagement and viewing analytics.',
      'Automated content recommendations for higher retention.',
      'AI-assisted streaming quality and content workflow tools.',
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    badge: 'GAMING AI',
    solutionTitle: 'Adaptive NPC Behavior & Dynamic Difficulty',
    challenge:
      'Static non-player characters and rigid difficulty curves reduce replayability and player immersion.',
    engineering:
      'We deliver advanced gaming experiences through AI-driven NPC behavior and dynamic difficulty adjustments, enriching interactive storytelling and game design.',
    bulletPoints: [
      'Intelligent, responsive AI-driven NPC behaviors.',
      'Dynamic difficulty scaling tailored to player skill.',
      'Richer interactive storytelling and adaptive game worlds.',
    ],
  },
];

export const DomainSpecificAI: React.FC = () => {
  return (
    <DomainSpecificSolutions
      id="domain-ai"
      title={
        <>
          <span className="wk-domain-sol__title-accent">Domain-Specific AI Solutions</span>{' '}
          for Mission-Critical Industries
        </>
      }
      subtitle="Every industry has unique operational challenges. We develop domain-specific AI solutions that align with business workflows, industry requirements, and security expectations."
      engineeringLabel="Webkorps AI Engineering"
      domains={DOMAINS}
    />
  );
};
