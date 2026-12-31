export type PublishStatus = 'DRAFT' | 'PUBLISHED';
export type JobStatus = 'DRAFT' | 'OPEN' | 'CLOSED';
export type ApplicationStatus = 'NEW' | 'SHORTLISTED' | 'INTERVIEW' | 'HIRED' | 'REJECTED';

export interface BlogBlock {
  id: string;
  type: 'heading' | 'paragraph' | 'image' | 'quote' | 'list' | 'callout' | 'cta';
  text?: string;
  level?: 'h2' | 'h3';
  url?: string;
  alt?: string;
  caption?: string;
  author?: string;
  items?: string[];
  buttonLabel?: string;
  buttonUrl?: string;
}

export interface CmsBlog {
  id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  excerpt: string;
  featuredImage: string;
  blocks: BlogBlock[];
  status: PublishStatus;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string | null;
  updatedAt: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CmsCaseStudy {
  id: string;
  title: string;
  slug: string;
  client: string;
  industry: string;
  appType: 'Web Application' | 'Mobile Application' | 'Enterprise Platform';
  summary: string;
  thumbnail: string;
  metrics: CaseStudyMetric[];
  challenge: string;
  solution: string;
  results: string;
  techStack: string[];
  testimonialQuote: string;
  testimonialAuthor: string;
  testimonialRole: string;
  status: PublishStatus;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string | null;
  updatedAt: string;
}

export interface CmsJob {
  id: string;
  title: string;
  slug: string;
  department: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  workMode: 'On-site' | 'Hybrid' | 'Remote';
  location: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  status: JobStatus;
  publishedAt: string | null;
  updatedAt: string;
}

export interface CmsApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  linkedinUrl: string;
  coverNote: string;
  resumeName: string;
  resumePath: string;
  status: ApplicationStatus;
  notes: string;
  createdAt: string;
}

export type EventStatus = 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'CANCELLED' | 'ARCHIVED';
export type EventType =
  | 'Conference'
  | 'Exhibition'
  | 'Trade Show'
  | 'Webinar'
  | 'Workshop'
  | 'Summit'
  | 'Networking Event'
  | 'Other';

export type EventCtaType =
  | 'Register Now'
  | 'Schedule a Meeting'
  | 'Book a Meeting'
  | 'Contact Us'
  | 'Learn More'
  | 'External Event Website';

export interface EventHighlightItem {
  id: string;
  title: string;
  description: string;
}

export interface EventShowcasingItem {
  id: string;
  title: string;
  description: string;
  href: string;
}

export interface EventRelatedSolutionItem {
  id: string;
  title: string;
  description: string;
  href: string;
}

export interface EventSectionConfig {
  key:
  | 'hero'
  | 'intro'
  | 'about'
  | 'highlights'
  | 'showcasing'
  | 'gallery'
  | 'cta_banner'
  | 'related'
  | 'meet_us'
  | 'credibility'
  | 'recognitions'
  | 'testimonials';
  label: string;
  visible: boolean;
}

export interface HeroImageConfig {
  url: string;
  alt: string;
  width: number;
  height: number;
  posX: number;
  posY: number;
  rotate: number;
  borderRadius: number;
  fit: 'cover' | 'contain' | 'fill';
  cropZoom: number;
  cropX: number;
  cropY: number;
  visible: boolean;
}

export interface EventCountdownConfig {
  mode: 'AUTO' | 'CUSTOM';
  afterMode: 'EVENT_STARTED' | 'EVENT_LIVE' | 'CUSTOM' | 'HIDE';
  afterCustomText: string;
  customText: string;
  fontSize: number;
  fontWeight: '500' | '600' | '700' | '800';
  textColor: string;
  backgroundColor: string;
  textAlign: 'left' | 'center' | 'right';
}

export interface EventHeroConfig {
  heroLabel: string;
  headingPrefix: string;
  highlightedText: string;
  showDate: boolean;
  showLocation: boolean;
  showCountdown: boolean;
  leftImage: HeroImageConfig;
  rightImage: HeroImageConfig;
  countdown: EventCountdownConfig;
}

