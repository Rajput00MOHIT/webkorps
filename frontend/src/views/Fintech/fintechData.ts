import type { StaticImageData } from 'next/image';

// FinTech 3D Ecosystem Assets
import ekycImg from '../../assets/industries/fintech/ecosystem/Digital Onboarding & eKYC.png';
import ledgerImg from '../../assets/industries/fintech/ecosystem/Core Account & Ledger.png';
import paymentsImg from '../../assets/industries/fintech/ecosystem/Real-Time Payments.png';
import fraudImg from '../../assets/industries/fintech/ecosystem/Fraud Detection & AML.png';
import wealthImg from '../../assets/industries/fintech/ecosystem/Wealth & Algorithmic Investment.png';
import openBankingImg from '../../assets/industries/fintech/ecosystem/Open Banking & Partner APIs.png';

// Shared visuals
import fintechHeroImg from '../../assets/industries/hero-visuals/Banking.png';
import banking3dHero from '../../assets/industries/fintech.png';
import aiPreviewImg from '../../assets/services/custom-software-capabilities/Enterprise software & platforms.png';
import partnerVisualImg from '../../assets/services/custom-software-capabilities/Cloud & DevOps solutions.png';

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

export { fintechHeroImg, banking3dHero, aiPreviewImg, partnerVisualImg };

/**
 * SECTION 02: The Numbers Shaping Digital Financial Services
 */
export const FINTECH_STATS = {
  featured: {
    badge: 'GLOBAL',
    value: '68%',
    label: 'Smartphone Ownership',
    description:
      'In 2024, 68% of adults worldwide owned a smartphone, giving financial institutions a way to reach customers beyond the branch.',
    source: 'World Bank, Global Findex 2025',
  },
  secondary: [
    {
      id: 'merchant-payments',
      badge: 'DIGITAL PAYMENTS',
      value: '42%',
      label: 'Merchant Payments',
      description:
        'In 2024, 42% of adults in low- and middle-income countries paid a merchant digitally, up from 35% in 2021.',
      source: 'World Bank, Global Findex 2025',
      chartType: 'trend' as const,
    },
    {
      id: 'account-savings',
      badge: 'SAVINGS',
      value: '40%',
      label: 'Saving Through an Account',
      description:
        'In developing economies, 40% of adults saved money in a financial account in 2024, up 16 percentage points from 2021.',
      source: 'World Bank, Global Findex 2025',
      chartType: 'donut' as const,
    },
    {
      id: 'mobile-money-savings',
      badge: 'MOBILE MONEY',
      value: '10%',
      label: 'Mobile Money Savings',
      description:
        'One in ten adults in developing economies used a mobile money account to save in 2024, twice the share recorded in 2021.',
      source: 'World Bank, Global Findex 2025',
      chartType: 'bars' as const,
    },
  ],
};

/**
 * SECTION 03: From Account Opening to Connected Financial Services
 */
export interface EcosystemStage {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  image: string | StaticImageData;
}

export const FINTECH_ECOSYSTEM_STAGES: EcosystemStage[] = [
  {
    id: 'digital-onboarding-kyc',
    stepNumber: '01',
    title: 'Digital Onboarding & KYC',
    description:
      'Simplify account opening with document capture, identity verification and application tracking. Route incomplete applications to the right team.',
    image: ekycImg,
  },
  {
    id: 'core-banking-account-mgmt',
    stepNumber: '02',
    title: 'Core Banking & Account Management',
    description:
      'Manage deposits, withdrawals and transfers through a central ledger that keeps account balances consistent across branches and digital channels.',
    image: ledgerImg,
  },
  {
    id: 'realtime-payment-processing',
    stepNumber: '03',
    title: 'Real-Time Payment Processing',
    description:
      'Connect payment gateways and banking networks to process transfers, track confirmations and keep customers informed about pending transactions.',
    image: paymentsImg,
  },
  {
    id: 'fraud-detection-aml',
    stepNumber: '04',
    title: 'Fraud Detection & AML Monitoring',
    description:
      'Identify unusual payment activity across accounts and devices. Give compliance teams a single view of related transactions for investigation.',
    image: fraudImg,
  },
  {
    id: 'wealth-investment-mgmt',
    stepNumber: '05',
    title: 'Wealth & Investment Management',
    description:
      'Bring holdings, market prices and investment goals together to help advisers track portfolio performance and review changes with clients.',
    image: wealthImg,
  },
  {
    id: 'open-banking-api',
    stepNumber: '06',
    title: 'Open Banking & API Integration',
    description:
      'Enable customers to share selected account information with authorized applications and manage access directly from their banking platform.',
    image: openBankingImg,
  },
];

