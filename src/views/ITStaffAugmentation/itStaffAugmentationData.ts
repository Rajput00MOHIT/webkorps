import itStaffImg from '../../assets/Webkorps/it-staff-augmentation/01-short-term-long-term-it-staffing.png';
import enterpriseImg from '../../assets/Webkorps/it-staff-augmentation/02-dedicated-development-teams.png';
import webAppsImg from '../../assets/Webkorps/it-staff-augmentation/03-full-time-part-time-it-professionals.png';
import cloudDevopsImg from '../../assets/Webkorps/it-staff-augmentation/04-on-demand-it-experts-for-critical-projects.png';
import mobileAppsImg from '../../assets/Webkorps/it-staff-augmentation/05-remote-on-site-it-staffing-solutions.png';
import discoveryImg from '../../assets/Webkorps/it-staff-augmentation/06-on-demand-staff-augmentation.png';

import automateImg from '../../assets/Webkorps 2/it-staff-augmentation/outcomes/01-faster-access-to-skilled-developers.png';
import smarterDecisionsImg from '../../assets/Webkorps 2/it-staff-augmentation/outcomes/02-technical-skills-you-can-rely-on.png';
import seamlessExpImg from '../../assets/Webkorps 2/it-staff-augmentation/outcomes/03-seamless-team-integration.png';
import scaleLimitsImg from '../../assets/Webkorps 2/it-staff-augmentation/outcomes/04-flexible-team-scaling.png';

import onHireImg from '../../assets/about/engagement-models/on-hire.jpg';
import fixedCostImg from '../../assets/about/engagement-models/fixed-cost.jpg';
import hourlyImg from '../../assets/about/engagement-models/hourly.jpg';
import bucketHoursImg from '../../assets/about/engagement-models/bucket-hours.jpg';
import discoveryPhaseImg from '../../assets/about/engagement-models/discovery-phase.jpg';

import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { SolutionCardItem } from '../../sections/custom-software/SoftwareForEveryBusiness';
import type { EngagementModelItem } from '../../sections/about/FlexibleEngagementModels/FlexibleEngagementModels';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export const IT_STAFF_OUTCOMES: OutcomeItem[] = [
  {
    id: 'faster-access-devs',
    number: '01',
    title: '01. Faster Access to Skilled Developers',
    description:
      'Connect with qualified engineering professionals based on your technical requirements, experience expectations, and project scope. Reduce the time spent sourcing and screening candidates.',
    image: automateImg,
    imageAlt: 'Faster access to skilled IT developers 3D illustration',
  },
  {
    id: 'reliable-tech-skills',
    number: '02',
    title: '02. Technical Skills You Can Rely On',
    description:
      'Access developers and specialists with relevant experience across modern programming languages, frameworks, development practices, and enterprise technologies.',
    image: smarterDecisionsImg,
    imageAlt: 'Reliable technical engineering skills 3D illustration',
  },
  {
    id: 'seamless-team-integration',
    number: '03',
    title: '03. Seamless Team Integration',
    description:
      'Our professionals work alongside your in-house team, follow your established workflows, participate in sprint planning, and collaborate through your preferred communication and project management tools.',
    image: seamlessExpImg,
    imageAlt: 'Seamless team integration 3D illustration',
  },
  {
    id: 'flexible-team-scaling',
    number: '04',
    title: '04. Flexible Team Scaling',
    description:
      'Increase or reduce your engineering capacity as project priorities evolve. Get additional support for product launches, critical deadlines, modernization initiatives, and ongoing development.',
    image: scaleLimitsImg,
    imageAlt: 'Flexible engineering team scaling 3D illustration',
  },
];