export interface EventIntroImageConfig {
  url: string;
  alt: string;
  widthPercent: number;
  heightPx: number;
  aspectRatio: 'auto' | '4/3' | '16/9' | '1/1' | '3/4';
  fit: 'cover' | 'contain' | 'fill';
  cropZoom: number;
  cropX: number;
  cropY: number;
  borderRadius: number;
  align: 'left' | 'center' | 'right';
}

export interface EventIntroHeadingConfig {
  text: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: '500' | '600' | '700' | '800';
  lineHeight: number;
  letterSpacing: number;
  color: string;
  align: 'left' | 'center' | 'right';
  maxWidthPx: number;
}

export interface EventIntroParagraphItem {
  id: string;
  text: string;
  fontSize: number;
  fontWeight: '400' | '500' | '600' | '700';
  lineHeight: number;
  color: string;
  align: 'left' | 'center' | 'right';
}

export interface EventIntroCtaConfig {
  label: string;
  url: string;
  linkType: 'internal' | 'external';
  openInNewTab: boolean;
  bgColor: string;
  textColor: string;
  fontSize: number;
  fontWeight: '500' | '600' | '700';
  paddingX: number;
  paddingY: number;
  borderRadius: number;
  width: 'auto' | 'full';
  showIcon: boolean;
  icon: 'arrow-up-right' | 'arrow-right' | 'calendar' | 'external-link';
  iconPosition: 'left' | 'right';
  align: 'left' | 'center' | 'right';
}

export interface EventIntroLayoutConfig {
  imagePosition: 'left' | 'right';
  imageWidthPercent: number;
  contentWidthPercent: number;
  panelBackground: string;
  panelPaddingPx: number;
  verticalAlign: 'start' | 'center' | 'end';
  horizontalAlign: 'start' | 'center' | 'end';
  overlapPx: number;
  paddingTopPx: number;
  paddingBottomPx: number;
}

export interface EventIntroConfig {
  visible: boolean;
  image: EventIntroImageConfig;
  heading: EventIntroHeadingConfig;
  paragraphs: EventIntroParagraphItem[];
  cta: EventIntroCtaConfig;
  layout: EventIntroLayoutConfig;
}

export interface EventHighlightsHeaderConfig {
  headingPrefix: string;
  highlightedText: string;
  headingSuffix: string;
  highlightColor: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: '500' | '600' | '700' | '800';
  lineHeight: number;
  align: 'left' | 'center' | 'right';
  subtitle: string;
  subtitleFontSize: number;
  subtitleFontWeight: '400' | '500' | '600';
  subtitleColor: string;
  subtitleLineHeight: number;
  bottomSpacingPx: number;
}

export interface EventHighlightCardConfig {
  id: string;
  title: string;
  description: string;
  visible: boolean;
  titleFontSize: number;
  titleFontWeight: '500' | '600' | '700' | '800';
  titleColor: string;
  descFontSize: number;
  descFontWeight: '400' | '500' | '600';
  descColor: string;
  lineHeight: number;
  widthPx: number;
  minHeightPx: number;
  bgColor: string;
  paddingPx: number;
  borderRadius: number;
  borderColor: string;
  leftBorderWidth: number;
  shadow: 'none' | 'sm' | 'md' | 'lg';
  textAlign: 'left' | 'center' | 'right';
}

export interface EventHighlightsLayoutConfig {
  preset: '3-2-centered' | '3-col' | '2-col' | '4-col' | '1-col';
  columns: number;
  cardGapPx: number;
  rowGapPx: number;
  containerMaxWidthPx: number;
  justifyContent: 'center' | 'start' | 'end';
  alignItems: 'stretch' | 'start' | 'center';
  paddingTopPx: number;
  paddingBottomPx: number;
}

export interface EventHighlightsConfig {
  visible: boolean;
  header: EventHighlightsHeaderConfig;
  layout: EventHighlightsLayoutConfig;
  cards: EventHighlightCardConfig[];
}

