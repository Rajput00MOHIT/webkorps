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
  const [showFormModal, setShowFormModal] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);

  const activeStepConfig = STEPS_CONFIG[wizardState.currentStep - 1] || STEPS_CONFIG[0];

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
        return wizardState.isSubmitted;
      default:
        return false;
    }
  };

  const canContinue = isStepValid(wizardState.currentStep);

  const toggleArrayValue = (arr: string[], value: string): string[] =>
    arr.includes(value) ? arr.filter((item) => item !== value) : [...arr, value];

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
        default:
          return prev;
      }
    });
  };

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
      default:
        return false;
    }
  };

  const handleContinue = () => {
    if (!canContinue || wizardState.currentStep >= 6) return;
    const nextStep = wizardState.currentStep + 1;
    setWizardState((prev) => ({
      ...prev,
      currentStep: nextStep,
      highestStepReached: Math.max(prev.highestStepReached, nextStep),
    }));
  };

  const handleBack = () => {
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
      }));
    }
  };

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
            capabilities: wizardState.capabilities,
            designDirection: wizardState.designDirection,
            techCapabilities: wizardState.techCapabilities,
            qualityPriorities: wizardState.qualityPriorities,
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

      setWizardState((prev) => ({ ...prev, isSubmitted: true }));
      setShowFormModal(false);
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

  const progressWidth = wizardState.isSubmitted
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
          <div
            className="wk-how-we-work__tracker-progress-bg"
            style={{ width: `${progressWidth}%` }}
            aria-hidden="true"
          />

          <div className="wk-how-we-work__tracker-track">
            {STEPS_CONFIG.map((s) => {
              const isCompleted = s.step < wizardState.currentStep && isStepValid(s.step);
              const isActive = s.step === wizardState.currentStep;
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
          {/* Left Column: Steps 1-5 Options OR Step 6 Contact Form */}
          <div className="wk-how-we-work__controls-col">
            {wizardState.currentStep < 6 ? (
              <div className="wk-how-we-work__step-panel" key={wizardState.currentStep}>
                <div className="wk-how-we-work__badge">{activeStepConfig.badge}</div>
                <h3 className="wk-how-we-work__step-title">{activeStepConfig.title}</h3>
                <p className="wk-how-we-work__step-desc">{activeStepConfig.description}</p>
                <span className="wk-how-we-work__selection-hint">
                  {activeStepConfig.selectionHint}
                </span>

                <div
                  className={`wk-how-we-work__options-list ${
                    activeStepConfig.options.length >= 6 ? 'is-multi' : ''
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
                    <span>Continue</span>
                    <span className="wk-how-we-work__btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              /* Step 6 — Deliver: Checkmark + Launch Ready CTA */
              <div className="wk-how-we-work__step-panel wk-hww-launch-panel">
                <div className="wk-how-we-work__badge">{activeStepConfig.badge}</div>

                <div className="wk-hww-launch-card">
                  <div className="wk-hww-launch-card__check" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="wk-how-we-work__step-title">Your product is ready to launch</h3>
                  <p className="wk-how-we-work__step-desc">
                    All stages of your {wizardState.productType || 'digital product'} blueprint are
                    configured. Review the interactive preview or submit your brief to get started.
                  </p>

                  <div className="wk-hww-launch-summary">
                    <div>
                      <span>Product</span>
                      <strong>{wizardState.productType || 'Selected'}</strong>
                    </div>
                    <div>
                      <span>Capabilities</span>
                      <strong>{wizardState.capabilities.length} modules</strong>
                    </div>
                    <div>
                      <span>Design</span>
                      <strong>{wizardState.designDirection || 'Selected'}</strong>
                    </div>
                    <div>
                      <span>Tech &amp; QA</span>
                      <strong>
                        {wizardState.techCapabilities.length} layers •{' '}
                        {wizardState.qualityPriorities.length} checks
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="wk-how-we-work__nav-actions">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="wk-how-we-work__back-btn"
                  >
                    ← Back
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowFormModal(true)}
                    className="wk-how-we-work__continue-btn"
                  >
                    <span>Your Product Is Ready to Launch</span>
                    <span className="wk-how-we-work__btn-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Live Evolving Product UI & Interactive Step 6 Prototype */}
          <div className="wk-how-we-work__preview-col">
            <HowWeWorkPreview state={wizardState} />
          </div>
        </div>
      </div>

      {/* Step 6 Launch Form Popup Modal */}
      {showFormModal && (
        <div
          className="wk-hww-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hww-form-modal-title"
          onClick={() => !isSubmitting && setShowFormModal(false)}
        >
          <form
            className="wk-hww-modal wk-hww-form-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmitBrief}
            noValidate
          >
            <div className="wk-hww-form-modal__head">
              <div>
                <h3 id="hww-form-modal-title" className="wk-hww-modal__title">
                  Launch Your Project
                </h3>
                <p className="wk-hww-modal__message">
                  Share your contact details and we&apos;ll send your tailored blueprint right over.
                </p>
              </div>
              <button
                type="button"
                className="wk-hww-form-modal__close"
                onClick={() => setShowFormModal(false)}
                disabled={isSubmitting}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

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
                  <span className="wk-how-we-work__error-text">{contactErrors.companyName}</span>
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

            <div className="wk-hww-modal__actions wk-hww-form-modal__actions">
              <button
                type="button"
                onClick={() => setShowFormModal(false)}
                disabled={isSubmitting}
                className="wk-how-we-work__back-btn"
              >
                Cancel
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
      )}

      {/* Confirmation Popup Modal */}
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
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
