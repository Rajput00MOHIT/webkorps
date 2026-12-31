import type { StaticImageData } from 'next/image';

// Healthcare Ecosystem Assets
import ehrImg from '../../assets/industries/healthcare/ecosystem/Patient Intake & EHR.png';
import clinicalImg from '../../assets/industries/healthcare/ecosystem/Clinical Diagnostics & Telehealth.png';
import pharmacyImg from '../../assets/industries/healthcare/ecosystem/Smart Pharmacy & Dispensing.png';
import aiHealthImg from '../../assets/real-world-ai-results/AI health care.png';
import hospitalImg from '../../assets/services/industries/hospital.png';
import healthcareHeroImg from '../../assets/industries/hero-visuals/Healthcare.png';

import automateImg from '../../assets/Webkorps 3/custom-software-development/outcomes/01-automate-business-operations.png';
import smarterDecisionsImg from '../../assets/Webkorps 3/custom-software-development/outcomes/02-make-smarter-business-decisions.png';
import seamlessExpImg from '../../assets/Webkorps 3/custom-software-development/outcomes/03-create-connected-experiences.png';
import scaleLimitsImg from '../../assets/Webkorps 3/custom-software-development/outcomes/04-scale-with-confidence.png';

import type { CapabilityItem } from '../../components/ServiceCapabilities';
import type { OutcomeItem } from '../../components/ServiceOutcomes';
import type { DomainSolutionItem } from '../../components/DomainSpecificSolutions';
import type { FAQItemData } from '../../sections/home/FAQ/faqData';
import type { PartnerCapabilityRow } from '../LogisticsSoftwareDevelopment/components/LogisticsPartner';
import {
  PROVEN_DELIVERY_STEPS,
  type DeliveryProcessStep,
} from '../../sections/custom-software/ProvenDeliveryProcess/provenDeliveryProcessData';

export { ehrImg, clinicalImg, pharmacyImg, aiHealthImg, hospitalImg, healthcareHeroImg };

/**
 * SECTION 02: Where Patients Encounter Delays
 */
export const HEALTHCARE_STATS = {
  featured: {
    badge: 'ACCESS',
    value: '80%',
    label: 'Digital Registration',
    description:
      'Of 100 scheduled patients, 80 complete their forms before arrival. The desk can help the remaining 20 in person.',
    source: 'Illustrative example • Webkorps',
  },
  secondary: [
    {
      id: 'checkin-waiting-time',
      badge: 'CHECK-IN',
      value: '12 min',
      label: 'Waiting Time',
      description:
        'A patient arrives at 9 a.m. and finishes registration at 9:12. Check which fields staff entered twice.',
      source: 'Illustrative example • Webkorps',
      chartType: 'trend' as const,
    },
    {
      id: 'missing-reports',
      badge: 'RECORDS',
      value: '5',
      label: 'Missing Reports',
      description:
        'Five visits begin without an expected report. Trace each missing result to its sending system.',
      source: 'Illustrative example • Webkorps',
      chartType: 'bar' as const,
    },
    {
      id: 'confirmed-appointments',
      badge: 'FOLLOW-UP',
      value: '18/20',
      label: 'Confirmed Appointments',
      description:
        'Eighteen of 20 patients book the requested return visit. The other two need a call.',
      source: 'Illustrative example • Webkorps',
      chartType: 'donut' as const,
    },
  ],
};

/**
 * SECTION 03: From Patient Registration to Follow-Up Care
 */
export interface HealthcareEcosystemStage {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  image: StaticImageData | string;
}

export const HEALTHCARE_ECOSYSTEM_STAGES: HealthcareEcosystemStage[] = [
  {
    id: 'patient-intake-ehr',
    stepNumber: '01',
    title: 'Patient Intake & EHR',
    description:
      'Collect forms in advance and ask staff to verify changes before updating the patient record.',
    image: ehrImg,
  },
  {
    id: 'consultations-diagnostics',
    stepNumber: '02',
    title: 'Consultations & Diagnostics',
    description:
      'Bring referral notes and available results into the consultation, in person or by video.',
    image: clinicalImg,
  },
  {
    id: 'pharmacy-management',
    stepNumber: '03',
    title: 'Pharmacy Management',
    description:
      'Route signed prescriptions to the chosen pharmacy and send clarification requests back to the prescriber.',
    image: pharmacyImg,
  },
  {
    id: 'clinical-decision-support',
    stepNumber: '04',
    title: 'Clinical Decision Support',
    description:
      "Bring relevant findings to the clinician's attention with links to the original results.",
    image: aiHealthImg,
  },
  {
    id: 'hospital-coordination',
    stepNumber: '05',
    title: 'Hospital Coordination',
    description:
      'Update bed availability as teams confirm transfers, cleaning and discharge.',
    image: hospitalImg,
  },
  {
    id: 'remote-patient-monitoring',
    stepNumber: '06',
    title: 'Remote Patient Monitoring',
    description:
      'Send home readings to the assigned care team and flag gaps in scheduled measurements.',
    image: healthcareHeroImg,
  },
];