export interface EventShowcasingServiceImageConfig {
  url: string;
  alt: string;
  widthPercent: number;
  heightPx: number;
  aspectRatio: 'auto' | '4/3' | '16/9' | '1/1' | '3/4';
  fit: 'cover' | 'contain' | 'fill';
  cropZoom: number;
  cropX: number;
  cropY: number;
  borderRadius: number;
}

export interface EventShowcasingServiceItem {
  id: string;
  title: string;
  description: string;
  url: string;
  visible: boolean;
  image: EventShowcasingServiceImageConfig;
}

export interface EventShowcasingHeaderConfig {
  headingPrefix: string;
  highlightedText: string;
  highlightColor: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: '500' | '600' | '700' | '800';
  lineHeight: number;
  align: 'left' | 'center' | 'right';
  subtitle: string;
  subtitleFontSize: number;
  subtitleColor: string;
  bottomSpacingPx: number;
}

export interface EventShowcasingListConfig {
  fontSize: number;
  fontWeight: '400' | '500' | '600' | '700';
  textColor: string;
  activeColor: string;
  hoverColor: string;
  dividerColor: string;
  dividerThickness: number;
  itemPaddingY: number;
  itemSpacingPx: number;
}

export interface EventShowcasingLayoutConfig {
  interactionMode: 'click' | 'hover' | 'both';
  containerMaxWidthPx: number;
  leftColumnPercent: number;
  columnGapPx: number;
  verticalAlign: 'start' | 'center' | 'end';
  paddingTopPx: number;
  paddingBottomPx: number;
  backgroundColor: string;
}

export interface EventShowcasingConfig {
  visible: boolean;
  header: EventShowcasingHeaderConfig;
  list: EventShowcasingListConfig;
  layout: EventShowcasingLayoutConfig;
  items: EventShowcasingServiceItem[];
}

export interface EventCtaBannerConfig {
  visible: boolean;
  headingPrefix: string;
  highlightedText: string;
  highlightColor: string;
  headingFontFamily: string;
  headingFontSize: number;
  headingFontWeight: '500' | '600' | '700' | '800';
  headingLineHeight: number;
  headingLetterSpacing: number;
  headingColor: string;
  headingMaxWidthPx: number;
  headingAlign: 'left' | 'center' | 'right';
  description: string;
  descFontFamily: string;
  descFontSize: number;
  descFontWeight: '400' | '500' | '600';
  descLineHeight: number;
  descColor: string;
  descMaxWidthPx: number;
  descAlign: 'left' | 'center' | 'right';
  cta: EventIntroCtaConfig & { heightPx: number };
  image: {
    url: string;
    alt: string;
    widthPx: number;
    heightPx: number;
    maxWidthPx: number;
    maxHeightPx: number;
    posX: number;
    posY: number;
    fit: 'contain' | 'cover' | 'fill';
    align: 'left' | 'center' | 'right';
  };
  background: {
    type: 'gradient' | 'solid';
    solidColor: string;
    gradientStart: string;
    gradientMid: string;
    gradientEnd: string;
    gradientAngle: number;
  };
  layout: {
    minHeightPx: number;
    containerMaxWidthPx: number;
    contentWidthPercent: number;
    paddingY: number;
    paddingX: number;
    verticalAlign: 'start' | 'center' | 'end';
    borderRadius: number;
  };
}

export interface EventMeetUsConfig {
  visible: boolean;
  headingPrefix: string;
  highlightedText: string;
  highlightColor: string;
  headingFontFamily: string;
  headingFontSize: number;
  headingFontWeight: '500' | '600' | '700' | '800';
  headingLineHeight: number;
  headingColor: string;
  headingAlign: 'left' | 'center' | 'right';
  description: string;
  descFontSize: number;
  descFontWeight: '400' | '500' | '600';
  descLineHeight: number;
  descColor: string;
  descMaxWidthPx: number;
  showCta: boolean;
  cta: EventIntroCtaConfig;
  paddingTopPx: number;
  paddingBottomPx: number;
  containerMaxWidthPx: number;
}

