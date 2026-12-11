'use client';

import React, { useEffect } from 'react';
import { Header } from '../../sections/home/Header/Header';
import { Footer } from '../../sections/home/Footer/Footer';
import { BottomNavigation } from '../BottomNavigation';
import { updateSEOMetadata } from '../../lib/seo/meta';
import { getOrganizationSchema, getWebSiteSchema } from '../../lib/structured-data/schema';

export interface PageShellProps {
  pageClassName: string;
  mainId: string;
  mainClassName: string;
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
  };
  children: React.ReactNode;
}

/**
 * Shared page shell handling SEO metadata, structured data JSON-LD,
 * skip-to-content accessibility, Header, Footer, and BottomNavigation.
 */
export const PageShell: React.FC<PageShellProps> = ({
  pageClassName,
  mainId,
  mainClassName,
  seo,
  children,
}) => {
  useEffect(() => {
    updateSEOMetadata(seo);
  }, [seo]);

  const orgSchema = JSON.stringify(getOrganizationSchema());
  const websiteSchema = JSON.stringify(getWebSiteSchema());

  return (
    <div className={pageClassName}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: orgSchema }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: websiteSchema }}
      />

      <a href={`#${mainId}`} className="skip-to-content">
        Skip to main content
      </a>

      <Header />

      <main id={mainId} tabIndex={-1} className={mainClassName}>
        {children}
      </main>

      <Footer />

      <BottomNavigation />
    </div>
  );
};
