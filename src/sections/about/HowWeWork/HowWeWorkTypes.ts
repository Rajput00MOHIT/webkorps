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
  isReviewMode: boolean;
  isSubmitted: boolean;

  // Step 1 — Understand (Single selection + optional input)
  productType: string | null;
  ideaDescription: string;

  // Step 2 — Plan (Multiple selection + contextual input)
  capabilities: string[];
  planNotes: string;

  // Step 3 — Design (Primary selection + optional secondary preferences + optional input)
  designDirection: string | null;
  designPreferences: string[];
  designNotes: string;

  // Step 4 — Build (Multiple selection + optional custom tech input)
  techCapabilities: string[];
  customTech: string;

  // Step 5 — Test (Multiple selection)
  qualityPriorities: string[];

  // Step 6 — Deliver (Multiple selection + contact details)
  postLaunchSupport: string[];
  contact: ContactDetails;
}

export interface StepDefinition {
  step: number;
  label: string;
  badge: string;
  title: string;
  description: string;
  selectionMode: 'single' | 'multiple' | 'primary-plus';
  selectionHint: string;
  options: string[];
  secondaryOptions?: string[];
  secondaryLabel?: string;
  inputLabel?: string;
  inputPlaceholder?: string;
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
      'Custom Digital Solution',
    ],
    inputLabel: 'Tell us a little about your idea (optional)',
    inputPlaceholder: 'Briefly describe your vision, target users, or business problem...',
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
      'Custom Functionality',
    ],
    inputLabel: 'Anything specific we should consider? (optional)',
    inputPlaceholder: 'e.g., role-based access, multi-currency billing, compliance workflows...',
  },
  {
    step: 3,
    label: 'Design',
    badge: 'Step 3 of 6 • Design',
    title: 'What experience should your product deliver?',
    description:
      'Pick a primary design direction and any visual preferences that match your brand identity.',
    selectionMode: 'primary-plus',
    selectionHint: 'Choose a primary direction, plus optional preferences',
    options: [
      'Minimal & Clean',
      'Modern & Interactive',
      'Bold & Expressive',
      'Premium & Enterprise',
      'Need Design Consultation',
    ],
    secondaryLabel: 'Optional visual preferences',
    secondaryOptions: [
      'Design System & Tokens',
      'Dark Mode Support',
      'Micro-interactions',
      'Accessibility First',
    ],
    inputLabel: 'Design references or brand guidelines (optional)',
    inputPlaceholder: 'Share reference links, brand colors, or aesthetic preferences...',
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
    inputLabel: 'Any preferred technologies or existing stack? (optional)',
    inputPlaceholder: 'e.g., Next.js, Node.js, Python, PostgreSQL, AWS, Salesforce...',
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
    title: 'How should we support your product after launch?',
    description:
      'Choose how you would like Webkorps to support, optimize, and evolve your product post-launch.',
    selectionMode: 'multiple',
    selectionHint: 'Select all that apply',
    options: [
      'Monitoring & Maintenance',
      'Continuous Optimization',
      'Feature Expansion',
      'Scaling & Infrastructure',
      'Technical Support',
      'Not Sure Yet',
    ],
  },
];

export const INITIAL_WIZARD_STATE: WizardState = {
  currentStep: 1,
  highestStepReached: 1,
  isReviewMode: false,
  isSubmitted: false,
  productType: null,
  ideaDescription: '',
  capabilities: [],
  planNotes: '',
  designDirection: null,
  designPreferences: [],
  designNotes: '',
  techCapabilities: [],
  customTech: '',
  qualityPriorities: [],
  postLaunchSupport: [],
  contact: {
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    message: '',
  },
};