export interface EventCredibilityStatItem {
  id: string;
  value: string;
  prefix: string;
  suffix: string;
  label: string;
  description: string;
  icon: string;
  visible: boolean;
}

export interface EventCredibilityConfig {
  visible: boolean;
  iconType: 'brand' | 'custom' | 'none';
  iconUrl: string;
  heading: string;
  headingFontFamily: string;
  headingFontSize: number;
  headingFontWeight: '500' | '600' | '700' | '800';
  headingColor: string;
  description: string;
  descFontSize: number;
  descColor: string;
  align: 'left' | 'center' | 'right';
  numberFontSize: number;
  numberFontWeight: '600' | '700' | '800';
  numberColor: string;
  labelFontSize: number;
  labelColor: string;
  columns: number;
  containerMaxWidthPx: number;
  containerBg: string;
  containerPaddingPx: number;
  borderRadius: number;
  shadow: 'none' | 'sm' | 'md' | 'lg';
  dividerColor: string;
  dividerThickness: number;
  statsGapPx: number;
  paddingTopPx: number;
  paddingBottomPx: number;
  stats: EventCredibilityStatItem[];
}

export interface EventRecognitionItem {
  id: string;
  text: string;
  description: string;
  url: string;
  icon: 'check' | 'award' | 'shield' | 'star' | 'none';
  imageUrl: string;
  visible: boolean;
}

export interface EventRecognitionsConfig {
  visible: boolean;
  headingPrefix: string;
  highlightedText: string;
  highlightColor: string;
  headingFontFamily: string;
  headingFontSize: number;
  headingFontWeight: '500' | '600' | '700' | '800';
  headingColor: string;
  subtitle: string;
  subtitleFontSize: number;
  subtitleColor: string;
  align: 'left' | 'center' | 'right';
  preset: '1-col' | '2-col' | '3-col' | '4-col';
  columns: number;
  cardGapPx: number;
  rowGapPx: number;
  containerMaxWidthPx: number;
  cardTextFontFamily: string;
  cardTextFontSize: number;
  cardTextFontWeight: '400' | '500' | '600' | '700';
  cardTextColor: string;
  iconColor: string;
  iconBg: string;
  cardBg: string;
  borderColor: string;
  bottomBorderThickness: number;
  borderRadius: number;
  cardPaddingPx: number;
  cardMinHeightPx: number;
  shadow: 'none' | 'sm' | 'md' | 'lg';
  paddingTopPx: number;
  paddingBottomPx: number;
  items: EventRecognitionItem[];
}

export interface CmsEvent {
  id: string;
  name: string;
  slug: string;
  eventType: EventType;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  organizer: string;
  location: string;
  city: string;
  country: string;
  venue: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  timezone: string;
  heroImage: string;
  featuredImage: string;
  gallery: string[];
  ctaLabel: string;
  ctaUrl: string;
  ctaType: EventCtaType;
  ctaNewTab: boolean;
  contactEmail: string;
  highlights: EventHighlightItem[];
  showcasing: EventShowcasingItem[];
  relatedSolutions: EventRelatedSolutionItem[];
  sections: EventSectionConfig[];
  heroConfig: EventHeroConfig;
  introConfig: EventIntroConfig;
  aboutConfig: EventIntroConfig;
  highlightsConfig: EventHighlightsConfig;
  showcasingConfig: EventShowcasingConfig;
  ctaBannerConfig: EventCtaBannerConfig;
  meetUsConfig: EventMeetUsConfig;
  credibilityConfig: EventCredibilityConfig;
  recognitionsConfig: EventRecognitionsConfig;
  isFeatured: boolean;
  showOnLanding: boolean;
  showInFooter: boolean;
  status: EventStatus;
  scheduledAt: string | null;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  canonicalUrl: string;
  socialTitle: string;
  socialDescription: string;
  publishedAt: string | null;
  updatedAt: string;
}