/**
 * SECTION 04: What Slows Down Care Delivery
 */
export const HEALTHCARE_CHALLENGES = [
  {
    number: '01',
    title: 'Disconnected Records',
    description: 'A specialist receives a referral without the latest lab results.',
    impact: 'Staff must request records again before the visit.',
  },
  {
    number: '02',
    title: 'Access and Privacy',
    description: 'Staff move between departments but retain old permissions.',
    impact: "Patients' records may remain accessible beyond the care team.",
  },
  {
    number: '03',
    title: 'Documentation Workload',
    description: 'Clinicians retype information already collected at intake.',
    impact: 'Notes take longer to complete after appointments.',
  },
  {
    number: '04',
    title: 'Claim Denials',
    description: 'Eligibility and authorization details live outside billing.',
    impact: 'Teams resubmit claims for avoidable omissions.',
  },
  {
    number: '05',
    title: 'Home Monitoring Gaps',
    description: 'Device readings stop arriving without a clear alert.',
    impact: 'Staff cannot tell a connection issue from a missed reading.',
  },
  {
    number: '06',
    title: 'Portal Accessibility',
    description: 'Complex sign-in and forms discourage patients from finishing registration.',
    impact: 'More patients need telephone support.',
  },
];

/**
 * SECTION 05: Healthcare Software for Providers and Digital Health Teams
 */
