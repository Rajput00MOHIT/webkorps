'use client';

import React from 'react';
import Link from 'next/link';
import consultingImg from '../../../assets/Webkorps/ai-ml-development/01-ai-ml-consulting.png';
import predictiveImg from '../../../assets/Webkorps/ai-ml-development/02-machine-learning-model-development.png';
import nlpImg from '../../../assets/Webkorps/ai-ml-development/03-natural-language-processing-solutions.png';
import genAiImg from '../../../assets/Webkorps/ai-ml-development/04-generative-ai-deep-learning.png';
import productDevImg from '../../../assets/Webkorps/ai-ml-development/05-ai-product-development-integration.png';
import agenticImg from '../../../assets/Webkorps/ai-ml-development/06-ai-powered-chatbots-virtual-assistants.png';
import analyticsImg from '../../../assets/Webkorps/ai-ml-development/07-ai-driven-data-analytics-forecasting.png';
import automationImg from '../../../assets/Webkorps/ai-ml-development/08-ai-ml-solutions-for-automation.png';
import visionImg from '../../../assets/Webkorps/ai-ml-development/09-computer-vision-image-recognition.png';
import recommendationsImg from '../../../assets/Webkorps/ai-ml-development/10-ai-ml-for-personalized-recommendations.png';
import fraudImg from '../../../assets/Webkorps/ai-ml-development/11-ai-enabled-fraud-detection.png';
import cybersecurityImg from '../../../assets/Webkorps/ai-ml-development/12-ai-ml-powered-cybersecurity-solutions.png';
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
    id: 'ai-ml-consulting',
    title: 'AI-ML Consulting',
    tags: ['AI Strategy', 'Feasibility', 'Roadmap'],
    description:
      'Identify the right AI-driven strategies for your business with an expert AI-ML consulting firm. Our AI-ML specialists analyze your needs, assess feasibility, and develop a roadmap for seamless AI integration.',
    image: consultingImg,
    imageAlt: '3D isometric AI strategy compass and ascending roadmap blocks illustration',
  },
  {
    id: 'ml-model-dev',
    title: 'Machine Learning Model Development',
    tags: ['ML Models', 'Predictive Analytics', 'Optimization'],
    description:
      'Turn raw data into valuable insights with advanced ML models. Optimize processes, enhance predictive analytics, and improve decision-making with our intelligent solutions.',
    image: predictiveImg,
    imageAlt: '3D robot displaying glowing dynamic data analytics chart in hands',
  },
  {
    id: 'nlp-solutions',
    title: 'Natural Language Processing Solutions',
    tags: ['Sentiment Analysis', 'Translation', 'Text AI'],
    description:
      'Leverage AI-powered NLP solutions for sentiment analysis, language translation, chatbot development, and automated content generation, enhancing communication and user experience.',
    image: nlpImg,
    imageAlt: '3D isometric speech bubbles, audio waveform bars, and semantic AI core illustration',
  },
  {
    id: 'generative-ai',
    title: 'Generative AI & Deep Learning',
    tags: ['Generative AI', 'Deep Learning', 'Automation'],
    description:
      'Harness the power of deep learning and generative AI for advanced content creation, image processing, and next-gen automation tailored to your business.',
    image: genAiImg,
    imageAlt: '3D isometric AI neural brain processor and generative pipeline illustration',
  },
  {
    id: 'ai-product-dev',
    title: 'AI Product Development & Integration',
    tags: ['AI Products', 'API Integration', 'Scalability'],
    description:
      'Transform ideas into intelligent products with AI-driven innovations. We design, build, and integrate AI solutions to enhance efficiency, scalability, and performance.',
    image: productDevImg,
    imageAlt: '3D floating application window with modular API puzzle cubes and AI spark core',
  },
  {
    id: 'ai-chatbots',
    title: 'AI-Powered Chatbots & Virtual Assistants',
    tags: ['Chatbots', 'Virtual Assistants', 'Real-Time Support'],
    description:
      'Enhance customer interactions with intelligent chatbots and virtual assistants that automate responses, provide real-time support, and boost engagement.',
    image: agenticImg,
    imageAlt: '3D futuristic AI assistant with speech bubbles on glowing round platform',
  },
  {
    id: 'ai-analytics',
    title: 'AI-Driven Data Analytics & Forecasting',
    tags: ['Data Analytics', 'Forecasting', 'Insights'],
    description:
      'Make data-backed decisions with AI-powered analytics. Gain valuable insights, predict trends, and optimize strategies with intelligent forecasting solutions.',
    image: analyticsImg,
    imageAlt: '3D isometric glass analytics panel with ascending bar charts and predictive curve',
  },
  {
    id: 'ai-automation',
    title: 'AI&ML Solutions for Automation',
    tags: ['RPA', 'Workflow Automation', 'Productivity'],
    description:
      'Increase productivity and reduce operational costs with AI-driven automation, robotic process automation (RPA), and intelligent workflow management.',
    image: automationImg,
    imageAlt: '3D isometric interlocking gears, automated workflow pipeline, and robotic arm',
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision & Image Recognition',
    tags: ['Object Detection', 'Facial Recognition', 'Video AI'],
    description:
      'Harness AI for real-time image and video analysis. From object detection to facial recognition, our solutions support industries like healthcare, security, and retail.',
    image: visionImg,
    imageAlt: '3D futuristic laptop displaying computer vision analytics and object recognition',
  },
  {
    id: 'ai-recommendations',
    title: 'AI-ML for Personalized Recommendations',
    tags: ['Personalization', 'Behavior Analytics', 'Engagement'],
    description:
      'Boost user engagement with AI-driven recommendation systems. Analyze behavior patterns to deliver personalized content, product suggestions, and marketing strategies.',
    image: recommendationsImg,
    imageAlt: '3D glossy user sphere surrounded by floating personalized recommendation cards',
  },
  {
    id: 'ai-fraud-detection',
    title: 'AI-Enabled Fraud Detection',
    tags: ['Anomaly Detection', 'Risk Mitigation', 'Security'],
    description:
      'Mitigate financial risks with AI-powered fraud detection systems. Our machine-learning algorithms detect anomalies, prevent fraud, and enhance transaction security.',
    image: fraudImg,
    imageAlt: '3D security shield and radar lens scanning payment blocks for anomalies',
  },
  {
    id: 'ai-cybersecurity',
    title: 'AI-ML Powered Cybersecurity Solutions',
    tags: ['Threat Detection', 'Risk Mitigation', 'Data Protection'],
    description:
      'Protect your business from cyber threats with AI-driven security solutions. Our intelligent threat detection and risk mitigation systems safeguard data and infrastructure.',
    image: cybersecurityImg,
    imageAlt: '3D digital padlock inside protective neural dome shielding cloud servers',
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
            Enterprise <span className="wk-ent-ai__title-accent">AI Solutions</span> Built for Business Growth
          </h2>
          <p className="wk-ent-ai__subtitle">
            From intelligent automation to enterprise-grade AI systems, we develop solutions that
            help businesses improve efficiency, make smarter decisions, and scale with confidence.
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