export interface CmsEventRevision {
  id: string;
  eventId: string;
  revisionNumber: number;
  summary: string;
  snapshotJson: string;
  createdAt: string;
}

export type TechnologyStatus = 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED';

export type TechnologySectionType =
  | 'overview'
  | 'why_choose'
  | 'services'
  | 'features'
  | 'advantages'
  | 'process'
  | 'tools'
  | 'use_cases'
  | 'industries'
  | 'case_studies'
  | 'faqs'
  | 'related_technologies'
  | 'final_cta';

export interface TechnologyHeroConfig {
  badgeText: string;
  showBadge: boolean;
  badgeBg: string;
  badgeColor: string;
  badgeFontSize: number;
  badgePaddingX: number;
  badgePaddingY: number;
  badgeRadius: number;
  iconUrl: string;
  showIcon: boolean;
  iconWidth: number;
  iconHeight: number;
  iconPosition: 'inline-left' | 'above-heading' | 'inline-right';
  headingText: string;
  highlightedText: string;
  highlightColor: string;
  headingFontFamily: string;
  headingFontSize: number;
  headingFontWeight: '500' | '600' | '700' | '800';
  headingLineHeight: number;
  headingLetterSpacing: number;
  headingColor: string;
  headingAlign: 'left' | 'center' | 'right';
  headingMaxWidthPx: number;
  showCursor: boolean;
  descriptionText: string;
  descFontSize: number;
  descColor: string;
  descLineHeight: number;
  descMaxWidthPx: number;
  descAlign: 'left' | 'center' | 'right';
  ctaLabel: string;
  ctaUrl: string;
  ctaLinkType: 'internal' | 'external';
  ctaOpenInNewTab: boolean;
  ctaBgColor: string;
  ctaTextColor: string;
  ctaFontSize: number;
  ctaPaddingX: number;
  ctaPaddingY: number;
  ctaRadius: number;
  ctaShowIcon: boolean;
  containerMaxWidthPx: number;
  minHeightPx: number;
  paddingTopPx: number;
  paddingBottomPx: number;
  contentAlign: 'left' | 'center' | 'right';
  elementGapPx: number;
  bgMode: 'shared' | 'solid' | 'gradient';
  bgColor: string;
}

export interface TechnologySectionCardItem {
  id: string;
  title: string;
  description: string;
  url?: string;
}

export interface TechnologySectionItem {
  id: string;
  type: TechnologySectionType;
  label: string;
  visible: boolean;
  heading: string;
  highlightedText: string;
  subheading: string;
  body: string;
  layout: 'grid-3' | 'grid-2' | 'split-left' | 'split-right' | 'list' | 'banner';
  backgroundColor: string;
  headingColor: string;
  textColor: string;
  paddingTopPx: number;
  paddingBottomPx: number;
  imageUrl: string;
  imageAlt: string;
  imageWidthPercent: number;
  imageHeightPx: number;
  imageFit: 'cover' | 'contain' | 'fill';
  ctaLabel: string;
  ctaUrl: string;
  items: TechnologySectionCardItem[];
}

export interface TechnologyOverviewConfig {
  visible: boolean;
  image: EventIntroImageConfig;
  background: {
    type: 'gradient' | 'solid' | 'image';
    solidColor: string;
    gradientStart: string;
    gradientEnd: string;
    gradientAngle: number;
    bgImageUrl: string;
    bgPosition: string;
    overlayOpacity: number;
  };
  heading: EventIntroHeadingConfig & {
    highlightedText: string;
    highlightColor: string;
  };
  paragraphs: EventIntroParagraphItem[];
  cta: EventIntroCtaConfig & { heightPx: number };
  layout: EventIntroLayoutConfig & {
    columnGapPx: number;
    minHeightPx: number;
  };
}

