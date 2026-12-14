'use client';

import React, { useState, useEffect } from 'react';
import { WizardState, STEPS_CONFIG } from './HowWeWorkTypes';

interface HowWeWorkPreviewProps {
  state: WizardState;
}

type DeviceMode = 'desktop' | 'tablet' | 'mobile';
type PreviewSection = 'overview' | 'workspace' | 'admin';

interface DemoProject {
  id: string;
  name: string;
  env: string;
  status: 'Live' | 'In Progress' | 'Review';
  progress: number;
}

interface ChartPoint {
  label: string;
  revenue: string;
  seats: number;
  pct: number;
}

const CHART_DATA: ChartPoint[] = [
  { label: 'Jan', revenue: '$31.4k', seats: 840, pct: 46 },
  { label: 'Feb', revenue: '$35.0k', seats: 920, pct: 54 },
  { label: 'Mar', revenue: '$38.6k', seats: 1010, pct: 63 },
  { label: 'Apr', revenue: '$41.8k', seats: 1095, pct: 72 },
  { label: 'May', revenue: '$44.9k', seats: 1170, pct: 84 },
  { label: 'Jun', revenue: '$48.2k', seats: 1240, pct: 95 },
];

const INITIAL_PROJECTS: DemoProject[] = [
  { id: 'p1', name: 'Customer Portal v2', env: 'Production', status: 'Live', progress: 100 },
  { id: 'p2', name: 'Billing Automation', env: 'Staging', status: 'In Progress', progress: 74 },
  { id: 'p3', name: 'Partner API Gateway', env: 'QA', status: 'Review', progress: 88 },
];

/* Crisp 1.75px stroke inline SVG icons */
const IconDesktop = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const IconTablet = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const IconMobile = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="6" y="2" width="12" height="20" rx="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const IconLock = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const IconBell = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const IconPlus = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconGrid = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const IconFolder = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
);

const IconShield = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const IconTrending = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const IconUsers = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const IconActivity = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const IconCheck = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconCard = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
);