export const HEALTHCARE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'emr-ehr-software',
    number: '01',
    title: 'EMR/EHR Software',
    description:
      'Enhance patient care with our advanced EMR/EHR software, enabling secure digital records, real-time access, and seamless interoperability. Improve clinical workflows, ensure compliance, and streamline documentation for efficient healthcare management.',
    image: clinicalImg,
    imageAlt: 'EMR/EHR Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'healthcare-blockchain-solutions',
    number: '02',
    title: 'Healthcare Blockchain Solutions',
    description:
      'Enhance data security, transparency, and interoperability with blockchain-powered healthcare solutions, enabling tamper-proof patient records, automated claims processing, secure data sharing, and regulatory compliance for trusted and efficient healthcare.',
    image: ehrImg,
    imageAlt: 'Healthcare Blockchain Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/blockchain-development',
  },
  {
    id: 'hospital-management-software',
    number: '03',
    title: 'Hospital Management Software',
    description:
      'Streamline hospital operations with our all-in-one hospital management software, integrating patient records, billing, and resource planning. Automate workflows, improve efficiency, and ensure seamless hospital administration with AI-driven insights and real-time data access.',
    image: pharmacyImg,
    imageAlt: 'Hospital Management Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'healthcare-crm',
    number: '04',
    title: 'Healthcare CRM',
    description:
      'Optimize patient relationships with our AI-powered healthcare CRM, offering automated patient communication, appointment scheduling, and personalized engagement. Improve retention, streamline operations, and enhance patient satisfaction with real-time data insights and seamless integration.',
    image: healthcareHeroImg,
    imageAlt: 'Healthcare CRM 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'patient-engagement-software',
    number: '05',
    title: 'Patient Engagement Software',
    description:
      'Boost patient interaction with our patient engagement software, featuring appointment reminders, health education, and secure communication. Enhance care coordination, improve adherence, and ensure a seamless healthcare experience with personalized engagement solutions.',
    image: aiHealthImg,
    imageAlt: 'Patient Engagement Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'pharmacy-management-software',
    number: '06',
    title: 'Pharmacy Management Software',
    description:
      'Optimize pharmacy operations with our intelligent pharmacy management software, enabling automated prescription handling, inventory tracking, and compliance management. Ensure accuracy, reduce errors, and improve patient safety with seamless digital pharmacy solutions.',
    image: hospitalImg,
    imageAlt: 'Pharmacy Management Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'appointment-booking-system',
    number: '07',
    title: 'Appointment Booking System',
    description:
      'Optimize patient scheduling with our AI-driven appointment booking system, offering real-time availability, automated reminders, and seamless calendar integration. Reduce no-shows, enhance efficiency, and improve patient satisfaction with a user-friendly, online booking platform.',
    image: clinicalImg,
    imageAlt: 'Appointment Booking System 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'remote-patient-monitoring-software',
    number: '08',
    title: 'Remote Patient Monitoring Software',
    description:
      'Enable real-time patient monitoring with our remote patient monitoring software, offering wearable integration, AI-driven alerts, and secure data transmission. Improve chronic disease management, enhance patient outcomes, and optimize care delivery remotely.',
    image: ehrImg,
    imageAlt: 'Remote Patient Monitoring Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'mhealth-solutions',
    number: '09',
    title: 'mHealth Solutions',
    description:
      'Empower healthcare mobility with our mHealth solutions, offering teleconsultations, remote monitoring, and patient engagement via mobile apps. Enhance accessibility, improve adherence, and streamline healthcare delivery with AI-powered, HIPAA-compliant mobile health technology.',
    image: pharmacyImg,
    imageAlt: 'mHealth Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'software-for-medical-devices',
    number: '10',
    title: 'Software for Medical Devices',
    description:
      'Enhance medical device performance with our medical device software solutions, ensuring real-time monitoring, data analytics, and regulatory compliance. Improve patient safety, optimize device functionality, and enable seamless healthcare integration for precision-driven diagnostics and treatment.',
    image: healthcareHeroImg,
    imageAlt: 'Software for Medical Devices 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/iot-application-development',
  },
  {
    id: 'medical-billing-software',
    number: '11',
    title: 'Medical Billing Software',
    description:
      'Simplify revenue management with our AI-powered medical billing software, automating claims processing, invoicing, and payment tracking. Reduce errors, accelerate reimbursements, and improve financial efficiency for healthcare providers and institutions.',
    image: aiHealthImg,
    imageAlt: 'Medical Billing Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'medical-imaging-software',
    number: '12',
    title: 'Medical Imaging Software',
    description:
      'Transform diagnostics with our advanced medical imaging software, featuring AI-powered analysis, real-time 3D imaging, and cloud-based data storage. Improve accuracy, accelerate diagnostics, and enhance patient outcomes with cutting-edge imaging technology.',
    image: hospitalImg,
    imageAlt: 'Medical Imaging Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ai-ml-development',
  },
  {
    id: 'precision-medicine-software',
    number: '13',
    title: 'Precision Medicine Software',
    description:
      'Deliver personalized treatment plans with our precision medicine software, leveraging AI-driven genomics, predictive analytics, and real-time patient insights. Optimize therapy outcomes, improve disease management, and enable data-driven, patient-specific healthcare solutions.',
    image: clinicalImg,
    imageAlt: 'Precision Medicine Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ai-ml-development',
  },
  {
    id: 'healthcare-rcm-software',
    number: '14',
    title: 'Healthcare RCM Software',
    description:
      'Maximize revenue efficiency with our healthcare RCM software, automating claims management, coding, and compliance tracking. Reduce denials, optimize reimbursements, and streamline financial workflows for improved healthcare revenue cycle management.',
    image: ehrImg,
    imageAlt: 'Healthcare RCM Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'telemedicine-software',
    number: '15',
    title: 'Telemedicine Software',
    description:
      'Revolutionize virtual care with our telemedicine software, offering secure video consultations, AI-driven diagnostics, and integrated e-prescriptions. Improve accessibility, enhance patient engagement, and ensure seamless remote healthcare delivery.',
    image: pharmacyImg,
    imageAlt: 'Telemedicine Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'laboratory-information-management-system',
    number: '16',
    title: 'Laboratory Information Management System (LIMS)',
    description:
      'Optimize lab workflows with our LIMS, automating test management, sample tracking, and compliance reporting. Improve accuracy, accelerate diagnostics, and ensure seamless data exchange for efficient laboratory operations.',
    image: healthcareHeroImg,
    imageAlt: 'Laboratory Information Management System 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'nursing-homes-assisted-living-solutions',
    number: '17',
    title: 'Nursing Homes & Assisted Living Solutions',
    description:
      'Enhance senior care with our nursing home solutions, featuring patient monitoring, medication management, and automated scheduling. Improve resident safety, optimize workflows, and streamline healthcare coordination for assisted living facilities.',
    image: aiHealthImg,
    imageAlt: 'Nursing Homes & Assisted Living Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'e-prescription-erx-software',
    number: '18',
    title: 'E-Prescription (eRx) Software',
    description:
      'Ensure seamless medication management with our eRx software, automating prescription processing, reducing errors, and enhancing compliance. Enable secure e-prescriptions, real-time drug interaction checks, and seamless integration with pharmacies for improved patient safety.',
    image: hospitalImg,
    imageAlt: 'E-Prescription (eRx) Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'hl7-interface-software',
    number: '19',
    title: 'HL7 Interface Software',
    description:
      'Enable seamless, secure healthcare data exchange with HL7-compliant interoperability solutions, ensuring real-time communication between healthcare systems, streamlined clinical workflows, and enhanced patient care with automated data processing and regulatory compliance.',
    image: clinicalImg,
    imageAlt: 'HL7 Interface Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/cloud-application-development',
  },
  {
    id: 'health-information-exchange-hie-software',
    number: '20',
    title: 'Health Information Exchange (HIE) Software',
    description:
      'Enable real-time, secure healthcare data exchange to enhance coordination, streamline workflows, and improve patient outcomes with seamless interoperability, automated data sharing, and compliance with industry regulations like HIPAA and GDPR.',
    image: ehrImg,
    imageAlt: 'Health Information Exchange (HIE) Software 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/cloud-application-development',
  },
  {
    id: 'ar-vr-based-medical-solutions',
    number: '21',
    title: 'AR/VR-Based Medical Solutions',
    description:
      'Revolutionize healthcare with advanced AR/VR technology for precision diagnostics, immersive surgical simulations, remote consultations, and enhanced medical training, improving patient care, treatment outcomes, and overall healthcare efficiency.',
    image: pharmacyImg,
    imageAlt: 'AR/VR-Based Medical Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
];