export interface TechnologyWhyChooseCardConfig {
  id: string;
  title: string;
  description: string;
  icon: string;
  url: string;
  visible: boolean;
  titleFontFamily: string;
  titleFontSize: number;
  titleFontWeight: '500' | '600' | '700' | '800';
  titleColor: string;
  descFontFamily: string;
  descFontSize: number;
  descFontWeight: '400' | '500' | '600';
  descColor: string;
  lineHeight: number;
  textAlign: 'left' | 'center' | 'right';
  bgColor: string;
  widthPx: number;
  minHeightPx: number;
  paddingPx: number;
  borderColor: string;
  leftBorderWidth: number;
  borderRadius: number;
  shadow: 'none' | 'sm' | 'md' | 'lg';
  contentAlign: 'start' | 'center' | 'end';
}

export interface TechnologyWhyChooseConfig {
  visible: boolean;
  header: {
    headingText: string;
    highlightedText: string;
    highlightColor: string;
    fontFamily: string;
    fontSize: number;
    fontWeight: '500' | '600' | '700' | '800';
    lineHeight: number;
    letterSpacing: number;
    color: string;
    align: 'left' | 'center' | 'right';
    maxWidthPx: number;
    subtitle: string;
    subtitleFontFamily: string;
    subtitleFontSize: number;
    subtitleFontWeight: '400' | '500' | '600';
    subtitleLineHeight: number;
    subtitleColor: string;
    subtitleAlign: 'left' | 'center' | 'right';
    subtitleMaxWidthPx: number;
  };
  layout: {
    preset: '3-col' | '2-col' | '4-col' | '1-col';
    columns: number;
    cardGapPx: number;
    rowGapPx: number;
    containerMaxWidthPx: number;
    justifyContent: 'center' | 'start' | 'end';
    headerToCardsGapPx: number;
    paddingTopPx: number;
    paddingBottomPx: number;
    bgColor: string;
  };
  cards: TechnologyWhyChooseCardConfig[];
}

export interface TechnologyServiceAccordionItem {
  id: string;
  title: string;
  description: string;
  visible: boolean;
}

export interface TechnologyServicesConfig {
  visible: boolean;
  allowMultipleOpen: boolean;
  defaultOpenId: string;
  header: {
    headingText: string;
    highlightedText: string;
    highlightColor: string;
    fontFamily: string;
    fontSize: number;
    fontWeight: '500' | '600' | '700' | '800';
    lineHeight: number;
    color: string;
    subtitle: string;
    subtitleFontSize: number;
    subtitleFontWeight: '400' | '500' | '600';
    subtitleLineHeight: number;
    subtitleColor: string;
    headerBg: string;
    headerPaddingY: number;
  };
  style: {
    titleFontFamily: string;
    titleFontSize: number;
    titleFontWeight: '400' | '500' | '600' | '700';
    titleColor: string;
    expandedTitleColor: string;
    descFontSize: number;
    descFontWeight: '400' | '500' | '600';
    descLineHeight: number;
    descColor: string;
    dividerColor: string;
    dividerThickness: number;
    itemPaddingY: number;
    itemPaddingX: number;
    itemSpacingPx: number;
    itemMinHeightPx: number;
    expandedTopGapPx: number;
    iconSize: number;
    iconColor: string;
    iconBg: string;
    iconWidthPx: number;
    iconHeightPx: number;
  };
  layout: {
    containerMaxWidthPx: number;
    accordionTopPx: number;
    accordionBottomPx: number;
    bgColor: string;
  };
  items: TechnologyServiceAccordionItem[];
}

export interface TechnologyDeliveryProcessStepConfig {
  id: string;
  title: string;
  description: string;
  iconKey:
    | 'product-vision'
    | 'discovery-requirements'
    | 'architecture-ux'
    | 'agile-development'
    | 'testing-validation'
    | 'launch-improvement';
  visible: boolean;
}

export interface TechnologyDeliveryProcessConfig {
  visible: boolean;
  headingText: string;
  highlightedText: string;
  subtitle: string;
  steps: TechnologyDeliveryProcessStepConfig[];
}

