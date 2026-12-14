'use client';

import React, { useState } from 'react';
import { WizardState, STEPS_CONFIG } from './HowWeWorkTypes';

interface HowWeWorkPreviewProps {
  state: WizardState;
}

/* Crisp 1.75px stroke inline SVG icons — no emojis */
const IconBell = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const IconCart = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const IconSpark = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
  </svg>
);

const IconCheck = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconShield = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const IconCard = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);

const IconLink = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const IconHome = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);

const IconChart = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const IconLayers = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const IconZap = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const IconSmartphone = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

export const HowWeWorkPreview: React.FC<HowWeWorkPreviewProps> = ({ state }) => {
  const {
    currentStep,
    productType,
    capabilities,
    designDirection,
    techCapabilities,
    qualityPriorities,
  } = state;

  const [protoTab, setProtoTab] = useState<'home' | 'analytics' | 'actions'>('home');
  const [protoToast, setProtoToast] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState<number>(1);
  const [aiReplyVisible, setAiReplyVisible] = useState<boolean>(false);

  const activeStep = STEPS_CONFIG[currentStep - 1] || STEPS_CONFIG[0];
  const resolvedProduct = productType || 'Website';
  const themeKey = (designDirection || 'Modern & Interactive')
    .toLowerCase()
    .replace(/[^a-z]+/g, '-');

  const hasCap = (cap: string) => capabilities.includes(cap);

  const triggerProtoAction = (msg: string) => {
    setProtoToast(msg);
    setTimeout(() => setProtoToast(null), 2600);
  };

  /**
   * Clean, unified capability modules rendered inside both Mobile and Desktop UIs.
   */
  const renderCapabilityModules = (interactive: boolean, compact = false) => {
    const showKpis = hasCap('Dashboard') || hasCap('Reporting & Analytics');
    const showModulesGrid =
      hasCap('Admin Panel') ||
      hasCap('Payment Integration') ||
      hasCap('Third-party Integrations');

    return (
      <>
        {showKpis && (
          <div className="wk-proto-kpi-row">
            <div className="wk-proto-kpi">
              <span>Active Users</span>
              <strong>14.8k</strong>
            </div>
            <div className="wk-proto-kpi">
              <span>Conversion</span>
              <strong>+34%</strong>
            </div>
            {hasCap('Reporting & Analytics') && !compact && (
              <div className="wk-proto-kpi is-chart">
                <span>Weekly Trend</span>
                <div className="wk-proto-mini-bars" aria-hidden="true">
                  <i style={{ height: '42%' }} />
                  <i style={{ height: '68%' }} />
                  <i style={{ height: '54%' }} />
                  <i style={{ height: '92%' }} />
                </div>
              </div>
            )}
          </div>
        )}

        {hasCap('AI Features') && resolvedProduct !== 'AI-Powered Product' && (
          <div className="wk-proto-ai-bar">
            <span className="wk-proto-inline-icon">
              <IconSpark /> Ask AI Copilot to summarize activity...
            </span>
            {interactive && (
              <button
                type="button"
                className="wk-proto-mini-btn"
                onClick={() => setAiReplyVisible((v) => !v)}
              >
                Run
              </button>
            )}
          </div>
        )}

        {aiReplyVisible && interactive && (
          <div className="wk-proto-ai-reply">
            <IconCheck /> Workflows and conversion metrics are running within target SLA.
          </div>
        )}

        {showModulesGrid && (
          <div className={`wk-proto-mod-grid ${compact ? 'is-compact' : ''}`}>
            {hasCap('Admin Panel') && !compact && (
              <div className="wk-proto-mod-card">
                <div className="wk-proto-mod-card__top">
                  <IconShield />
                  <span>Admin Console</span>
                </div>
                <small>Role-based permissions active</small>
              </div>
            )}

            {hasCap('Payment Integration') && (
              <div className="wk-proto-mod-card is-action">
                <div className="wk-proto-mod-card__top">
                  <IconCard />
                  <span>{compact ? 'Pro • $29/mo' : 'Billing & Checkout'}</span>
                </div>
                <button
                  type="button"
                  className="wk-proto-mini-btn"
                  onClick={() => interactive && triggerProtoAction('Checkout flow verified')}
                >
                  {compact ? 'Pay' : 'Test Pay'}
                </button>
              </div>
            )}

            {hasCap('Third-party Integrations') && !compact && (
              <div className="wk-proto-mod-card">
                <div className="wk-proto-mod-card__top">
                  <IconLink />
                  <span>Connected APIs</span>
                </div>
                <small>CRM • ERP • Webhooks</small>
              </div>
            )}
          </div>
        )}
      </>
    );
  };

  /**
   * Distinct, realistic product screen for each of the 6 Step 1 categories.
   */
  const renderPrimaryProductBody = (interactive: boolean) => {
    switch (resolvedProduct) {
      case 'Website':
        return (
          <>
            <div className="wk-proto-web-hero">
              <div className="wk-proto-web-hero__copy">
                <span className="wk-proto-kicker">{designDirection || 'Brand & Marketing'}</span>
                <strong>Modern Web Experience Built to Convert</strong>
                <p>Fast, accessible pages engineered around your customer journey.</p>
                <button
                  type="button"
                  className="wk-proto-btn"
                  onClick={() => interactive && triggerProtoAction('Hero CTA clicked')}
                >
                  Book a Demo →
                </button>
              </div>
              <div className="wk-proto-web-hero__metrics">
                <div className="wk-proto-metric-tile">
                  <span>Page Speed</span>
                  <strong>99 / 100</strong>
                </div>
                <div className="wk-proto-metric-tile">
                  <span>Load Time</span>
                  <strong>0.7s LCP</strong>
                </div>
              </div>
            </div>
            <div className="wk-proto-web-features">
              <div>
                <span className="wk-proto-feat-icon"><IconZap /></span>
                <strong>Fast Load</strong>
                <span>Core Web Vitals</span>
              </div>
              <div>
                <span className="wk-proto-feat-icon"><IconSmartphone /></span>
                <strong>Responsive</strong>
                <span>Every Screen Size</span>
              </div>
              <div>
                <span className="wk-proto-feat-icon"><IconLayers /></span>
                <strong>Scalable CMS</strong>
                <span>Instant Publishing</span>
              </div>
            </div>
          </>
        );

      case 'AI-Powered Product':
        return (
          <div className="wk-proto-ai-workspace">
            <div className="wk-proto-hero-card">
              <div className="wk-proto-hero-head">
                <span className="wk-proto-kicker">AI Copilot Studio</span>
                <span className="wk-proto-pill-ok">Model Ready</span>
              </div>
              <strong>Autonomous Workflows &amp; Smart Insights</strong>
              <p>Connect private company knowledge with real-time automated actions.</p>
            </div>
            <div className="wk-proto-ai-bar">
              <span className="wk-proto-inline-icon">
                <IconSpark /> Summarize Q4 pipeline &amp; flag blockers...
              </span>
              <button
                type="button"
                className="wk-proto-mini-btn"
                onClick={() => {
                  if (interactive) {
                    setAiReplyVisible(true);
                    triggerProtoAction('AI prompt executed');
                  }
                }}
              >
                Run AI
              </button>
            </div>
            {(aiReplyVisible || interactive) && (
              <div className="wk-proto-ai-reply">
                <IconCheck /> 3 priority workflows automated • Avg response 780ms.
              </div>
            )}
          </div>
        );

      case 'Enterprise Software':
        return (
          <>
            <div className="wk-proto-ent-header">
              <div>
                <span className="wk-proto-kicker">Enterprise Operations</span>
                <strong>Department Workflow &amp; Approval Console</strong>
              </div>
              <span className="wk-proto-pill-ok">SSO Enabled</span>
            </div>
            <div className="wk-proto-ent-table">
              <div className="wk-proto-ent-row is-head">
                <span>Workflow</span>
                <span>Department</span>
                <span>Status</span>
              </div>
              <div className="wk-proto-ent-row">
                <span>Supply Dispatch Sync</span>
                <span>Operations</span>
                <span className="wk-proto-pill-ok">Active</span>
              </div>
              <div className="wk-proto-ent-row">
                <span>Quarterly Audit Export</span>
                <span>Finance</span>
                <span className="wk-proto-pill-ok">Verified</span>
              </div>
            </div>
          </>
        );

      case 'SaaS Platform':
        return (
          <>
            <div className="wk-proto-hero-card">
              <div className="wk-proto-hero-head">
                <span className="wk-proto-kicker">Multi-Tenant SaaS</span>
                <span className="wk-proto-pill-ok">99.98% Uptime</span>
              </div>
              <strong>Subscription Workspace &amp; Live Usage</strong>
              <p>Manage workspaces, billing tiers, and real-time product adoption.</p>
              {interactive && (
                <button
                  type="button"
                  className="wk-proto-btn"
                  onClick={() => triggerProtoAction('SaaS workspace action triggered')}
                >
                  Launch Workspace →
                </button>
              )}
            </div>
            <div className="wk-proto-saas-chart">
              <div className="wk-proto-saas-chart__head">
                <span>Monthly Active Workspaces</span>
                <strong>+28.4%</strong>
              </div>
              <div className="wk-proto-bars wk-proto-bars--compact" aria-hidden="true">
                <span style={{ height: '42%' }} />
                <span style={{ height: '65%' }} />
                <span style={{ height: '58%' }} />
                <span style={{ height: '82%' }} />
                <span style={{ height: '94%' }} />
              </div>
            </div>
          </>
        );

      case 'E-commerce Platform':
        return (
          <div className="wk-proto-ecom">
            <div className="wk-proto-ecom-grid">
              <div className="wk-proto-ecom-card">
                <div className="wk-proto-ecom-thumb">
                  <span className="wk-proto-ecom-badge">Best Seller</span>
                  <IconCart />
                </div>
                <strong>Minimalist Watch</strong>
                <div className="wk-proto-ecom-meta">
                  <span>$129.00</span>
                  <small>4.9 ★</small>
                </div>
                <button
                  type="button"
                  className="wk-proto-mini-btn"
                  onClick={() => {
                    if (interactive) {
                      setCartCount((c) => c + 1);
                      triggerProtoAction('Added item to cart');
                    }
                  }}
                >
                  Add to Cart
                </button>
              </div>
              <div className="wk-proto-ecom-card">
                <div className="wk-proto-ecom-thumb is-alt">
                  <span className="wk-proto-ecom-badge">Bundle</span>
                  <IconLayers />
                </div>
                <strong>Studio Audio Kit</strong>
                <div className="wk-proto-ecom-meta">
                  <span>$249.00</span>
                  <small>4.8 ★</small>
                </div>
                <button
                  type="button"
                  className="wk-proto-mini-btn"
                  onClick={() => {
                    if (interactive) {
                      setCartCount((c) => c + 1);
                      triggerProtoAction('Added bundle to cart');
                    }
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderProductMockup = (interactive: boolean) => {
    if (!productType && activeStep.step === 1) {
      return (
        <div className="wk-proto-empty">
          <div className="wk-proto-empty__frame" aria-hidden="true">
            <div className="wk-proto-empty__bar" />
            <div className="wk-proto-empty__hero" />
            <div className="wk-proto-empty__cols">
              <span />
              <span />
              <span />
            </div>
          </div>
          <p className="wk-proto-empty__text">
            Select a product category on the left to preview its live UI.
          </p>
        </div>
      );
    }

    if (resolvedProduct === 'Mobile Application') {
      return (
        <div className={`wk-proto-phone wk-proto-theme--${themeKey}`}>
          <div className="wk-proto-phone__status">
            <span>9:41</span>
            <div className="wk-proto-phone__notch" />
            <span>5G</span>
          </div>

          <div className="wk-proto-phone__header">
            <span className="wk-proto-brand">Mobile App</span>
            <div className="wk-proto-header-right">
              {hasCap('Notifications') && (
                <button
                  type="button"
                  className="wk-proto-icon-pill"
                  onClick={() => interactive && triggerProtoAction('2 new push notifications')}
                  aria-label="Notifications"
                >
                  <IconBell />
                </button>
              )}
              {hasCap('User Authentication') && <span className="wk-proto-avatar">JD</span>}
            </div>
          </div>

          <div className="wk-proto-phone__body">
            {(!interactive || protoTab === 'home') && (
              <>
                <div className="wk-proto-hero-card">
                  <span className="wk-proto-kicker">{designDirection || 'iOS & Android'}</span>
                  <strong>Good morning, Alex</strong>
                  <p>Real-time mobile workspace synced across devices.</p>
                  {interactive && (
                    <button
                      type="button"
                      className="wk-proto-btn"
                      onClick={() => triggerProtoAction('Mobile action triggered')}
                    >
                      Quick Action
                    </button>
                  )}
                </div>
                {renderCapabilityModules(interactive, true)}
              </>
            )}

            {interactive && protoTab === 'analytics' && (
              <div className="wk-proto-analytics-card">
                <strong>Live Mobile Metrics</strong>
                <div className="wk-proto-bars">
                  <span style={{ height: '42%' }} />
                  <span style={{ height: '68%' }} />
                  <span style={{ height: '55%' }} />
                  <span style={{ height: '86%' }} />
                  <span style={{ height: '94%' }} />
                </div>
              </div>
            )}

            {interactive && protoTab === 'actions' && (
              <div className="wk-proto-list-card">
                <strong>Active Modules</strong>
                <div className="wk-proto-tag-wrap">
                  {(capabilities.length > 0 ? capabilities : ['Core App']).map((c) => (
                    <span key={c} className="wk-proto-chip">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="wk-proto-phone__tabs">
            <button
              type="button"
              className={protoTab === 'home' ? 'is-active' : ''}
              onClick={() => interactive && setProtoTab('home')}
            >
              <IconHome /> Home
            </button>
            <button
              type="button"
              className={protoTab === 'analytics' ? 'is-active' : ''}
              onClick={() => interactive && setProtoTab('analytics')}
            >
              <IconChart /> Stats
            </button>
            <button
              type="button"
              className={protoTab === 'actions' ? 'is-active' : ''}
              onClick={() => interactive && setProtoTab('actions')}
            >
              <IconLayers /> Stack
            </button>
          </div>
        </div>
      );
    }

    const showSidebar =
      resolvedProduct === 'SaaS Platform' || resolvedProduct === 'Enterprise Software';

    return (
      <div className={`wk-proto-browser wk-proto-theme--${themeKey}`}>
        <div className="wk-proto-browser__top">
          <div className="wk-proto-browser__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="wk-proto-browser__nav">
            <span className="wk-proto-brand">{resolvedProduct}</span>
            {interactive && (
              <div className="wk-proto-nav-tabs">
                <button
                  type="button"
                  className={protoTab === 'home' ? 'is-active' : ''}
                  onClick={() => setProtoTab('home')}
                >
                  Overview
                </button>
                <button
                  type="button"
                  className={protoTab === 'analytics' ? 'is-active' : ''}
                  onClick={() => setProtoTab('analytics')}
                >
                  Analytics
                </button>
                <button
                  type="button"
                  className={protoTab === 'actions' ? 'is-active' : ''}
                  onClick={() => setProtoTab('actions')}
                >
                  Stack
                </button>
              </div>
            )}
          </div>
          <div className="wk-proto-header-right">
            {resolvedProduct === 'E-commerce Platform' && (
              <button
                type="button"
                className="wk-proto-icon-pill"
                onClick={() => interactive && triggerProtoAction(`Cart (${cartCount} items)`)}
                aria-label="Cart"
              >
                <IconCart /> {cartCount}
              </button>
            )}
            {hasCap('Notifications') && (
              <button
                type="button"
                className="wk-proto-icon-pill"
                onClick={() => interactive && triggerProtoAction('3 unread alerts')}
                aria-label="Notifications"
              >
                <IconBell />
              </button>
            )}
            {hasCap('User Authentication') ? (
              <span className="wk-proto-avatar">JD</span>
            ) : (
              <span className="wk-proto-cta-sm">Get Started</span>
            )}
          </div>
        </div>

        <div className="wk-proto-browser__body">
          {showSidebar && (
            <aside className="wk-proto-sidebar" aria-hidden="true">
              <span className="is-active">Overview</span>
              {hasCap('Dashboard') && <span>Metrics</span>}
              {hasCap('Admin Panel') && <span>Admin</span>}
              {hasCap('Reporting & Analytics') && <span>Reports</span>}
              {hasCap('Payment Integration') && <span>Billing</span>}
              {hasCap('Third-party Integrations') && <span>Integrations</span>}
            </aside>
          )}

          <div className="wk-proto-main">
            {(!interactive || protoTab === 'home') && (
              <>
                {renderPrimaryProductBody(interactive)}
                {renderCapabilityModules(interactive, false)}
              </>
            )}

            {interactive && protoTab === 'analytics' && (
              <div className="wk-proto-analytics-card">
                <strong>Performance &amp; Reporting View</strong>
                <div className="wk-proto-bars">
                  <span style={{ height: '38%' }} />
                  <span style={{ height: '64%' }} />
                  <span style={{ height: '52%' }} />
                  <span style={{ height: '80%' }} />
                  <span style={{ height: '96%' }} />
                </div>
                <p className="wk-proto-sub">Interactive chart powered by your selected modules.</p>
              </div>
            )}

            {interactive && protoTab === 'actions' && (
              <div className="wk-proto-list-card">
                <strong>Configured Architecture</strong>
                <div className="wk-proto-tag-wrap">
                  {capabilities.map((c) => (
                    <span key={c} className="wk-proto-chip">
                      <IconCheck /> {c}
                    </span>
                  ))}
                  {techCapabilities.map((t) => (
                    <span key={t} className="wk-proto-chip is-tech">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderBuildArchitecture = () => {
    const layers = [
      { label: 'Client Experience', items: ['Frontend Development', 'Mobile Development'] },
      { label: 'Application & APIs', items: ['Backend Development', 'API Integration'] },
      { label: 'AI & Integrations', items: ['AI & Machine Learning', 'Third-party Integrations'] },
      { label: 'Data & Cloud', items: ['Database Architecture', 'Cloud Infrastructure'] },
    ];

    return (
      <div className="wk-hww-arch-clean">
        <div className="wk-hww-arch-clean__head">
          <span>{resolvedProduct}</span>
          <strong>System Architecture Layers</strong>
        </div>
        <div className="wk-hww-arch-clean__layers">
          {layers.map((layer) => {
            const activeItems = layer.items.filter((i) => techCapabilities.includes(i));
            return (
              <div
                key={layer.label}
                className={`wk-hww-arch-clean__row ${activeItems.length > 0 ? 'is-active' : ''}`}
              >
                <span className="wk-hww-arch-clean__label">{layer.label}</span>
                <div className="wk-hww-arch-clean__pills">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className={`wk-hww-arch-clean__pill ${
                        techCapabilities.includes(item) ? 'is-selected' : ''
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderTestPreview = () => (
    <div className="wk-hww-qa-clean">
      <div className="wk-hww-qa-clean__preview">{renderProductMockup(false)}</div>
      <div className="wk-hww-qa-clean__checks">
        <span className="wk-hww-qa-clean__heading">Validation Gates</span>
        <div className="wk-hww-qa-clean__pills">
          {qualityPriorities.length > 0 ? (
            qualityPriorities.map((qa) => (
              <span key={qa} className="wk-hww-qa-clean__pill">
                <IconCheck /> {qa}
              </span>
            ))
          ) : (
            <span className="wk-hww-qa-clean__placeholder">
              Select quality priorities on the left to add validation gates.
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="wk-how-preview" aria-live="polite">
      <div className="wk-hww-clean-card">
        <div className="wk-hww-clean-card__top-meta">
          <span className="wk-hww-clean-card__step-tag">
            Step 0{activeStep.step} — {activeStep.label}
            {activeStep.step === 6 ? ' • Interactive Prototype' : ''}
          </span>
          {activeStep.step === 6 && (
            <span className="wk-hww-live-badge">
              <i aria-hidden="true" /> Clickable Preview
            </span>
          )}
        </div>

        <div className="wk-hww-clean-card__stage">
          {activeStep.step === 4
            ? renderBuildArchitecture()
            : activeStep.step === 5
            ? renderTestPreview()
            : renderProductMockup(activeStep.step === 6)}

          {protoToast && (
            <div className="wk-proto-toast" role="status">
              {protoToast}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