/**
 * SECTION 04: Operational Challenges Slowing Down Financial Institutions
 */
export const FINTECH_CHALLENGES = [
  {
    number: '01',
    title: 'Legacy Banking Infrastructure',
    description: 'Older core systems rely on overnight updates and custom integrations.',
    impact: 'New products take longer to launch, and customers may see outdated balances.',
  },
  {
    number: '02',
    title: 'Fraud & Account Takeovers',
    description: 'Separate checks for logins, new beneficiaries and transfers can miss a pattern across all three.',
    impact: 'Fraud teams spend valuable time piecing together related alerts.',
  },
  {
    number: '03',
    title: 'Complex Compliance Requirements',
    description: 'Customer verification and reporting requirements vary across products and markets.',
    impact: 'Teams repeat document checks and spend more time preparing for audits.',
  },
  {
    number: '04',
    title: 'Payment Failures & Delays',
    description: 'A provider may confirm a transaction after checkout has timed out.',
    impact: 'Customers may retry a successful payment or abandon the purchase.',
  },
  {
    number: '05',
    title: 'Manual Payment Reconciliation',
    description: 'Banks, gateways and accounting tools record fees and settlements differently.',
    impact: 'Finance teams spend hours matching payouts and resolving merchant queries.',
  },
  {
    number: '06',
    title: 'Peak Transaction Volumes',
    description: 'Salary payments and seasonal sales can put sudden pressure on transaction processing systems.',
    impact: 'Customers experience slow transfers and checkout delays.',
  },
];

/**
 * SECTION 05: Custom FinTech Solutions for Modern Financial Institutions
 */
export const FINTECH_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'banking-software-solutions',
    number: '01',
    title: 'Banking Software Solutions',
    description:
      'Empower your financial institution with our custom banking software solutions designed for secure, seamless, and fast digital banking experiences. Our FinTech banking software development services optimize banking operations, enhance user engagement, and ensure robust data security for smooth transactions.',
    image: ledgerImg,
    imageAlt: 'Banking Software Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/cloud-application-development',
  },
  {
    id: 'digital-wallet-software-solutions',
    number: '02',
    title: 'Digital Wallet Software Solutions',
    description:
      'Enhance digital payment experiences with our custom digital wallet software solutions designed for secure and quick financial transactions. Our FinTech software development services offer seamless mobile wallet integrations, ensuring improved customer convenience and operational efficiency.',
    image: paymentsImg,
    imageAlt: 'Digital Wallet Software Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'insurance-software-solutions',
    number: '03',
    title: 'Insurance Software Solutions',
    description:
      'Streamline your insurance processes with our custom insurance software development service. We offer insurance software development solutions that automate policy management, enhance claim processing, and improve customer service.',
    image: ekycImg,
    imageAlt: 'Insurance Software Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'finops-software-solutions',
    number: '04',
    title: 'FinOps Software Solutions',
    description:
      'Optimize financial management and operational efficiency with our custom FinOps software solutions. Our FinTech software development services help businesses streamline financial operations, reduce costs, and boost profitability through automation and advanced financial reporting.',
    image: fraudImg,
    imageAlt: 'FinOps Software Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ai-ml-development',
  },
  {
    id: 'crowdfunding-platform-software-solutions',
    number: '05',
    title: 'Crowdfunding Platform Software Solutions',
    description:
      'Enhance fundraising experiences with our custom crowdfunding platform software solutions designed to simplify fundraising operations. Our crowdfunding platform software solutions enable seamless project management, payment processing, and donor engagement.',
    image: wealthImg,
    imageAlt: 'Crowdfunding Platform Software Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/ai-ml-development',
  },
  {
    id: 'fintech-crm-software-solutions',
    number: '06',
    title: 'FinTech CRM Software Solutions',
    description:
      'Streamline customer interactions and financial operations with our custom FinTech CRM software solutions. Our FinTech CRM software solutions empower businesses to manage customer data, drive sales, and enhance customer satisfaction.',
    image: openBankingImg,
    imageAlt: 'FinTech CRM Software Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/cloud-application-development',
  },
  {
    id: 'payment-app-software-solutions',
    number: '07',
    title: 'Payment App Software Solutions',
    description:
      'Simplify financial transactions with our custom payment app software solutions. Our payment app software development services offer secure, fast, and seamless payment experiences across mobile and web platforms.',
    image: ledgerImg,
    imageAlt: 'Payment App Software Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/mobile-app-development',
  },
  {
    id: 'currency-exchange-platform-solutions',
    number: '08',
    title: 'Currency Exchange Platform Solutions',
    description:
      'Optimize currency exchange processes with our custom currency exchange platform software solutions. Our currency exchange software development services enable secure and efficient currency transactions, exchange rate management, and real-time currency conversions.',
    image: paymentsImg,
    imageAlt: 'Currency Exchange Platform Solutions 3D illustration',
    ctaLabel: 'Know More',
    ctaHref: '/services/cloud-application-development',
  },
];