const IconSpark = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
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

  const [device, setDevice] = useState<DeviceMode>('desktop');
  const [section, setSection] = useState<PreviewSection>('overview');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Interactive demo modals
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [demoEmail, setDemoEmail] = useState('alex@enterprise.io');

  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectEnv, setNewProjectEnv] = useState('Production');
  const [projects, setProjects] = useState<DemoProject[]>(INITIAL_PROJECTS);

  // Admin simulated toggles
  const [adminToggles, setAdminToggles] = useState({
    sso: true,
    mfa: true,
    auditLog: true,
    apiWebhooks: false,
  });

  const activeStep = STEPS_CONFIG[currentStep - 1] || STEPS_CONFIG[0];
  const resolvedProduct = productType || 'SaaS Platform';
  const productSlug = resolvedProduct.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const themeKey = (designDirection || 'Modern & Interactive')
    .toLowerCase()
    .replace(/[^a-z]+/g, '-');

  const hasCap = (cap: string) => capabilities.includes(cap);

  // Sync device automatically if user explicitly selects Mobile Application on Step 1
  useEffect(() => {
    if (productType === 'Mobile Application') {
      setDevice('mobile');
    } else if (productType && device === 'mobile') {
      setDevice('desktop');
    }
  }, [productType]);

  // Close open demo modals on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowSignInModal(false);
        setShowNewProjectModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSignedIn(true);
    setShowSignInModal(false);
    showToast(`Signed in as ${demoEmail}`);
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newProjectName.trim() || 'Q3 Growth Initiative';
    const created: DemoProject = {
      id: `p-${Date.now()}`,
      name: trimmed,
      env: newProjectEnv,
      status: 'In Progress',
      progress: 25,
    };
    setProjects((prev) => [created, ...prev]);
    setNewProjectName('');
    setShowNewProjectModal(false);
    setSection('workspace');
    showToast(`Created "${trimmed}" in Workspace`);
  };

  const metrics = [
    {
      id: 'mrr',
      label: 'Monthly Recurring Revenue',
      shortLabel: 'MRR',
      value: '$48.2k',
      trend: '+12.4%',
      context: '+$5.3k vs prior 30d',
      icon: <IconTrending />,
      spark: [40, 52, 48, 65, 78, 92],
    },
    {
      id: 'seats',
      label: 'Active Seats',
      shortLabel: 'Active Seats',
      value: '1,240',
      trend: '+8.1%',
      context: '92% weekly seat utilization',
      icon: <IconUsers />,
      spark: [50, 58, 64, 70, 82, 88],
    },
    {
      id: 'retention',
      label: 'Retention',
      shortLabel: 'Retention',
      value: '98.4%',
      trend: '+0.6%',
      context: 'Net revenue retention',
      icon: <IconShield />,
      spark: [86, 89, 91, 94, 96, 98],
    },
    {
      id: 'workflows',
      label: 'Active Workflows',
      shortLabel: 'Workflows',
      value: String(24 + (projects.length - INITIAL_PROJECTS.length)),
      trend: hasCap('AI Features') ? 'AI Active' : 'Automated',
      context: `${projects.length} workspace pipelines running`,
      icon: <IconActivity />,
      spark: [38, 46, 55, 62, 74, 80],
    },
    {
      id: 'completion',
      label: 'Completion',
      shortLabel: 'Completion',
      value: '96.4%',
      trend: 'On SLA',
      context: 'Task & deployment success',
      icon: <IconCheck />,
      spark: [72, 78, 84, 88, 92, 96],
    },
    {
      id: 'tenants',
      label: 'Tenants',
      shortLabel: 'Tenants',
      value: '12 Orgs',
      trend: '+2 new',
      context: 'Multi-tenant isolation active',
      icon: <IconGrid />,
      spark: [30, 42, 50, 66, 75, 90],
    },
  ];

  const renderOverview = () => (
    <div className="wk-pv-view" key="overview">
      <div className="wk-pv-view__head">
        <div>
          <span className="wk-pv-eyebrow">
            {resolvedProduct} • {designDirection || activeStep.label}
          </span>
          <h4 className="wk-pv-view__title">Executive Dashboard</h4>
        </div>
        <div className="wk-pv-view__actions">
          {hasCap('Payment Integration') && (
            <button
              type="button"
              className="wk-pv-chip-btn"
              onClick={() => showToast('Billing & Stripe webhooks active')}
            >
              <IconCard /> Billing Synced
            </button>
          )}
          <button
            type="button"
            className="wk-pv-primary-btn"
            onClick={() => setShowNewProjectModal(true)}
          >
            <IconPlus /> New Project
          </button>
        </div>
      </div>

      {/* 6 Preserved SaaS Metrics */}
      <div className={`wk-pv-metrics-grid is-${device}`}>
        {metrics.map((m) => {
          const isFocused = hoveredMetric === m.id;
          return (
            <div
              key={m.id}
              className={`wk-pv-metric-card ${isFocused ? 'is-focused' : ''}`}
              onMouseEnter={() => setHoveredMetric(m.id)}
              onMouseLeave={() => setHoveredMetric(null)}
              tabIndex={0}
              onFocus={() => setHoveredMetric(m.id)}
              onBlur={() => setHoveredMetric(null)}
              title={m.context}
            >
              <div className="wk-pv-metric-card__top">
                <span className="wk-pv-metric-card__label">
                  {device === 'mobile' ? m.shortLabel : m.label}
                </span>
                <span className="wk-pv-metric-card__icon">{m.icon}</span>
              </div>
              <div className="wk-pv-metric-card__val-row">
                <strong className="wk-pv-metric-card__value">{m.value}</strong>
                <span className="wk-pv-metric-card__trend">{m.trend}</span>
              </div>
              {device !== 'mobile' && (
                <div className="wk-pv-spark" aria-hidden="true">
                  {m.spark.map((h, idx) => (
                    <span key={idx} style={{ height: `${h}%` }} />
                  ))}
                </div>
              )}
              <span className="wk-pv-metric-card__sub">{m.context}</span>
            </div>
          );
        })}
      </div>

      {/* Analytics Trend Chart */}
      <div className="wk-pv-chart-card">
        <div className="wk-pv-chart-card__head">
          <div>
            <strong>Revenue &amp; Seat Growth</strong>
            <span>
              {hasCap('Reporting & Analytics')
                ? 'Live analytics module enabled'
                : '6-month simulated trajectory'}
            </span>
          </div>
          {hasCap('AI Features') && (
            <span className="wk-pv-ai-pill">
              <IconSpark /> AI Forecast +14%
            </span>
          )}
        </div>

        <div className="wk-pv-chart-bars">
          {CHART_DATA.map((pt, idx) => {
            const isHovered = hoveredBar === idx;
            return (
              <div
                key={pt.label}
                className={`wk-pv-chart-col ${isHovered ? 'is-hovered' : ''}`}
                onMouseEnter={() => setHoveredBar(idx)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                {isHovered && (
                  <div className="wk-pv-chart-tooltip">
                    <strong>{pt.revenue}</strong>
                    <span>{pt.seats.toLocaleString()} seats</span>
                  </div>
                )}
                <div className="wk-pv-chart-track">
                  <div className="wk-pv-chart-fill" style={{ height: `${pt.pct}%` }} />
                </div>
                <span className="wk-pv-chart-label">{pt.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderWorkspace = () => (
    <div className="wk-pv-view" key="workspace">
      <div className="wk-pv-view__head">
        <div>
          <span className="wk-pv-eyebrow">Workspace</span>
          <h4 className="wk-pv-view__title">Active Projects ({projects.length})</h4>
        </div>
        <button
          type="button"
          className="wk-pv-primary-btn"
          onClick={() => setShowNewProjectModal(true)}
        >
          <IconPlus /> New Project
        </button>
      </div>

      <div className="wk-pv-project-list">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="wk-pv-project-row"
            onClick={() => showToast(`Opened ${proj.name} (${proj.env})`)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showToast(`Opened ${proj.name} (${proj.env})`);
              }
            }}
          >
            <div className="wk-pv-project-row__info">
              <strong>{proj.name}</strong>
              <span>{proj.env} Environment</span>
            </div>
            <div className="wk-pv-project-row__meta">
              <div className="wk-pv-progress-bar" aria-hidden="true">
                <span style={{ width: `${proj.progress}%` }} />
              </div>
              <span
                className={`wk-pv-status-pill ${
                  proj.status === 'Live'
                    ? 'is-live'
                    : proj.status === 'Review'
                    ? 'is-review'
                    : 'is-progress'
                }`}
              >
                {proj.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {capabilities.length > 0 && (
        <div className="wk-pv-cap-strip">
          <span className="wk-pv-cap-strip__label">Configured Modules</span>
          <div className="wk-pv-cap-strip__tags">
            {capabilities.map((cap) => (
              <span key={cap} className="wk-pv-cap-tag">
                <IconCheck /> {cap}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderAdmin = () => (
    <div className="wk-pv-view" key="admin">
      <div className="wk-pv-view__head">
        <div>
          <span className="wk-pv-eyebrow">Administration</span>
          <h4 className="wk-pv-view__title">Security &amp; Tenant Controls</h4>
        </div>
        <span className="wk-pv-status-pill is-live">Demo Sandbox</span>
      </div>

      <div className="wk-pv-admin-list">
        {[
          { key: 'sso' as const, title: 'Enterprise SSO (SAML 2.0)', desc: 'Single sign-on across 12 tenant orgs' },
          { key: 'mfa' as const, title: 'Enforce Multi-Factor Auth', desc: 'Required for all Admin seats' },
          { key: 'auditLog' as const, title: 'Immutable Audit Logging', desc: 'Real-time compliance event stream' },
          { key: 'apiWebhooks' as const, title: 'Outbound API Webhooks', desc: 'Third-party event delivery' },
        ].map((item) => {
          const enabled = adminToggles[item.key];
          return (
            <div key={item.key} className="wk-pv-admin-row">
              <div>
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                className={`wk-pv-switch ${enabled ? 'is-on' : ''}`}
                onClick={() => {
                  setAdminToggles((prev) => ({ ...prev, [item.key]: !prev[item.key] }));
                  showToast(`${item.title} ${!enabled ? 'enabled' : 'disabled'}`);
                }}
              >
                <span />
              </button>
            </div>
          );
        })}
      </div>

      {(techCapabilities.length > 0 || qualityPriorities.length > 0) && (
        <div className="wk-pv-cap-strip">
          <span className="wk-pv-cap-strip__label">Architecture &amp; QA Priorities</span>
          <div className="wk-pv-cap-strip__tags">
            {techCapabilities.map((t) => (
              <span key={t} className="wk-pv-cap-tag">
                {t}
              </span>
            ))}
            {qualityPriorities.map((q) => (
              <span key={q} className="wk-pv-cap-tag is-qa">
                <IconCheck /> {q}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="wk-how-preview" aria-live="polite">
      <div className="wk-pv-shell">
        {/* A. Preview Status Header + Device Switcher */}
        <div className="wk-pv-header">
          <div className="wk-pv-header__meta">
            <span className="wk-pv-live-dot" aria-hidden="true" />
            <strong className="wk-pv-header__product">{resolvedProduct}</strong>
            <span className="wk-pv-header__pill">
              {capabilities.length > 0 ? `${capabilities.length} modules` : 'Core preview'}
            </span>
          </div>

          <div className="wk-pv-device-switch" role="group" aria-label="Preview device">
            {(
              [
                { id: 'desktop', label: 'Desktop', icon: <IconDesktop /> },
                { id: 'tablet', label: 'Tablet', icon: <IconTablet /> },
                { id: 'mobile', label: 'Mobile', icon: <IconMobile /> },
              ] as const
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={device === d.id}
                onClick={() => setDevice(d.id)}
                className={`wk-pv-device-btn ${device === d.id ? 'is-active' : ''}`}
                title={`${d.label} preview`}
              >
                {d.icon}
                <span>{d.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* B. Responsive Browser / Device Frame */}
        <div className="wk-pv-stage">
          <div className={`wk-pv-frame is-${device} wk-pv-theme--${themeKey}`}>
            {/* Browser Chrome (Desktop/Tablet) or Phone Status Bar (Mobile) */}
            {device === 'mobile' ? (
              <div className="wk-pv-phone-bar">
                <span>9:41</span>
                <span className="wk-pv-phone-notch" aria-hidden="true" />
                <span>5G</span>
              </div>
            ) : (
              <div className="wk-pv-chrome">
                <div className="wk-pv-chrome__dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="wk-pv-chrome__url">
                  <IconLock />
                  <span>app.webkorps.io/{productSlug}</span>
                </div>
                <span className="wk-pv-chrome__badge">Demo</span>
              </div>
            )}

            {/* C. Product Header */}
            <div className="wk-pv-app-header">
              <div className="wk-pv-app-header__left">
                <span className="wk-pv-brand-mark" aria-hidden="true">
                  W
                </span>
                <span className="wk-pv-brand-name">{resolvedProduct}</span>
                {device !== 'mobile' && (
                  <nav className="wk-pv-top-nav" aria-label="Product navigation">
                    <button
                      type="button"
                      className={section === 'overview' ? 'is-active' : ''}
                      onClick={() => setSection('overview')}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      className={section === 'admin' ? 'is-active' : ''}
                      onClick={() => setSection('admin')}
                    >
                      Admin
                    </button>
                  </nav>
                )}
              </div>

              <div className="wk-pv-app-header__right">
                {hasCap('Notifications') && (
                  <button
                    type="button"
                    className="wk-pv-icon-btn"
                    aria-label="Notifications"
                    onClick={() => showToast('2 new workspace notifications')}
                  >
                    <IconBell />
                    <span className="wk-pv-unread-dot" aria-hidden="true" />
                  </button>
                )}

                {isSignedIn ? (
                  <button
                    type="button"
                    className="wk-pv-avatar-btn"
                    onClick={() => {
                      setIsSignedIn(false);
                      showToast('Signed out of demo session');
                    }}
                    title="Click to sign out"
                  >
                    JD
                  </button>
                ) : (
                  <button
                    type="button"
                    className="wk-pv-signin-btn"
                    onClick={() => setShowSignInModal(true)}
                  >
                    {hasCap('User Authentication') ? 'Sign In (SSO)' : 'Sign In'}
                  </button>
                )}
              </div>
            </div>

            {/* D. App Body: Sidebar (Desktop/Tablet) + Main Content */}
            <div className="wk-pv-app-body">
              {device !== 'mobile' && (
                <aside className="wk-pv-sidebar" aria-label="Primary sidebar">
                  <button
                    type="button"
                    className={`wk-pv-side-btn ${section === 'overview' ? 'is-active' : ''}`}
                    onClick={() => setSection('overview')}
                  >
                    <IconGrid />
                    <span>Overview</span>
                  </button>
                  <button
                    type="button"
                    className={`wk-pv-side-btn ${section === 'workspace' ? 'is-active' : ''}`}
                    onClick={() => setSection('workspace')}
                  >
                    <IconFolder />
                    <span>Workspace</span>
                  </button>
                  <button
                    type="button"
                    className={`wk-pv-side-btn ${section === 'admin' ? 'is-active' : ''}`}
                    onClick={() => setSection('admin')}
                  >
                    <IconShield />
                    <span>Admin</span>
                  </button>
                </aside>
              )}

              <main className="wk-pv-main">
                {section === 'overview' && renderOverview()}
                {section === 'workspace' && renderWorkspace()}
                {section === 'admin' && renderAdmin()}
              </main>
            </div>

            {/* Mobile Bottom Navigation */}
            {device === 'mobile' && (
              <nav className="wk-pv-mobile-tabs" aria-label="Mobile navigation">
                <button
                  type="button"
                  className={section === 'overview' ? 'is-active' : ''}
                  onClick={() => setSection('overview')}
                >
                  <IconGrid />
                  <span>Overview</span>
                </button>
                <button
                  type="button"
                  className={section === 'workspace' ? 'is-active' : ''}
                  onClick={() => setSection('workspace')}
                >
                  <IconFolder />
                  <span>Workspace</span>
                </button>
                <button
                  type="button"
                  className={section === 'admin' ? 'is-active' : ''}
                  onClick={() => setSection('admin')}
                >
                  <IconShield />
                  <span>Admin</span>
                </button>
              </nav>
            )}

            {/* Sign-In Demonstration Modal */}
            {showSignInModal && (
              <div
                className="wk-pv-modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label="Demo Sign In"
                onClick={() => setShowSignInModal(false)}
              >
                <form
                  className="wk-pv-modal"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={handleSignInSubmit}
                >
                  <div className="wk-pv-modal__head">
                    <strong>Sign In to {resolvedProduct}</strong>
                    <span>Simulated demo authentication</span>
                  </div>
                  <label className="wk-pv-modal__field">
                    <span>Work Email</span>
                    <input
                      type="email"
                      required
                      value={demoEmail}
                      onChange={(e) => setDemoEmail(e.target.value)}
                    />
                  </label>
                  <label className="wk-pv-modal__field">
                    <span>Password</span>
                    <input type="password" defaultValue="••••••••••" required />
                  </label>
                  <div className="wk-pv-modal__actions">
                    <button
                      type="button"
                      className="wk-pv-btn-ghost"
                      onClick={() => setShowSignInModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="wk-pv-primary-btn">
                      Sign In
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Create Project Dialog */}
            {showNewProjectModal && (
              <div
                className="wk-pv-modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label="Create New Project"
                onClick={() => setShowNewProjectModal(false)}
              >
                <form
                  className="wk-pv-modal"
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={handleCreateProject}
                >
                  <div className="wk-pv-modal__head">
                    <strong>Create New Project</strong>
                    <span>Add a project to your demo workspace</span>
                  </div>
                  <label className="wk-pv-modal__field">
                    <span>Project Name</span>
                    <input
                      type="text"
                      placeholder="e.g., Enterprise Analytics Rollout"
                      value={newProjectName}
                      onChange={(e) => setNewProjectName(e.target.value)}
                      autoFocus
                    />
                  </label>
                  <label className="wk-pv-modal__field">
                    <span>Environment</span>
                    <select
                      value={newProjectEnv}
                      onChange={(e) => setNewProjectEnv(e.target.value)}
                    >
                      <option value="Production">Production</option>
                      <option value="Staging">Staging</option>
                      <option value="QA">QA</option>
                    </select>
                  </label>
                  <div className="wk-pv-modal__actions">
                    <button
                      type="button"
                      className="wk-pv-btn-ghost"
                      onClick={() => setShowNewProjectModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="wk-pv-primary-btn">
                      Create Project
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Toast Feedback */}
            {toast && (
              <div className="wk-pv-toast" role="status">
                <IconCheck /> {toast}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
