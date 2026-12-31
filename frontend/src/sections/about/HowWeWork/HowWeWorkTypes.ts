export interface ContactDetails {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  message: string;
}

export interface WizardState {
  currentStep: number;
  highestStepReached: number;
  isSubmitted: boolean;

  // Step 1 — Understand (Single selection)
  productType: string | null;

  // Step 2 — Plan (Multiple selection)
  capabilities: string[];

  // Step 3 — Design (Single selection)
  designDirection: string | null;

  // Step 4 — Build (Multiple selection)
  techCapabilities: string[];

  // Step 5 — Test (Multiple selection)
  qualityPriorities: string[];

  // Step 6 — Deliver (Contact details form)
  contact: ContactDetails;
}

export interface StepDefinition {
  step: number;
  label: string;
  badge: string;
  title: string;
  description: string;
  selectionMode: 'single' | 'multiple' | 'form';
  selectionHint: string;
  options: string[];
}

export const STEPS_CONFIG: StepDefinition[] = [
  {
    step: 1,
    label: 'Understand',
    badge: 'Step 1 of 6 • Understand',
    title: 'What would you like to build?',
    description:
      'Select your primary product category so we can shape the right digital foundation around your goals.',
    selectionMode: 'single',
    selectionHint: 'Select one primary product category',
    options: [
      'Website',
      'Mobile Application',
      'AI-Powered Product',
      'Enterprise Software',
      'SaaS Platform',
      'E-commerce Platform',
    ],
  },
  {
    step: 2,
    label: 'Plan',
    badge: 'Step 2 of 6 • Plan',
    title: 'What capabilities should your product include?',
    description:
      'Choose all core capabilities your product needs so we can map out the functional architecture.',
    selectionMode: 'multiple',
    selectionHint: 'Select all that apply',
    options: [
      'User Authentication',
      'Dashboard',
      'Payment Integration',
      'Reporting & Analytics',
      'Admin Panel',
      'Notifications',
      'Third-party Integrations',
      'AI Features',
    ],
  },
  {
    step: 3,
    label: 'Design',
    badge: 'Step 3 of 6 • Design',
    title: 'What experience should your product deliver?',
    description:
      'Pick a primary design direction that matches your brand identity and user expectations.',
    selectionMode: 'single',
    selectionHint: 'Select one design direction',
    options: [
      'Minimal & Clean',
      'Modern & Interactive',
      'Bold & Expressive',
      'Premium & Enterprise',
      'Need Design Consultation',
    ],
  },
  {
    step: 4,
    label: 'Build',
    badge: 'Step 4 of 6 • Build',
    title: 'Which technical capabilities will your project require?',
    description:
      'Select the engineering layers required to power your product reliably at scale.',
    selectionMode: 'multiple',
    selectionHint: 'Select all that apply',
    options: [
      'Frontend Development',
      'Backend Development',
      'Database Architecture',
      'API Integration',
      'Cloud Infrastructure',
      'Mobile Development',
      'Third-party Integrations',
      'AI & Machine Learning',
    ],
  },
  {
    step: 5,
    label: 'Test',
    badge: 'Step 5 of 6 • Test',
    title: 'What matters most when validating your product?',
    description:
      'Prioritize the quality assurance gates that matter most before your product goes live.',
    selectionMode: 'multiple',
    selectionHint: 'Select all that apply',
    options: [
      'Performance',
      'Security',
      'Usability',
      'Cross-device Compatibility',
      'Functional Testing',
      'Scalability',
      'Accessibility',
    ],
  },
  {
    step: 6,
    label: 'Deliver',
    badge: 'Step 6 of 6 • Deliver',
    title: 'Share Your Project Brief',
    description:
      'Enter your contact details below and our specialists will connect with you to bring your product to life.',
    selectionMode: 'form',
    selectionHint: 'Complete your details to submit',
    options: [],
  },
];

export const INITIAL_WIZARD_STATE: WizardState = {
  currentStep: 1,
  highestStepReached: 1,
  isSubmitted: false,
  productType: null,
  capabilities: [],
  designDirection: null,
  techCapabilities: [],
  qualityPriorities: [],
  contact: {
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    message: '',
  },
};