export const IT_STAFF_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'short-long-term-staffing',
    number: '01',
    title: 'Short-Term & Long-Term IT Staffing',
    description:
      'Scale your workforce effortlessly with our IT Staff Augmentation solutions. We provide skilled professionals for both short-term assignments and long-term projects, enabling businesses to maintain agility while ensuring operational continuity.',
    image: itStaffImg,
    imageAlt: 'Short-term and long-term IT staffing 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'dedicated-dev-teams',
    number: '02',
    title: 'Dedicated Development Teams',
    description:
      'Enhance your development capacity with dedicated IT teams tailored to your project needs. As a trusted IT Staff Augmentation provider, we deliver highly skilled specialists who work exclusively on your projects, ensuring efficiency and faster time to market.',
    image: enterpriseImg,
    imageAlt: 'Dedicated development teams 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'full-part-time-pros',
    number: '03',
    title: 'Full-Time & Part-Time IT Professionals',
    description:
      'Access top IT talent with our flexible staffing models. Whether you need a full-time developer or a part-time consultant, our IT Staff Augmentation firm connects you with professionals who seamlessly integrate with your in-house teams.',
    image: webAppsImg,
    imageAlt: 'Full-time and part-time IT professionals 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'on-demand-experts-critical',
    number: '04',
    title: 'On-Demand IT Experts for Critical Projects',
    description:
      'Need immediate IT expertise? Our IT Staff Augmentation agency provides on-demand specialists to address critical project needs, fill skill gaps, and accelerate time-sensitive initiatives without delays.',
    image: cloudDevopsImg,
    imageAlt: 'On-demand IT experts for critical projects 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'remote-onsite-staffing',
    number: '05',
    title: 'Remote & On-Site IT Staffing Solutions',
    description:
      'Choose between remote IT professionals for flexible collaboration or on-site experts for hands-on support. Our IT Staff Augmentation consulting ensures you get the right talent in the right place, maximizing efficiency and productivity.',
    image: mobileAppsImg,
    imageAlt: 'Remote and on-site IT staffing solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
  {
    id: 'on-demand-staff-augmentation',
    number: '06',
    title: 'On-Demand Staff Augmentation',
    description:
      'Access the right IT talent at the right time with our on-demand staff augmentation services. Our agile staffing approach enables businesses to quickly adapt to changing market conditions and project requirements.',
    image: discoveryImg,
    imageAlt: 'On-demand staff augmentation 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/contact-us',
  },
];

export const IT_STAFF_SOLUTIONS: SolutionCardItem[] = [
  {
    id: 'dedicated-software-developers',
    number: '01',
    title: 'Dedicated Software Developers',
    description:
      'Add experienced frontend, backend, and full-stack developers to your existing engineering team for continuous product development.',
  },
  {
    id: 'specialized-technical-experts',
    number: '02',
    title: 'Specialized Technical Experts',
    description:
      'Access professionals with expertise in mobile development, cloud engineering, DevOps, AI/ML, and other specialized technology domains, based on availability and project requirements.',
  },
  {
    id: 'dedicated-engineering-squads',
    number: '03',
    title: 'Dedicated Engineering Squads',
    description:
      'Build cross-functional teams with developers, QA specialists, and technical leads to support complex software development initiatives.',
  },
  {
    id: 'devops-infra-engineers',
    number: '04',
    title: 'DevOps & Infrastructure Engineers',
    description:
      'Strengthen deployment workflows, cloud infrastructure, automation, monitoring, and system reliability with dedicated technical resources.',
  },
  {
    id: 'qa-test-automation',
    number: '05',
    title: 'QA & Test Automation Specialists',
    description:
      'Improve testing coverage and release confidence through manual testing, automated test suites, API validation, and quality engineering.',
  },
  {
    id: 'project-surge-scaling-teams',
    number: '06',
    title: 'Project Surge & Scaling Teams',
    description:
      'Increase engineering capacity when you face tight deadlines, product launches, migration projects, or sudden increases in development workloads.',
  },
];

export const IT_STAFF_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'requirements-analysis',
    stepNumber: 1,
    title: '01. Requirements Analysis',
    description:
      'We collaborate with you to assess your business objectives, project scope, and specific IT talent needs.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'talent-sourcing',
    stepNumber: 2,
    title: '02. Talent Sourcing',
    description:
      'Our expert recruiters tap into a vast talent pool to identify skilled IT professionals tailored to your technical and cultural requirements.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'screening-evaluation',
    stepNumber: 3,
    title: '03. Screening & Evaluation',
    description:
      'We conduct rigorous assessments, including technical tests and behavioral evaluations, to shortlist the most qualified candidates.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'interviews-selection',
    stepNumber: 4,
    title: '04. Interviews & Selection',
    description:
      "You engage with shortlisted candidates to ensure the perfect fit for your team's goals and work environment.",
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'seamless-onboarding',
    stepNumber: 5,
    title: '05. Seamless Onboarding',
    description:
      'Selected professionals are smoothly integrated into your team, ensuring quick adaptation and minimal disruption to operations.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'continuous-support-optimization',
    stepNumber: 6,
    title: '06. Continuous Support & Optimization',
    description:
      'We provide ongoing support, performance monitoring, and workforce scaling to ensure long-term success and productivity.',
  },
];