/**
 * SECTION 06: How AI Supports Clinical and Administrative Teams
 */
export const HEALTHCARE_AI_USE_CASES = [
  {
    id: 'clinical-documentation',
    number: '01',
    title: 'Clinical Documentation',
    problem: 'Notes take time after each consultation.',
    aiApproach: 'With consent, draft the visit summary for correction and signature.',
    integrations: 'Visit audio and encounter template',
    benefit: 'Editing time and material omissions',
  },
  {
    id: 'imaging-worklists',
    number: '02',
    title: 'Imaging Worklists',
    problem: 'Urgent studies may wait in a busy queue.',
    aiApproach: 'Flag studies for radiologist review under a validated local protocol.',
    integrations: 'Imaging archive and worklist',
    benefit: 'Review delay and missed urgent studies',
  },
  {
    id: 'discharge-planning',
    number: '03',
    title: 'Discharge Planning',
    problem: 'Patients may need extra support after discharge.',
    aiApproach: 'Highlight documented follow-up needs for care coordinator review.',
    integrations: 'Care plans and prior admissions',
    benefit: 'Completed follow-ups by patient group',
  },
  {
    id: 'prior-authorization',
    number: '04',
    title: 'Prior Authorization',
    problem: 'Requests stall when records are incomplete.',
    aiApproach: 'Compare the submission with payer requirements and list missing documents.',
    integrations: 'Payer rules and referral records',
    benefit: 'Requests returned for missing information',
  },
  {
    id: 'patient-navigation',
    number: '05',
    title: 'Patient Navigation',
    problem: 'Patients struggle to find the right department.',
    aiApproach: 'Answer scheduling questions from approved guidance and route symptoms to clinical staff.',
    integrations: 'Service directory and scheduling rules',
    benefit: 'Successful handoffs',
  },
  {
    id: 'medication-review',
    number: '06',
    title: 'Medication Review',
    problem: 'Medication lists differ across visits.',
    aiApproach: 'Highlight discrepancies for a pharmacist to resolve before sign-off.',
    integrations: 'Prescription and dispensing records',
    benefit: 'Unresolved discrepancies',
  },
];

/**
 * SECTION 07: Healthcare Software for Different Care Settings
 */