/**
 * SECTION 06: Smarter Financial Operations with AI
 */
export const FINTECH_AI_USE_CASES = [
  {
    id: 'intelligent-fraud-detection',
    number: '01',
    title: 'Intelligent Fraud Detection',
    problem: 'Individual payment rules can miss a sequence of unusual account changes.',
    aiApproach:
      "Compare login activity, beneficiary changes and transfers against each customer's usual behavior to highlight potential account takeovers.",
    integrations: 'Banking sessions, device data and payment histories.',
    benefit: 'Help analysts prioritize linked activity and limit unnecessary payment holds.',
  },
  {
    id: 'credit-risk-assessment',
    number: '02',
    title: 'Credit Risk Assessment',
    problem: 'Traditional credit reports may give lenders an incomplete view of self-employed applicants.',
    aiApproach:
      'Identify recurring income, separate internal transfers from earnings and flag changes in repayment obligations for loan officers.',
    integrations: 'Bank statements, credit reports and loan applications.',
    benefit: 'Reduce manual statement reviews and give underwriters a clearer picture of cash flow.',
  },
  {
    id: 'aml-monitoring',
    number: '03',
    title: 'Anti-Money Laundering Monitoring',
    problem: 'Transfers across multiple accounts can hide connections between beneficiaries.',
    aiApproach:
      'Group related transactions and prepare a case summary that links each finding to the original payment record.',
    integrations: 'Customer profiles, transaction ledgers and screening data.',
    benefit: 'Reduce duplicate investigations and simplify compliance reviews.',
  },
  {
    id: 'portfolio-intelligence',
    number: '04',
    title: 'Portfolio Intelligence',
    problem: "Overlapping investments across funds make it difficult to assess a client's total exposure.",
    aiApproach:
      'Analyze holdings across portfolios and summarize changes in sector exposure for advisers to review with clients.',
    integrations: 'Market feeds, fund disclosures and client holdings.',
    benefit: 'Help advisers prepare for portfolio reviews and identify allocation changes sooner.',
  },
  {
    id: 'automated-payment-reconciliation',
    number: '05',
    title: 'Automated Payment Reconciliation',
    problem: 'A single merchant payout can include hundreds of sales, refunds and fee adjustments.',
    aiApproach:
      'Match settlement entries to orders, identify likely causes of discrepancies and route uncertain matches to finance.',
    integrations: 'Settlement files, bank statements and accounting systems.',
    benefit: 'Reduce manual matching and resolve payout queries faster.',
  },
  {
    id: 'virtual-banking-assistants',
    number: '06',
    title: 'Virtual Banking Assistants',
    problem: 'Customers often need help understanding pending charges and unfamiliar transactions.',
    aiApproach:
      'Retrieve authorized account details, explain transaction status and transfer unresolved cases to support with the relevant payment references.',
    integrations: 'Banking APIs, support policies and customer service platforms.',
    benefit: 'Give customers timely answers and reduce repeat inquiries.',
  },
];

/**
 * SECTION 07: FinTech Solutions Built Around Your Business Model
 */