export const IT_STAFF_ENGAGEMENT_MODELS: EngagementModelItem[] = [
  {
    id: 'dedicated-developer-model',
    title: 'Dedicated Developer Model',
    description:
      'Hire individual developers who work exclusively on your project and collaborate directly with your internal team.',
    image: onHireImg,
    imageAlt: '3D illustration of dedicated engineering specialist representing Dedicated Developer Model',
  },
  {
    id: 'dedicated-team-model',
    title: 'Dedicated Team Model',
    description:
      'Build a cross-functional team of developers, QA specialists, and technical leads for continuous development and delivery.',
    image: discoveryPhaseImg,
    imageAlt: '3D illustration representing Dedicated Team Model',
  },
  {
    id: 'hourly-engagement',
    title: 'Hourly Engagement',
    description:
      'Access technical professionals for short-term tasks, ongoing assistance, or projects with changing workloads.',
    image: hourlyImg,
    imageAlt: '3D illustration representing Hourly Engagement',
  },
  {
    id: 'monthly-engagement',
    title: 'Monthly Engagement',
    description:
      'Hire dedicated resources for a defined monthly period to support ongoing development, maintenance, and product improvements.',
    image: bucketHoursImg,
    imageAlt: '3D illustration representing Monthly Engagement',
  },
  {
    id: 'project-based-engagement',
    title: 'Project-Based Engagement',
    description:
      'Engage a team to deliver a defined scope of work with agreed milestones, responsibilities, and delivery expectations.',
    image: fixedCostImg,
    imageAlt: '3D illustration representing Project-Based Engagement',
  },
];

export const IT_STAFF_FAQS: FAQItemData[] = [
  {
    id: 'staff-start-speed',
    question: '01. How quickly can augmented developers start working on our project?',
    answer:
      'The onboarding timeline depends on the required technology stack, experience level, role, and candidate availability. Once we understand your requirements, we identify suitable candidates and share profiles for your evaluation. Selected professionals can begin after the interview and onboarding formalities are completed.',
    isApproved: true,
  },
  {
    id: 'staff-timezone',
    question: '02. Do your developers work within our timezone and business hours?',
    answer:
      'We can align developer working schedules with your preferred time zone and collaboration requirements, subject to resource availability and the agreed engagement arrangement. Working-hour overlap can be discussed during the onboarding process.',
    isApproved: true,
  },
  {
    id: 'staff-ip-ownership',
    question: '03. Who owns the intellectual property and source code developed by augmented staff?',
    answer:
      "Intellectual property ownership, source code rights, confidentiality, and related responsibilities are defined in the engagement agreement. Our contracts can establish the client's ownership of deliverables created under the agreed terms.",
    isApproved: true,
  },
  {
    id: 'staff-interview',
    question: '04. Can we interview developers before selecting them?',
    answer:
      'Yes. You can review candidate profiles and conduct technical or managerial interviews before finalizing your selection. This helps ensure the professional aligns with your technical expectations, communication preferences, and project requirements.',
    isApproved: true,
  },
  {
    id: 'staff-scale-team',
    question: '05. Can we scale our development team during an engagement?',
    answer:
      'Yes. You can request additional professionals or adjust team capacity as project requirements change. Resource availability, notice periods, and commercial terms are agreed upon as part of the engagement.',
    isApproved: true,
  },
  {
    id: 'staff-collaboration',
    question: '06. How do augmented developers collaborate with our in-house team?',
    answer:
      'Our professionals can work within your existing development environment and follow your preferred tools, coding standards, sprint processes, reporting practices, and communication workflows.',
    isApproved: true,
  },
  {
    id: 'staff-replacement',
    question: '07. What happens if a developer is not the right fit for our project?',
    answer:
      'If a selected professional does not meet the agreed expectations, you can discuss the concern with our team. We evaluate the situation and coordinate an appropriate resolution, which may include additional support or a replacement based on the engagement terms.',
    isApproved: true,
  },
  {
    id: 'staff-long-term',
    question: '08. Is IT staff augmentation suitable for long-term projects?',
    answer:
      'Yes. Staff augmentation can support both short-term initiatives and long-term development requirements. Businesses often use it to maintain consistent engineering capacity, fill specialized skill gaps, and support ongoing product development.',
    isApproved: true,
  },
  {
    id: 'staff-vs-outsourcing',
    question: '09. What is the difference between IT staff augmentation and outsourcing?',
    answer:
      'IT staff augmentation adds external professionals to your existing team while your organization generally retains control over task allocation, priorities, and day-to-day project management. In traditional project outsourcing, the external provider typically assumes greater responsibility for managing delivery against an agreed scope.',
    isApproved: true,
  },
];