export interface TechnologyStackLogoItem {
  id: string;
  name: string;
  label: string;
  builtinIconId: string;
  logoUrl: string;
  alt: string;
  description?: string;
  visible: boolean;
}

export interface TechnologyStackCategoryConfig {
  id: string;
  name: string;
  panelTitle: string;
  description: string;
  visible: boolean;
  technologies: TechnologyStackLogoItem[];
}

export interface TechnologyFutureReadyConfig {
  visible: boolean;
  headingText: string;
  highlightedText: string;
  subtitle: string;
  defaultActiveCategoryId: string;
  categories: TechnologyStackCategoryConfig[];
}

export type TechnologyBenefitLayoutPreset = 'alternating' | 'text-left' | 'image-left' | 'text-only';

export interface TechnologyBenefitImageConfig {
  url: string;
  alt: string;
  widthPercent: number;
  heightPx: number;
  aspectRatio: 'auto' | '16/9' | '4/3' | '3/2' | '1/1';
  fit: 'cover' | 'contain' | 'fill';
  cropZoom: number;
  cropX: number;
  cropY: number;
  borderRadius: number;
  align: 'left' | 'center' | 'right';
}

export interface TechnologyBenefitItemConfig {
  id: string;
  title: string;
  description: string;
  detailedDescription?: string;
  visible: boolean;
  layoutOverride: 'inherit' | TechnologyBenefitLayoutPreset;
  image: TechnologyBenefitImageConfig;
}

export interface TechnologyBenefitsConfig {
  visible: boolean;
  header: {
    headingText: string;
    highlightedText: string;
    highlightColor: string;
    fontFamily: string;
    fontSize: number;
    fontWeight: string;
    lineHeight: number;
    letterSpacing: number;
    color: string;
    align: 'left' | 'center' | 'right';
    maxWidthPx: number;
    subtitle: string;
    subtitleFontFamily: string;
    subtitleFontSize: number;
    subtitleFontWeight: string;
    subtitleLineHeight: number;
    subtitleColor: string;
    subtitleAlign: 'left' | 'center' | 'right';
    subtitleMaxWidthPx: number;
  };
  typography: {
    titleFontFamily: string;
    titleFontSize: number;
    titleFontWeight: string;
    titleLineHeight: number;
    titleColor: string;
    titleMaxWidthPx: number;
    descFontFamily: string;
    descFontSize: number;
    descFontWeight: string;
    descLineHeight: number;
    descColor: string;
    descMaxWidthPx: number;
  };
  layout: {
    preset: TechnologyBenefitLayoutPreset;
    textColumnWidthPercent: number;
    imageColumnWidthPercent: number;
    columnGapPx: number;
    rowGapPx: number;
    headerToListGapPx: number;
    paddingTopPx: number;
    paddingBottomPx: number;
    verticalAlign: 'start' | 'center' | 'end';
    bgColor: string;
    containerMaxWidthPx: number;
  };
  items: TechnologyBenefitItemConfig[];
}

export interface CmsTechnology {
  id: string;
  name: string;
  slug: string;
  previousSlugs: string[];
  category: string;
  shortDescription: string;
  fullDescription: string;
  logoUrl: string;
  featuredImage: string;
  showOnListing: boolean;
  status: TechnologyStatus;
  scheduledAt: string | null;
  heroConfig: TechnologyHeroConfig;
  overviewConfig: TechnologyOverviewConfig;
  whyChooseConfig: TechnologyWhyChooseConfig;
  servicesConfig: TechnologyServicesConfig;
  deliveryProcessConfig: TechnologyDeliveryProcessConfig;
  futureReadyConfig: TechnologyFutureReadyConfig;
  benefitsConfig: TechnologyBenefitsConfig;
  sections: TechnologySectionItem[];
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  noIndex: boolean;
  publishedAt: string | null;
  updatedAt: string;
}

export interface CmsTechnologyRevision {
  id: string;
  technologyId: string;
  revisionNumber: number;
  summary: string;
  snapshotJson: string;
  createdAt: string;
}