export const FINTECH_BUSINESS_DOMAINS: DomainSolutionItem[] = [
  {
    id: 'digital-banks-wallets',
    name: 'Digital Banks & Wallets',
    badge: 'DIGITAL BANKS & WALLETS',
    solutionTitle: 'Digital Accounts, Virtual Cards & Mobile Payments',
    challenge:
      'Digital banks need to make account opening convenient while coordinating identity checks, card issuance and funding with banking partners.',
    engineering:
      'We develop mobile banking and wallet applications that connect customer onboarding, account management and transfers with your banking infrastructure.',
    bulletPoints: [
      'Let customers resume applications without re-entering details.',
      'Enable card activation, spending limits and instant card freezes.',
      'Forecast upcoming bills using recurring payment patterns.',
    ],
  },
  {
    id: 'payment-gateways-processors',
    name: 'Payment Gateways & Processors',
    badge: 'PAYMENT GATEWAYS & PROCESSORS',
    solutionTitle: 'Payment Routing, Merchant Portals & Settlement',
    challenge:
      'Payment providers manage multiple acquiring banks, each with different response codes, fee structures and payout schedules.',
    engineering:
      'We build payment orchestration platforms that compare eligible routes, track transaction status and reconcile merchant settlements.',
    bulletPoints: [
      'Route transactions based on availability, cost and approval history.',
      'Verify payment status before retrying a transaction.',
      'Give merchants a breakdown of fees, refunds and net payouts.',
    ],
  },
  {
    id: 'wealth-mgmt-digital-lending',
    name: 'Wealth Management & Digital Lending',
    badge: 'WEALTH MANAGEMENT & DIGITAL LENDING',
    solutionTitle: 'Loan Origination & Investment Management',
    challenge:
      'Lenders and investment advisers spend time gathering statements, checking financial records and updating customers on pending reviews.',
    engineering:
      'We develop lending portals and wealth management platforms that bring customer documents, financial data and approval workflows together.',
    bulletPoints: [
      'Capture applicant details and flag missing documents.',
      'Track repayment schedules, outstanding balances and interest.',
      'Generate portfolio reports from current holdings and market prices.',
    ],
  },
];

/**
 * SECTION 08: Why Webkorps is Your Trusted Partner for FinTech Software Development Solutions
 */
export const FINTECH_PARTNER_CAPABILITIES: PartnerCapabilityRow[] = [
  {
    number: '01',
    title: 'Extensive Industry Expertise',
    description:
      'Proven experience in developing secure and scalable FinTech software solutions tailored to specific business needs.',
  },
  {
    number: '02',
    title: 'End-to-End Development Services',
    description:
      'From ideation to deployment, we offer comprehensive FinTech software development services that streamline financial operations.',
  },
  {
    number: '03',
    title: 'AI & Blockchain Integration',
    description:
      'Enhance security, automate processes, and prevent financial fraud with AI-powered solutions and blockchain integration.',
  },
  {
    number: '04',
    title: 'Regulatory Compliance Assurance',
    description:
      'We ensure your FinTech software complies with global financial regulations, minimizing legal risks and ensuring data protection.',
  },
  {
    number: '05',
    title: 'Secure Payment Solutions',
    description:
      'Deliver seamless and secure financial transactions through our customized payment gateway solutions.',
  },
  {
    number: '06',
    title: 'Scalable & Customizable Solutions',
    description:
      'Our FinTech software development services are designed to adapt to evolving business needs and market demands.',
  },
  {
    number: '07',
    title: 'Cloud-Based Infrastructure',
    description:
      'We offer cloud-based FinTech software solutions that enable real-time data access, scalability, and operational efficiency.',
  },
  {
    number: '08',
    title: 'Fraud Detection & Risk Management',
    description:
      'Implement advanced fraud detection systems to safeguard financial data and minimize operational risks.',
  },
  {
    number: '09',
    title: 'Data-Driven Financial Insights',
    description:
      'Leverage data analytics to gain actionable insights, boost profitability, and make informed financial decisions.',
  },
  {
    number: '10',
    title: 'Seamless System Integration',
    description:
      'Our fintech solutions integrate effortlessly with your existing financial infrastructure to ensure smooth and efficient operations.',
  },
];

/**
 * SECTION 09: Our End-to-End FinTech Software Development Process for High-Performance Solutions
 */
