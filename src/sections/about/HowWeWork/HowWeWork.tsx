'use client';

import React, { useState, useRef } from 'react';
import {
  UnderstandIcon,
  PlanIcon,
  DesignIcon,
  BuildIcon,
  TestIcon,
  DeliverIcon,
} from './HowWeWorkIcons';
import { HowWeWorkPreview } from './HowWeWorkPreview';
import {
  WizardState,
  STEPS_CONFIG,
  INITIAL_WIZARD_STATE,
  ContactDetails,
} from './HowWeWorkTypes';
import './HowWeWork.css';

interface ContactErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
}

export const HowWeWork: React.FC = () => {
  const [wizardState, setWizardState] = useState<WizardState>(INITIAL_WIZARD_STATE);
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);

  const activeStepConfig = STEPS_CONFIG[wizardState.currentStep - 1] || STEPS_CONFIG[0];

  // Check whether current step has required selection
  const isStepValid = (stepNum: number): boolean => {
    switch (stepNum) {
      case 1:
        return !!wizardState.productType;
      case 2:
        return wizardState.capabilities.length > 0;
      case 3:
        return !!wizardState.designDirection;
      case 4:
        return wizardState.techCapabilities.length > 0;
      case 5:
        return wizardState.qualityPriorities.length > 0;
      case 6:
        return wizardState.postLaunchSupport.length > 0;
      default:
        return false;
    }
  };

  const canContinue = isStepValid(wizardState.currentStep);

  // Toggle multi-select array helper
  const toggleArrayValue = (arr: string[], value: string): string[] =>
    arr.includes(value) ? arr.filter((item) => item !== value) : [...arr, value];

  // Primary option selection handler per step
  const handleSelectOption = (option: string) => {
    setWizardState((prev) => {
      switch (prev.currentStep) {
        case 1:
          return { ...prev, productType: option };
        case 2:
          return { ...prev, capabilities: toggleArrayValue(prev.capabilities, option) };
        case 3:
          return { ...prev, designDirection: option };
        case 4:
          return { ...prev, techCapabilities: toggleArrayValue(prev.techCapabilities, option) };
        case 5:
          return { ...prev, qualityPriorities: toggleArrayValue(prev.qualityPriorities, option) };
        case 6:
          return { ...prev, postLaunchSupport: toggleArrayValue(prev.postLaunchSupport, option) };
        default:
          return prev;
      }
    });
  };

  // Secondary design preference toggle (Step 3)
  const handleToggleDesignPref = (pref: string) => {
    setWizardState((prev) => ({
      ...prev,
      designPreferences: toggleArrayValue(prev.designPreferences, pref),
    }));
  };

  // Check if an option is selected in the active step
  const isOptionSelected = (option: string): boolean => {
    switch (wizardState.currentStep) {
      case 1:
        return wizardState.productType === option;
      case 2:
        return wizardState.capabilities.includes(option);
      case 3:
        return wizardState.designDirection === option;
      case 4:
        return wizardState.techCapabilities.includes(option);
      case 5:
        return wizardState.qualityPriorities.includes(option);
      case 6:
        return wizardState.postLaunchSupport.includes(option);
      default:
        return false;
    }
  };

  // Contextual text input value & updater per step
  const getStepTextValue = (): string => {
    switch (wizardState.currentStep) {
      case 1:
        return wizardState.ideaDescription;
      case 2:
        return wizardState.planNotes;
      case 3:
        return wizardState.designNotes;
      case 4:
        return wizardState.customTech;
      default:
        return '';
    }
  };

  const handleStepTextChange = (val: string) => {
    setWizardState((prev) => {
      switch (prev.currentStep) {
        case 1:
          return { ...prev, ideaDescription: val };
        case 2:
          return { ...prev, planNotes: val };
        case 3:
          return { ...prev, designNotes: val };
        case 4:
          return { ...prev, customTech: val };
        default:
          return prev;
      }
    });
  };

  // Navigation handlers
  const handleContinue = () => {
    if (!canContinue) return;

    if (wizardState.currentStep < 6) {
      const nextStep = wizardState.currentStep + 1;
      setWizardState((prev) => ({
        ...prev,
        currentStep: nextStep,
        highestStepReached: Math.max(prev.highestStepReached, nextStep),
      }));
    } else {
      setWizardState((prev) => ({
        ...prev,
        isReviewMode: true,
      }));
    }
  };

  const handleBack = () => {
    if (wizardState.isReviewMode) {
      setWizardState((prev) => ({
        ...prev,
        isReviewMode: false,
        currentStep: 6,
      }));
      return;
    }

    if (wizardState.currentStep > 1) {
      setWizardState((prev) => ({
        ...prev,
        currentStep: prev.currentStep - 1,
      }));
    }
  };

  const handleJumpToStep = (targetStep: number) => {
    if (targetStep <= wizardState.highestStepReached) {
      setWizardState((prev) => ({
        ...prev,
        currentStep: targetStep,
        isReviewMode: false,
      }));
    }
  };

  // Contact field change handler
  const handleContactChange = (field: keyof ContactDetails, value: string) => {
    setWizardState((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value,
      },
    }));
    if (field !== 'message' && contactErrors[field]) {
      setContactErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  // Validate contact fields before API submission
  const validateContact = (): boolean => {
    const { fullName, email, phone, companyName } = wizardState.contact;
    const errs: ContactErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errs.email = 'Please enter a valid business email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (!phone.trim() || digits.length < 7 || digits.length > 18) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!companyName.trim() || companyName.trim().length < 2) {
      errs.companyName = 'Please enter your company name.';
    }

    setContactErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit Project Brief to Webkorps Contact API
  const handleSubmitBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);

    if (!validateContact()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: wizardState.contact.fullName.trim(),
          email: wizardState.contact.email.trim(),
          phone: wizardState.contact.phone.trim(),
          companyName: wizardState.contact.companyName.trim(),
          message: wizardState.contact.message.trim(),
          brief: {
            productType: wizardState.productType,
            ideaDescription: wizardState.ideaDescription.trim(),
            capabilities: wizardState.capabilities,
            planNotes: wizardState.planNotes.trim(),
            designDirection: wizardState.designDirection,
            designPreferences: wizardState.designPreferences,
            designNotes: wizardState.designNotes.trim(),
            techCapabilities: wizardState.techCapabilities,
            customTech: wizardState.customTech.trim(),
            qualityPriorities: wizardState.qualityPriorities,
            postLaunchSupport: wizardState.postLaunchSupport,
          },
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error || 'We could not submit your brief right now. Please try again.'
        );
        return;
      }

      setWizardState((prev) => ({ ...prev, isSubmitted: true, isReviewMode: false }));
      setShowModal(true);
    } catch {
      setSubmitError('Network error while submitting your project brief. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepIcon = (step: number) => {
    switch (step) {
      case 1:
        return <UnderstandIcon />;
      case 2:
        return <PlanIcon />;
      case 3:
        return <DesignIcon />;
      case 4:
        return <BuildIcon />;
      case 5:
        return <TestIcon />;
      case 6:
        return <DeliverIcon />;
      default:
        return null;
    }
  };

  const progressWidth = wizardState.isReviewMode
    ? 100
    : Math.min(100, ((wizardState.currentStep - 1) / (STEPS_CONFIG.length - 1)) * 78 + 22);

  return (
    <section ref={sectionRef} className="wk-how-we-work" aria-labelledby="how-we-work-heading">
      <div className="site-container wk-how-we-work__container">
        {/* Section Header */}
        <div className="wk-how-we-work__header">
          <h2 id="how-we-work-heading" className="wk-how-we-work__title">
            How <span className="wk-how-we-work__title-accent">We Work</span>
          </h2>
          <p className="wk-how-we-work__subtitle">
            Explore Each Step of Our Process and See How We Build Your Digital Product.
          </p>
        </div>

        {/* Six-Step Horizontal Icon Progress Tracker */}
        <div
          className="wk-how-we-work__tracker"
          role="tablist"
          aria-label="How We Work Progress Steps"
        >
          {/* Smooth Fade Progress Gradient Fill */}
          <div
            className="wk-how-we-work__tracker-progress-bg"
            style={{ width: `${progressWidth}%` }}
            aria-hidden="true"
          />

          <div className="wk-how-we-work__tracker-track">
            {STEPS_CONFIG.map((s) => {
              const isCompleted =
                (s.step < wizardState.currentStep && isStepValid(s.step)) ||
                (wizardState.isReviewMode && isStepValid(s.step));
              const isActive = s.step === wizardState.currentStep && !wizardState.isReviewMode;
              const isClickable = s.step <= wizardState.highestStepReached;

              return (
                <button
                  key={s.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Step ${s.step}: ${s.label}${isCompleted ? ' (Completed)' : ''}`}
                  disabled={!isClickable}
                  onClick={() => handleJumpToStep(s.step)}
                  className={`wk-how-we-work__tracker-btn ${
                    isCompleted ? 'is-completed' : ''
                  } ${isActive ? 'is-active' : ''}`}
                >
                  <div className="wk-how-we-work__tracker-icon-circle">
                    {renderStepIcon(s.step)}
                    {isCompleted && !isActive && (
                      <span className="wk-how-we-work__tracker-check" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </div>
                  <span className="wk-how-we-work__tracker-label">{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Master Two-Column Wizard Area */}
        <div className="wk-how-we-work__wizard-grid">
          {/* Left Column: Six-Step Interactive Controls */}
          <div className="wk-how-we-work__controls-col">
            <div className="wk-how-we-work__step-panel" key={wizardState.currentStep}>
                <div className="wk-how-we-work__badge">{activeStepConfig.badge}</div>
                <h3 className="wk-how-we-work__step-title">{activeStepConfig.title}</h3>
                <p className="wk-how-we-work__step-desc">{activeStepConfig.description}</p>
                <span className="wk-how-we-work__selection-hint">
                  {activeStepConfig.selectionHint}
                </span>

                {/* Options Grid */}
                <div
                  className={`wk-how-we-work__options-list ${
                    activeStepConfig.selectionMode === 'multiple' ? 'is-multi' : ''
                  }`}
                  role={activeStepConfig.selectionMode === 'multiple' ? 'group' : 'radiogroup'}
                  aria-label={activeStepConfig.title}
                >
                  {activeStepConfig.options.map((option) => {
                    const isSelected = isOptionSelected(option);
                    const isMulti = activeStepConfig.selectionMode === 'multiple';

                    return (
                      <button
                        key={option}
                        type="button"
                        role={isMulti ? undefined : 'radio'}
                        aria-checked={isMulti ? undefined : isSelected}
                        aria-pressed={isMulti ? isSelected : undefined}
                        onClick={() => handleSelectOption(option)}
                        className={`wk-how-we-work__option-btn ${isSelected ? 'is-selected' : ''}`}
                      >
                        <span className="wk-how-we-work__option-indicator" aria-hidden="true">
                          {isSelected ? '✓' : ''}
                        </span>
                        <span className="wk-how-we-work__option-text">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Secondary Design Preferences (Step 3) */}
                {activeStepConfig.secondaryOptions && (
                  <div className="wk-how-we-work__secondary-group">
                    <span className="wk-how-we-work__input-label">
                      {activeStepConfig.secondaryLabel}
                    </span>
                    <div
                      className="wk-how-we-work__pref-chips"
                      role="group"
                      aria-label={activeStepConfig.secondaryLabel}
                    >
                      {activeStepConfig.secondaryOptions.map((pref) => {
                        const active = wizardState.designPreferences.includes(pref);
                        return (
                          <button
                            key={pref}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleToggleDesignPref(pref)}
                            className={`wk-how-we-work__pref-btn ${active ? 'is-selected' : ''}`}
                          >
                            {active ? '✓ ' : '+ '}
                            {pref}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Contextual Input Field (Steps 1-4) */}
                {activeStepConfig.inputLabel && (
                  <div className="wk-how-we-work__contextual-field">
                    <label
                      htmlFor={`hww-step-input-${activeStepConfig.step}`}
                      className="wk-how-we-work__input-label"
                    >
                      {activeStepConfig.inputLabel}
                    </label>
                    <textarea
                      id={`hww-step-input-${activeStepConfig.step}`}
                      rows={2}
                      value={getStepTextValue()}
                      onChange={(e) => handleStepTextChange(e.target.value)}
                      placeholder={activeStepConfig.inputPlaceholder}
                      className="wk-how-we-work__textarea"
                    />
                  </div>
                )}

                {/* Navigation Actions */}
                <div className="wk-how-we-work__nav-actions">
                  {wizardState.currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="wk-how-we-work__back-btn"
                    >
                      ← Back
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={!canContinue}
                    onClick={handleContinue}
                    className="wk-how-we-work__continue-btn"
                  >
                    <span>
                      {wizardState.currentStep === 6
                        ? 'Review My Project Brief'
                        : 'Continue'}
                    </span>
                    <span className="wk-how-we-work__btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </div>
          </div>

          {/* Right Column: Art-Directed Interactive Step Visual */}
          <div className="wk-how-we-work__preview-col">
            <HowWeWorkPreview state={wizardState} />
          </div>
        </div>
      </div>

      {/* Review & Contact Submission Popup Modal */}
      {wizardState.isReviewMode && (
        <div
          className="wk-hww-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hww-review-modal-title"
        >
          <div className="wk-hww-modal wk-hww-modal--review">
            <div className="wk-hww-modal__top">
              <div className="wk-how-we-work__badge" style={{ marginBottom: 0 }}>
                Final Review &amp; Submit
              </div>
              <button
                type="button"
                onClick={handleBack}
                className="wk-hww-modal__close"
                aria-label="Close review modal"
              >
                ×
              </button>
            </div>

            <form
              className="wk-how-we-work__review-panel"
              onSubmit={handleSubmitBrief}
              noValidate
            >
              <h3 id="hww-review-modal-title" className="wk-how-we-work__step-title">
                Share Your Project Brief
              </h3>
              <p className="wk-how-we-work__step-desc">
                Enter your contact details below and our specialists will connect with you to
                discuss your requirements.
              </p>

              {/* Contact Details Grid */}
              <div className="wk-how-we-work__contact-grid">
                <div className="wk-how-we-work__field">
                  <label htmlFor="hww-full-name" className="wk-how-we-work__input-label">
                    Full Name <span className="wk-how-we-work__req">*</span>
                  </label>
                  <input
                    id="hww-full-name"
                    type="text"
                    required
                    value={wizardState.contact.fullName}
                    onChange={(e) => handleContactChange('fullName', e.target.value)}
                    placeholder="John Doe"
                    className={`wk-how-we-work__input ${
                      contactErrors.fullName ? 'has-error' : ''
                    }`}
                  />
                  {contactErrors.fullName && (
                    <span className="wk-how-we-work__error-text">{contactErrors.fullName}</span>
                  )}
                </div>

                <div className="wk-how-we-work__field">
                  <label htmlFor="hww-email" className="wk-how-we-work__input-label">
                    Business Email <span className="wk-how-we-work__req">*</span>
                  </label>
                  <input
                    id="hww-email"
                    type="email"
                    required
                    value={wizardState.contact.email}
                    onChange={(e) => handleContactChange('email', e.target.value)}
                    placeholder="john@company.com"
                    className={`wk-how-we-work__input ${contactErrors.email ? 'has-error' : ''}`}
                  />
                  {contactErrors.email && (
                    <span className="wk-how-we-work__error-text">{contactErrors.email}</span>
                  )}
                </div>

                <div className="wk-how-we-work__field">
                  <label htmlFor="hww-phone" className="wk-how-we-work__input-label">
                    Phone Number <span className="wk-how-we-work__req">*</span>
                  </label>
                  <input
                    id="hww-phone"
                    type="tel"
                    required
                    value={wizardState.contact.phone}
                    onChange={(e) => handleContactChange('phone', e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className={`wk-how-we-work__input ${contactErrors.phone ? 'has-error' : ''}`}
                  />
                  {contactErrors.phone && (
                    <span className="wk-how-we-work__error-text">{contactErrors.phone}</span>
                  )}
                </div>

                <div className="wk-how-we-work__field">
                  <label htmlFor="hww-company" className="wk-how-we-work__input-label">
                    Company Name <span className="wk-how-we-work__req">*</span>
                  </label>
                  <input
                    id="hww-company"
                    type="text"
                    required
                    value={wizardState.contact.companyName}
                    onChange={(e) => handleContactChange('companyName', e.target.value)}
                    placeholder="Acme Corp"
                    className={`wk-how-we-work__input ${
                      contactErrors.companyName ? 'has-error' : ''
                    }`}
                  />
                  {contactErrors.companyName && (
                    <span className="wk-how-we-work__error-text">
                      {contactErrors.companyName}
                    </span>
                  )}
                </div>
              </div>

              <div className="wk-how-we-work__contextual-field">
                <label htmlFor="hww-final-message" className="wk-how-we-work__input-label">
                  Additional Notes or Message (optional)
                </label>
                <textarea
                  id="hww-final-message"
                  rows={2}
                  value={wizardState.contact.message}
                  onChange={(e) => handleContactChange('message', e.target.value)}
                  placeholder="Share your target timeline, budget range, or any other context..."
                  className="wk-how-we-work__textarea"
                />
              </div>

              {submitError && (
                <div className="wk-how-we-work__submit-error" role="alert">
                  {submitError}
                </div>
              )}

              <div className="wk-how-we-work__nav-actions">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className="wk-how-we-work__back-btn"
                >
                  ← Back
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="wk-how-we-work__continue-btn"
                >
                  {isSubmitting ? (
                    <span>Submitting Brief...</span>
                  ) : (
                    <>
                      <span>Submit My Project Brief</span>
                      <span className="wk-how-we-work__btn-arrow" aria-hidden="true">
                        →
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showModal && (
        <div
          className="wk-hww-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hww-modal-title"
        >
          <div className="wk-hww-modal">
            <div className="wk-hww-modal__icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <h3 id="hww-modal-title" className="wk-hww-modal__title">
              Thank You for Choosing Webkorps!
            </h3>

            <p className="wk-hww-modal__message">
              Your project requirements have been successfully shared with our team. We appreciate
              the opportunity to understand your vision.
            </p>

            <p className="wk-hww-modal__next">
              Our specialists will review your project brief and connect with you to discuss your
              requirements, explore the right technology approach and guide you through the next
              steps.
            </p>

            <div className="wk-hww-modal__summary">
              <div>
                <span>Product</span>
                <strong>{wizardState.productType}</strong>
              </div>
              <div>
                <span>Design</span>
                <strong>{wizardState.designDirection}</strong>
              </div>
              <div>
                <span>Capabilities</span>
                <strong>{wizardState.capabilities.length} selected</strong>
              </div>
              <div>
                <span>Engineering</span>
                <strong>{wizardState.techCapabilities.length} layers</strong>
              </div>
            </div>

            <div className="wk-hww-modal__actions">
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  setWizardState(INITIAL_WIZARD_STATE);
                }}
                className="wk-how-we-work__continue-btn"
              >
                Back to Website
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  setWizardState((prev) => ({ ...prev, isReviewMode: true }));
                }}
                className="wk-how-we-work__back-btn"
              >
                Review My Project Brief
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
