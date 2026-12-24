'use client';

import React from 'react';
import { PageShell } from '../PageShell';
import { ServiceHero, ServiceHeroProps } from '../ServiceHero';
import { ServiceOutcomes } from '../ServiceOutcomes';
import { ServiceCapabilities } from '../ServiceCapabilities';
import { SoftwareForEveryBusiness } from '../../sections/custom-software/SoftwareForEveryBusiness';
import { ProvenDeliveryProcess } from '../../sections/custom-software/ProvenDeliveryProcess';
import { TechnologyExpertise } from '../../sections/technologies/TechnologyExpertise/TechnologyExpertise';
import { RealBusinessesRealImpact } from '../../sections/custom-software/RealBusinessesRealImpact';
import { DomainSpecificSolutions } from '../DomainSpecificSolutions';
import { BrandTrustStrip } from '../../sections/about/BrandTrustStrip/BrandTrustStrip';
import { ClientTestimonials } from '../../sections/about/ClientTestimonials/ClientTestimonials';
import { FAQ } from '../../sections/home/FAQ/FAQ';

export interface ServiceDetailTemplateConfig {
  pageClassName: string;
  mainId: string;
  mainClassName: string;
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
  };
  hero: ServiceHeroProps;
  outcomes: {
    id: string;
    title: React.ReactNode;
    subtitle: string;
    items: any[];
  };
  capabilities: {
    id: string;
    title: React.ReactNode;
    subtitle: string;
    items: any[];
  };
  solutions: {
    id: string;
    titleAccent: string;
    titleRest: string;
    subtitle: string;
    items: any[];
  };
  techExpertise?: {
    titlePart1: string;
    titlePart2: string;
    subtitle: string;
  };
  process?: {
    title?: React.ReactNode;
    subtitle?: string;
    steps?: any[];
  };
  realImpact?: {
    title?: React.ReactNode;
    subtitle?: string;
  };
  testimonials?: {
    title?: React.ReactNode;
    subtitle?: string;
  };
  domains: {
    id: string;
    title: React.ReactNode;
    subtitle: string;
    engineeringLabel: string;
    domains: any[];
  };
  faq: {
    id: string;
    title?: React.ReactNode;
    subtitle: string;
    items: any[];
    ctaProps: {
      title: string;
      desc: string;
      buttonText: string;
      buttonHref: string;
    };
  };
}

/**
 * Reusable template for Service Detail pages, eliminating duplicate boilerplate
 * across individual service views while preserving exact visual layout.
 */
export const ServiceDetailTemplate: React.FC<{ config: ServiceDetailTemplateConfig }> = ({
  config,
}) => {
  return (
    <PageShell
      pageClassName={config.pageClassName}
      mainId={config.mainId}
      mainClassName={config.mainClassName}
      seo={config.seo}
    >
      <ServiceHero {...config.hero} />

      <ServiceOutcomes
        id={config.outcomes.id}
        title={config.outcomes.title}
        subtitle={config.outcomes.subtitle}
        items={config.outcomes.items}
      />

      <ServiceCapabilities
        id={config.capabilities.id}
        title={config.capabilities.title}
        subtitle={config.capabilities.subtitle}
        items={config.capabilities.items}
      />

      <SoftwareForEveryBusiness
        id={config.solutions.id}
        titleAccent={config.solutions.titleAccent}
        titleRest={config.solutions.titleRest}
        subtitle={config.solutions.subtitle}
        items={config.solutions.items}
      />

      <ProvenDeliveryProcess
        title={config.process?.title}
        subtitle={config.process?.subtitle}
        steps={config.process?.steps}
      />

      <TechnologyExpertise
        titlePart1={config.techExpertise?.titlePart1 || 'Supported'}
        titlePart2={config.techExpertise?.titlePart2 || 'Platforms & Tools'}
        subtitle={
          config.techExpertise?.subtitle ||
          'We engineer and manage industry-standard cloud providers, frameworks, and enterprise tools.'
        }
      />

      <RealBusinessesRealImpact
        title={config.realImpact?.title}
        subtitle={config.realImpact?.subtitle}
      />

      <DomainSpecificSolutions
        id={config.domains.id}
        title={config.domains.title}
        subtitle={config.domains.subtitle}
        engineeringLabel={config.domains.engineeringLabel}
        domains={config.domains.domains}
      />

      <BrandTrustStrip variant="services" />

      <ClientTestimonials
        title={config.testimonials?.title}
        subtitle={config.testimonials?.subtitle}
      />

      <FAQ
        id={config.faq.id}
        title={
          config.faq.title || (
            <>
              Frequently Asked <span className="wk-faq__title-accent">Questions</span>
            </>
          )
        }
        subtitle={config.faq.subtitle}
        items={config.faq.items}
        showCta={true}
        ctaProps={config.faq.ctaProps}
      />
    </PageShell>
  );
};