export const FINTECH_PROCESS_STEPS: DeliveryProcessStep[] = [
  {
    ...PROVEN_DELIVERY_STEPS[0],
    id: 'ft-discovery-strategy',
    stepNumber: 1,
    title: '01. Discovery and Strategy',
    description:
      'We assess your financial business requirements, industry trends, and compliance needs to develop a customized FinTech software strategy.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[1],
    id: 'ft-design-prototyping',
    stepNumber: 2,
    title: '02. Design and Prototyping',
    description:
      'Our experts design user-centric, intuitive interfaces, ensuring smooth navigation, enhanced user experience, and streamlined financial management processes.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[2],
    id: 'ft-development-integration',
    stepNumber: 3,
    title: '03. Development and Integration',
    description:
      'We develop secure, scalable, and AI-driven FinTech solutions with seamless integration into your existing financial infrastructure for maximum efficiency.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[3],
    id: 'ft-testing-qa',
    stepNumber: 4,
    title: '04. Testing and Quality Assurance',
    description:
      'Our team conducts extensive performance, security, and compliance testing to ensure your FinTech software operates flawlessly without any vulnerabilities.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[4],
    id: 'ft-deployment-launch',
    stepNumber: 5,
    title: '05. Deployment and Launch',
    description:
      'We ensure smooth deployment of your FinTech solution, minimizing operational disruptions while ensuring high performance and scalability.',
  },
  {
    ...PROVEN_DELIVERY_STEPS[5],
    id: 'ft-ongoing-support',
    stepNumber: 6,
    title: '06. Ongoing Support and Maintenance',
    description:
      'We offer 24/7 technical support, continuous software upgrades, and security enhancements to maintain the optimal performance of your FinTech software.',
  },
];

/**
 * SECTION 10: How Connected Financial Software Supports Business Growth
 */
export const FINTECH_OUTCOMES: OutcomeItem[] = [
  {
    id: 'faster-payment-processing',
    number: '01',
    title: '01. Faster Payment Processing',
    description:
      'Choose an available provider for each transaction and keep customers informed while the bank confirms the payment.',
    image: automateImg,
    imageAlt: 'Faster payment processing 3D illustration',
  },
  {
    id: 'more-accurate-fraud-reviews',
    number: '02',
    title: '02. More Accurate Fraud Reviews',
    description:
      'Identify related account activity and prioritize higher-risk transactions so analysts can focus on cases that need intervention.',
    image: smarterDecisionsImg,
    imageAlt: 'Accurate fraud reviews 3D illustration',
  },
  {
    id: 'reliable-digital-banking',
    number: '03',
    title: '03. Reliable Digital Banking',
    description:
      'Keep essential services available during traffic spikes with capacity planning, backup routes and tested recovery procedures.',
    image: seamlessExpImg,
    imageAlt: 'Reliable digital banking 3D illustration',
  },
  {
    id: 'faster-product-launches',
    number: '04',
    title: '04. Faster Product Launches',
    description:
      'Reuse identity checks, payment integrations and reporting services when introducing a new account, card or lending product.',
    image: scaleLimitsImg,
    imageAlt: 'Faster product launches 3D illustration',
  },
];

/**
 * SECTION 14: Everything You Need to Know: FinTech Software Development FAQs
 */
export const FINTECH_FAQS: FAQItemData[] = [
  {
    id: 'ft-faq-1',
    question: 'How does Webkorps ensure data security in financial software solutions?',
    answer:
      'At Webkorps, we implement end-to-end encryption, multi-factor authentication, AI-driven fraud detection, and compliance with GDPR, CCPA, and PCI-DSS to ensure secure financial software development and safeguard sensitive data.',
    isApproved: true,
  },
  {
    id: 'ft-faq-2',
    question: 'Have you worked with enterprise-level financial institutions?',
    answer:
      'Yes, we have extensive experience collaborating with top-tier banks, FinTech enterprises, and financial institutions, delivering high-security, scalable, and regulatory-compliant financial software solutions.',
    isApproved: true,
  },
  {
    id: 'ft-faq-3',
    question: 'How does Webkorps support digital transformation in finance?',
    answer:
      'We specialize in AI-driven automation, cloud-based financial platforms, blockchain integration, and advanced analytics, enabling seamless digital transformation for banks, FinTech startups, and financial enterprises.',
    isApproved: true,
  },
  {
    id: 'ft-faq-4',
    question: 'What technologies do you use for FinTech software development?',
    answer:
      'We utilize AI, machine learning, blockchain, cloud computing, big data analytics, and IoT to develop high-performance, secure, and scalable financial applications tailored to industry needs.',
    isApproved: true,
  },
  {
    id: 'ft-faq-5',
    question: 'Can you integrate third-party banking APIs and financial systems?',
    answer:
      'Yes, we specialize in seamless third-party API integrations, including payment gateways, banking networks, credit scoring tools, fraud detection services, and open banking solutions.',
    isApproved: true,
  },
  {
    id: 'ft-faq-6',
    question: 'How do you ensure scalability in FinTech software?',
    answer:
      'We implement cloud-based infrastructure, microservices architecture, AI-driven optimizations, and API-first development to create scalable financial platforms capable of handling growing user bases and transactions.',
    isApproved: true,
  },
];
