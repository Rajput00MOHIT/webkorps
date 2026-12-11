'use client';

import React from 'react';
import Link from 'next/link';
import genAiImg from '../../../assets/ai-solutions/Generative AI & Enterprise LLMs.png';
import agenticImg from '../../../assets/ai-solutions/Agentic AI & Autonomous.png';
import predictiveImg from '../../../assets/ai-solutions/Predictive Analytics & Machine Learning.png';
import visionImg from '../../../assets/ai-solutions/Computer Vision & Multimodal AI.png';
import saasImg from '../../../assets/ai-solutions/SaaS AI Modernization & Copilots.png';
import governanceImg from '../../../assets/ai-solutions/Enterprise AI Governance & MLOps.png';
import { getImgSrc } from '../../../utils/image';
import './EnterpriseAISolutions.css';

interface AISolutionItem {
  id: string;
  title: string;
  tags: string[];
  description: string;
  image: any;
  imageAlt: string;
}

const SOLUTIONS: AISolutionItem[] = [
  {
    id: 'generative-ai',
    title: 'Generative AI & Enterprise LLMs',
    tags: ['Enterprise RAG', 'Private LLMs', 'Guardrails'],
    description:
      'Build secure, private LLMs and AI copilots with reliable RAG pipelines and strict data protection.',
    image: genAiImg,
    imageAlt: '3D isometric AI neural processor chip and document RAG pipeline illustration',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI & Autonomous Agents',
    tags: ['Human-in-the-Loop', 'Autonomous Agents', 'Tool Calling'],
    description:
      'Build autonomous AI agents to automate complex workflows with secure integrations and human oversight.',
    image: agenticImg,
    imageAlt: '3D futuristic AI robot head assistant with speech bubbles on glowing round platform',
  },
  {
    id: 'predictive-analytics',
    title: 'Predictive Analytics & Machine Learning',
    tags: ['Time-Series', 'Risk Scoring', 'Anomaly Detection'],
    description:
      'Develop predictive AI models for forecasting, fraud detection, demand planning, and customer value optimization.',
    image: predictiveImg,
    imageAlt: '3D robot displaying glowing dynamic data analytics chart in hands',
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision & Multimodal AI',
    tags: ['Edge Vision', 'Document OCR', 'Visual QA'],
    description:
      'Deploy scalable AI vision solutions for defect detection, document processing, and spatial intelligence.',
    image: visionImg,
    imageAlt: '3D futuristic laptop displaying computer vision analytics and document OCR interface',
  },
  {
    id: 'saas-modernization',
    title: 'SaaS AI Modernization & Copilots',
    tags: ['Copilot Sidecars', 'NL-to-SQL', 'Multi-Tenant AI'],
    description:
      'Integrate AI search, smart assistants, and natural-language data queries into existing SaaS platforms.',
    image: saasImg,
    imageAlt: '3D floating SaaS application interface window with smart chat assistants and graphs',
  },
  {
    id: 'ai-governance',
    title: 'Enterprise AI Governance & MLOps',
    tags: ['Governance Telemetry', 'Model CI/CD', 'Compliance'],
    description:
      'Automate AI testing, cost monitoring, data privacy, and compliance across the AI lifecycle.',
    image: governanceImg,
    imageAlt: '3D AI assistant standing on open hand surrounded by enterprise governance telemetry nodes',
  },
];

export const EnterpriseAISolutions: React.FC = () => {
  return (
    <section
      id="enterprise-ai-solutions"
      className="wk-ent-ai"
      aria-labelledby="enterprise-ai-heading"
    >
      <div className="wk-ent-ai__container">
        {/* Centered Section Heading */}
        <div className="wk-ent-ai__header">
          <h2 id="enterprise-ai-heading" className="wk-ent-ai__title">
            Enterprise <span className="wk-ent-ai__title-accent">AI Solutions</span> at Scale
          </h2>
          <p className="wk-ent-ai__subtitle">
            Build scalable, secure AI systems for enterprise growth.
          </p>
        </div>

        {/* 6 Alternating Solution Blocks */}
        <div className="wk-ent-ai__blocks">
          {SOLUTIONS.map((sol, index) => {
            const isReversed = index % 2 === 1; // odd index has image on left, text on right
            return (
              <div
                key={sol.id}
                className={`wk-ent-ai__row ${isReversed ? 'is-reversed' : ''}`}
              >
                {/* Content Side */}
                <div className="wk-ent-ai__content">
                  <h3 className="wk-ent-ai__row-title">{sol.title}</h3>

                  {/* Capability Tags */}
                  <div className="wk-ent-ai__tags">
                    {sol.tags.map((tag) => (
                      <span key={tag} className="wk-ent-ai__tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="wk-ent-ai__desc">{sol.description}</p>

                  {/* CTA Button: Standardized "Know More ↗" */}
                  <Link
                    href="/contact-us"
                    className="wk-ent-ai__btn"
                    aria-label={`Know More about ${sol.title}`}
                  >
                    <span>Know More</span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="wk-ent-ai__btn-icon"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.5 10.5L10.5 3.5M10.5 3.5H4.66667M10.5 3.5V9.33333"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>

                {/* Visual Side */}
                <div className="wk-ent-ai__visual">
                  <div className="wk-ent-ai__img-wrap">
                    <img
                      src={getImgSrc(sol.image)}
                      alt={sol.imageAlt}
                      className="wk-ent-ai__img"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
