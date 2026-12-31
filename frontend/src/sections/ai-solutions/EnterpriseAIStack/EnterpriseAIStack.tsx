'use client';

import React, { useState } from 'react';
import chatgptImg from '../../../assets/ai-solutions/ai-cloud-stack/image 399.png';
import claudeImg from '../../../assets/ai-solutions/ai-cloud-stack/image 400.png';
import perplexityImg from '../../../assets/ai-solutions/ai-cloud-stack/image 401.png';
import notebooklmImg from '../../../assets/ai-solutions/ai-cloud-stack/image 402.png';
import { getImgSrc } from '../../../utils/image';
import './EnterpriseAIStack.css';

const STAGES = [
  'Gathering & Research',
  'UI/UX Design',
  'Frontend & Backend Dev',
  'QA & Testing',
  'DevOps & Deployment',
  'Project Management',
  'Graphics & Creative Production',
  'SEO & Content Delivery',
] as const;

type StageKey = (typeof STAGES)[number];

interface StageToolLogo {
  id: string;
  name: string;
  image?: any;
  alt?: string;
  icon?: React.ReactNode;
}

const STAGE_TOOLS: Record<StageKey, StageToolLogo[]> = {
  'Gathering & Research': [
    { id: 'chatgpt', name: 'ChatGPT', image: chatgptImg, alt: 'ChatGPT logo' },
    { id: 'claude', name: 'Claude', image: claudeImg, alt: 'Claude logo' },
    { id: 'perplexity', name: 'perplexity', image: perplexityImg, alt: 'perplexity logo' },
    { id: 'notebooklm', name: 'NotebookLM', image: notebooklmImg, alt: 'NotebookLM logo' },
  ],
  'UI/UX Design': [
    {
      id: 'figma',
      name: 'Figma AI',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5Z" fill="#F24E1E" />
          <path d="M12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2Z" fill="#FF7262" />
          <path d="M12 8.5h3.5a3.25 3.25 0 1 1 0 6.5H12V8.5Z" fill="#1ABCFE" />
          <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 1 1 0-6.5Z" fill="#A259FF" />
          <path d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25Z" fill="#0ACF83" />
        </svg>
      ),
    },
    {
      id: 'framer',
      name: 'Framer',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16v6H12L4 3Z" fill="#0F172A" />
          <path d="M4 9h8l8 6H4V9Z" fill="#1887C9" />
          <path d="M4 15h8v6l-8-6Z" fill="#0F172A" />
        </svg>
      ),
    },
    {
      id: 'v0',
      name: 'v0 by Vercel',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#0F172A" />
          <path
            d="M6.5 8.5L10.2 15.5H12L8.3 8.5H6.5ZM13.5 8.5C15.4 8.5 16.8 9.8 16.8 12C16.8 14.2 15.4 15.5 13.5 15.5C11.6 15.5 10.2 14.2 10.2 12C10.2 9.8 11.6 8.5 13.5 8.5ZM13.5 10.1C12.5 10.1 11.9 10.8 11.9 12C11.9 13.2 12.5 13.9 13.5 13.9C14.5 13.9 15.1 13.2 15.1 12C15.1 10.8 14.5 10.1 13.5 10.1Z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      id: 'relume',
      name: 'Relume',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#6366F1" />
          <path
            d="M12 6.8L16.5 9.4V14.6L12 17.2L7.5 14.6V9.4L12 6.8Z"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M12 12L16.5 9.4M12 12V17.2M12 12L7.5 9.4" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      ),
    },
  ],
  'Frontend & Backend Dev': [
    {
      id: 'cursor',
      name: 'Cursor',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25L12 2.5Z" fill="#0F172A" />
          <path d="M12 2.5L20.5 7.25L12 12L3.5 7.25L12 2.5Z" fill="#334155" />
          <path d="M12 12L20.5 7.25V16.75L12 21.5V12Z" fill="#1E293B" />
          <path d="M12 6.5L16.5 12L12 17.5L7.5 12L12 6.5Z" fill="#FFFFFF" opacity="0.9" />
        </svg>
      ),
    },
    {
      id: 'copilot',
      name: 'GitHub Copilot',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="7" fill="#1E293B" />
          <rect x="5" y="8.5" width="6" height="6" rx="2.5" fill="#FFFFFF" />
          <rect x="13" y="8.5" width="6" height="6" rx="2.5" fill="#FFFFFF" />
          <circle cx="8" cy="11.5" r="1.2" fill="#1887C9" />
          <circle cx="16" cy="11.5" r="1.2" fill="#1887C9" />
        </svg>
      ),
    },
    {
      id: 'windsurf',
      name: 'Windsurf',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#09B6A2" />
          <path
            d="M6.5 14.5C8.5 11.5 10.5 11.5 12 13.5C13.5 15.5 15.5 15.5 17.5 12.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M6.5 10.2C8.5 7.5 10.5 7.5 12 9.5C13.5 11.5 15.5 11.5 17.5 8.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      id: 'lovable',
      name: 'Lovable',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 20.5S4 15.3 4 9.5C4 6.9 6 5 8.5 5C10 5 11.3 5.8 12 7C12.7 5.8 14 5 15.5 5C18 5 20 6.9 20 9.5C20 15.3 12 20.5 12 20.5Z"
            fill="#F43F5E"
          />
          <path d="M12 7C12.7 5.8 14 5 15.5 5C18 5 20 6.9 20 9.5C20 13.2 15.4 17.3 12 19.6V7Z" fill="#FB923C" />
        </svg>
      ),
    },
  ],
  'QA & Testing': [
    {
      id: 'playwright',
      name: 'Playwright',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 6.5C4 5.4 5 4.5 6.2 4.7L12.5 5.8V13.8C12.5 16.5 10.3 18.5 7.8 18.1C5.6 17.7 4 15.7 4 13.4V6.5Z" fill="#2EAD33" />
          <path d="M20 7.5C20 6.4 19 5.5 17.8 5.7L11.5 6.8V14.8C11.5 17.5 13.7 19.5 16.2 19.1C18.4 18.7 20 16.7 20 14.4V7.5Z" fill="#E14D43" />
          <circle cx="8" cy="10.5" r="1.1" fill="#FFFFFF" />
          <circle cx="16" cy="11.5" r="1.1" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 'browserstack',
      name: 'BrowserStack',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#F97316" />
          <circle cx="12.5" cy="11.5" r="7" fill="#3B82F6" />
          <circle cx="13" cy="11" r="4.6" fill="#22C55E" />
          <circle cx="13.5" cy="10.5" r="2.2" fill="#0F172A" />
        </svg>
      ),
    },
    {
      id: 'testim',
      name: 'Testim',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#2563EB" />
          <path d="M7.5 12.2L10.5 15.2L16.8 8.8" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'snyk',
      name: 'Snyk',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L20 6V12C20 16.8 16.5 20.5 12 22C7.5 20.5 4 16.8 4 12V6L12 2.5Z" fill="#4C4A73" />
          <path d="M9 10.5C9 9.2 10.3 8.5 12 8.5C13.7 8.5 15 9.2 15 10.5C15 11.7 13.7 12.2 12 12.5C10.3 12.8 9 13.3 9 14.5C9 15.8 10.3 16.5 12 16.5C13.7 16.5 15 15.8 15 14.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      ),
    },
  ],
  'DevOps & Deployment': [
    {
      id: 'docker',
      name: 'Docker',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13 6.5H15.5V9H13V6.5ZM10 6.5H12.5V9H10V6.5ZM7 9.5H9.5V12H7V9.5ZM10 9.5H12.5V12H10V9.5ZM13 9.5H15.5V12H13V9.5ZM16 9.5H18.5V12H16V9.5Z" fill="#2496ED" />
          <path d="M3 13C3 17 6 19.5 11.5 19.5C17 19.5 20.5 16.5 21 13H3Z" fill="#2496ED" />
        </svg>
      ),
    },
    {
      id: 'kubernetes',
      name: 'Kubernetes',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5L19.5 6.8V15.4L12 19.8L4.5 15.4V6.8L12 2.5Z" fill="#326CE5" />
          <circle cx="12" cy="11.2" r="3" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M12 5.5V8.2M12 14.2V16.8M7.2 8.4L9.5 9.8M14.5 12.6L16.8 14M16.8 8.4L14.5 9.8M9.5 12.6L7.2 14" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'github-actions',
      name: 'GitHub Actions',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#2088FF" />
          <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 'datadog',
      name: 'Datadog',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#632CA6" />
          <path d="M8.5 10.5C8.5 8.8 10 7.5 12 7.5C14 7.5 15.5 8.8 15.5 10.5V14.5C15.5 15.6 14.6 16.5 13.5 16.5H10.5C9.4 16.5 8.5 15.6 8.5 14.5V10.5Z" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="10.8" cy="11.2" r="1" fill="#FFFFFF" />
          <circle cx="13.2" cy="11.2" r="1" fill="#FFFFFF" />
        </svg>
      ),
    },
  ],
  'Project Management': [
    {
      id: 'linear',
      name: 'Linear',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#5E6AD2" />
          <path d="M6.5 13.5L10.5 17.5M5.5 10.5L13.5 18.5M8 7.5L16.5 16" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'notion',
      name: 'Notion AI',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <path d="M8.5 16.5V7.5H10.2L14 13.2V7.5H15.6V16.5H13.9L10.1 10.8V16.5H8.5Z" fill="#0F172A" />
        </svg>
      ),
    },
    {
      id: 'jira',
      name: 'Jira',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11.5 3.5L4.5 10.5L8.2 14.2L15.2 7.2L11.5 3.5Z" fill="#2684FF" />
          <path d="M15.8 9.8L8.8 16.8L12.5 20.5L19.5 13.5L15.8 9.8Z" fill="#0052CC" />
        </svg>
      ),
    },
    {
      id: 'asana',
      name: 'Asana',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="7.5" r="3.5" fill="#F06A6A" />
          <circle cx="7.5" cy="15.5" r="3.5" fill="#F06A6A" />
          <circle cx="16.5" cy="15.5" r="3.5" fill="#F06A6A" />
        </svg>
      ),
    },
  ],
  'Graphics & Creative Production': [
    {
      id: 'midjourney',
      name: 'Midjourney',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#0F172A" />
          <path d="M7 15.5C9.5 12 11.5 9.5 12.5 7C13.5 10.5 15 13 17 15.5H7Z" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 17.5C9 16.5 15 16.5 18 17.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'firefly',
      name: 'Adobe Firefly',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#EA4335" />
          <path d="M8.5 16.5V7.5H15.5V9.4H10.7V11.3H14.8V13.1H10.7V16.5H8.5Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 'runway',
      name: 'Runway',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#111827" />
          <path d="M8 16V8H12.5C14.4 8 15.5 9.1 15.5 10.8C15.5 12.1 14.7 13.1 13.3 13.4L16 16H13.5L11.1 13.5H10V16H8Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 'canva',
      name: 'Canva',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#00C4CC" />
          <path d="M15.2 14.8C14.4 15.8 13.2 16.3 11.8 16.3C9.4 16.3 7.8 14.5 7.8 12C7.8 9.5 9.5 7.7 11.9 7.7C13.3 7.7 14.4 8.2 15.1 9.1" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
  ],
  'SEO & Content Delivery': [
    {
      id: 'semrush',
      name: 'Semrush',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF642D" />
          <path d="M7.5 13.5C9.5 9.5 12.5 8 16.5 9.5C14 11 13.5 13 15 15.5C12.5 15.5 10 15 7.5 13.5Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 'ahrefs',
      name: 'Ahrefs',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#2563EB" />
          <path d="M12 6.8L16.5 17H14.1L13.1 14.5H10.9L9.9 17H7.5L12 6.8ZM11.5 12.7H12.5L12 10.6L11.5 12.7Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 'surfer',
      name: 'Surfer',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF5A5F" />
          <path d="M6.5 13.5C8.5 10 11 10 12.5 12C14 14 16 14 17.5 11" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: 'jasper',
      name: 'Jasper',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#7C3AED" />
          <path d="M12 6.5L13.6 10.4L17.5 12L13.6 13.6L12 17.5L10.4 13.6L6.5 12L10.4 10.4L12 6.5Z" fill="#FFFFFF" />
        </svg>
      ),
    },
  ],
};