export const HEALTHCARE_BUSINESS_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'hospitals-health-systems',
    name: 'Hospitals & Health Systems',
    badge: 'HOSPITALS & HEALTH SYSTEMS',
    solutionTitle: 'Connected Care Across Departments',
    challenge: 'A patient transfer can leave orders and results in separate systems.',
    engineering:
      "We connect admission, transfer and discharge events to the receiving team's worklist.",
    bulletPoints: [
      'Match patient records',
      'Track pending investigations',
      'Assign discharge tasks',
    ],
  },
  {
    id: 'telehealth-providers',
    name: 'Telehealth Providers',
    badge: 'TELEHEALTH PROVIDERS',
    solutionTitle: 'Virtual Visits and Continuity of Care',
    challenge: 'An online visit ends with no clear route to follow-up.',
    engineering: 'We connect booking, video and after-visit tasks in one patient journey.',
    bulletPoints: [
      'Confirm visit readiness',
      'Share signed instructions',
      'Arrange the next appointment',
    ],
  },
  {
    id: 'medtech-remote-care',
    name: 'MedTech & Remote Care',
    badge: 'MEDTECH & REMOTE CARE',
    solutionTitle: 'Device Data for Care Teams',
    challenge: 'A dashboard full of readings makes missing information hard to see.',
    engineering:
      'We link devices to the correct patient and show staff which readings need review.',
    bulletPoints: [
      'Register supported devices',
      'Flag gaps in transmission',
      'Record staff follow-up',
    ],
  },
];

/**
 * SECTION 08: Why Webkorps Is Your Trusted Partner for Cutting-Edge Healthcare Software Development Solutions
 */
export const HEALTHCARE_PARTNER_CAPABILITIES: PartnerCapabilityRow[] = [
  {
    number: '01',
    title: 'Industry Expertise',
    description:
      '10+ years of experience in developing EHR, telemedicine, and healthcare management solutions.',
  },
  {
    number: '02',
    title: 'Proven Track Record',
    description:
      'Successfully delivered 250+ custom healthcare solutions, enhancing patient care and system efficiency.',
  },
  {
    number: '03',
    title: 'End-to-End Healthcare Solutions',
    description:
      'Custom EMR, telemedicine, and remote monitoring software for seamless healthcare system integration.',
  },
  {
    number: '04',
    title: 'AI & Predictive Analytics',
    description:
      'AI-driven insights for predictive diagnostics, personalized treatment, and workflow automation.',
  },
  {
    number: '05',
    title: 'Regulatory Compliance & Security',
    description:
      'Ensures HIPAA, GDPR, and global healthcare compliance with advanced security and encryption.',
  },
  {
    number: '06',
    title: 'Scalable & Customizable Solutions',
    description: 'Future-ready healthcare software with robust security and flexible scalability.',
  },
  {
    number: '07',
    title: 'Seamless System Integration',
    description:
      'Interoperable solutions integrating with EHR, EMR, medical devices, and third-party applications.',
  },
  {
    number: '08',
    title: 'Telemedicine & Remote Healthcare',
    description:
      'Secure virtual consultations, AI-driven patient engagement, and telehealth solutions for enhanced remote healthcare accessibility.',
  },
  {
    number: '09',
    title: 'Cloud & On-Premise Deployment',
    description:
      'Choose between cloud-based or on-premise healthcare software for scalability, security, and operational flexibility.',
  },
  {
    number: '10',
    title: 'Workflow Automation & Cost Savings',
    description:
      'Automate scheduling, billing, and claims management to reduce manual workload, improve efficiency, and lower costs.',
  },
  {
    number: '11',
    title: '24/7 Support & Maintenance',
    description:
      'Dedicated healthcare IT support for continuous maintenance and system optimization.',
  },
];

/**
 * SECTION 09: Building Secure and Compliant Solutions Our Healthcare Software Development Process
 */