export const EnterpriseAIStack: React.FC = () => {
  const [activeStage, setActiveStage] = useState<StageKey>('Gathering & Research');
  const activeTools = STAGE_TOOLS[activeStage];

  return (
    <section className="wk-ai-stack" aria-labelledby="ai-stack-heading">
      <div className="wk-ai-stack__container">
        {/* Section Header */}
        <div className="wk-ai-stack__header">
          <h2 id="ai-stack-heading" className="wk-ai-stack__title">
            Enterprise AI <span className="wk-ai-stack__title-accent">& Cloud Stack</span>
          </h2>
          <p className="wk-ai-stack__subtitle">
            We leverage modern AI platforms and cloud technologies to build secure, scalable, and
            high-performing AI applications that align with enterprise requirements.
          </p>
        </div>

        {/* Stage Process Pills */}
        <div className="wk-ai-stack__stages" role="tablist" aria-label="Development Stages">
          {STAGES.map((stage) => {
            const isActive = stage === activeStage;
            return (
              <button
                key={stage}
                type="button"
                className={`wk-ai-stack__stage-pill ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveStage(stage)}
                role="tab"
                aria-selected={isActive}
              >
                {stage}
              </button>
            );
          })}
        </div>

        {/* Divider separator */}
        <div className="wk-ai-stack__divider" />

        {/* Dynamic Tools Row per Active Stage */}
        <div
          key={activeStage}
          className="wk-ai-stack__logos-row"
          role="tabpanel"
          aria-label={`${activeStage} AI Tools`}
        >
          {activeTools.map((tool) => (
            <div key={tool.id} className="wk-ai-stack__logo-cell">
              {tool.image ? (
                <img
                  src={getImgSrc(tool.image)}
                  alt={tool.alt || tool.name}
                  className={`wk-ai-stack__logo-img wk-ai-stack__logo-img--${tool.id}`}
                  loading="lazy"
                />
              ) : (
                <div className="wk-ai-stack__brand-lockup">
                  <span className="wk-ai-stack__brand-icon">{tool.icon}</span>
                  <span className="wk-ai-stack__brand-name">{tool.name}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