export const HEALTHCARE_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'hc-discovery-strategy',
    stepNumber: 1,
    title: '01. Discovery and Strategy',
    description:
      'We assess business objectives, regulatory compliance, and technology needs to craft a tailored healthcare software strategy.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'hc-design-prototyping',
    stepNumber: 2,
    title: '02. Design and Prototyping',
    description:
      'Our experts create intuitive, accessible interfaces for seamless user experiences in patient care and medical workflows.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'hc-development-integration',
    stepNumber: 3,
    title: '03. Development and Integration',
    description:
      'We build scalable, AI-powered, and interoperable healthcare solutions, ensuring seamless EHR, telehealth, and cloud integrations.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'hc-testing-qa',
    stepNumber: 4,
    title: '04. Testing and Quality Assurance',
    description:
      'Our rigorous testing ensures HIPAA, GDPR, and FDA compliance while optimizing security, performance, and usability.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'hc-deployment-launch',
    stepNumber: 5,
    title: '05. Deployment and Launch',
    description:
      'We ensure seamless deployment with EHR/EMR integration, telemedicine platforms, and medical devices for uninterrupted operations.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'hc-ongoing-support',
    stepNumber: 6,
    title: '06. Ongoing Support and Maintenance',
    description:
      'We provide 24/7 support, system updates, and AI-driven enhancements to ensure security, efficiency, and long-term scalability.',
  },
];

/**
 * SECTION 10: Measuring Improvements in Care Delivery
 */
export const HEALTHCARE_OUTCOMES: OutcomeItem[] = [
  {
    id: 'registration-time',
    number: '01',
    title: '01. Registration Time',
    description:
      'Measure the time from check-in to completed registration for digital and assisted visits.',
    image: automateImg,
    imageAlt: 'Registration time measurement 3D illustration',
  },
  {
    id: 'claim-quality',
    number: '02',
    title: '02. Claim Quality',
    description:
      'Track claims returned for missing fields or documentation and identify where the information was lost.',
    image: smarterDecisionsImg,
    imageAlt: 'Claim quality tracking 3D illustration',
  },
  {
    id: 'clinical-documentation',
    number: '03',
    title: '03. Clinical Documentation',
    description:
      'Compare time spent finalizing visit notes with the number of corrections clinicians make.',
    image: seamlessExpImg,
    imageAlt: 'Clinical documentation workflow 3D illustration',
  },
  {
    id: 'continuity-of-care',
    number: '04',
    title: '04. Continuity of Care',
    description:
      'Check whether patients complete scheduled follow-ups and review reasons for missed appointments.',
    image: scaleLimitsImg,
    imageAlt: 'Continuity of care follow-up 3D illustration',
  },
];

/**
 * SECTION 13: Everything You Need to Know: Healthcare Software Development FAQs
 */
export const HEALTHCARE_FAQS: FAQItemData[] = [
  {
    id: 'hc-faq-1',
    question: 'What is healthcare software development, and why is it essential?',
    answer:
      'Healthcare software development involves creating custom digital solutions, like telehealth platforms, AI diagnostics, and patient management systems, to enhance efficiency, patient care, and regulatory compliance in the medical industry.',
    isApproved: true,
  },
  {
    id: 'hc-faq-2',
    question: 'How much does it cost to develop healthcare software?',
    answer:
      'The cost varies based on complexity, features, security, and integrations. A basic healthcare app starts at $50,000, while an advanced AI-powered or cloud-based solution can exceed $150,000.',
    isApproved: true,
  },
  {
    id: 'hc-faq-3',
    question: 'Why is HIPAA compliance crucial in healthcare applications?',
    answer:
      'HIPAA compliance protects patient data, ensures privacy, and prevents security breaches. Without it, healthcare apps risk legal penalties and loss of trust from users and stakeholders.',
    isApproved: true,
  },
  {
    id: 'hc-faq-4',
    question: 'Which platform is ideal for healthcare app development - iOS or Android?',
    answer:
      'iOS offers robust security and seamless Apple HealthKit integration, while Android provides wider reach and flexible customization. We recommend cross-platform healthcare applications for broader user accessibility.',
    isApproved: true,
  },
  {
    id: 'hc-faq-5',
    question: 'Can healthcare apps integrate with IoT and wearables?',
    answer:
      'Yes, our healthcare apps seamlessly connect with smart wearables and IoT devices, enabling real-time health tracking, remote monitoring, and predictive analytics.',
    isApproved: true,
  },
  {
    id: 'hc-faq-6',
    question: 'Do you develop AI-powered healthcare solutions?',
    answer:
      'Absolutely! We build AI-driven healthcare apps with predictive analytics, automated diagnostics, chatbot assistance, and machine learning algorithms to optimize medical decision-making.',
    isApproved: true,
  },
];
