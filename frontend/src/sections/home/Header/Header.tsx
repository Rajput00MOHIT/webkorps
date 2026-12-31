'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import mainLogo from '../../../assets/main logo.png';
import './Header.css';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="wk-header" role="banner">
      <div className="site-container wk-header__inner">
        {/* Brand Logo */}
        <a href="/" className="wk-header__logo-link" aria-label="Webkorps Home">
          <Image
            src={mainLogo}
            alt="Webkorps"
            className="wk-header__logo"
            width={160}
            height={40}
            sizes="160px"
            priority
          />
        </a>

        {/* Primary Desktop Navigation */}
        <nav className="wk-header__nav" aria-label="Main Navigation">
          <ul className="wk-header__nav-list">
            <li>
              <a
                href="/about-us"
                className={`wk-header__nav-link ${
                  pathname === '/about-us' ? 'wk-header__nav-link--active' : ''
                }`}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="/insights"
                className={`wk-header__nav-link ${
                  pathname === '/insights' ? 'wk-header__nav-link--active' : ''
                }`}
              >
                Insights
              </a>
            </li>
            <li>
              <a
                href="/blog"
                className={`wk-header__nav-link ${
                  pathname === '/blog' ? 'wk-header__nav-link--active' : ''
                }`}
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="/case-studies"
                className={`wk-header__nav-link ${
                  pathname === '/case-studies' ? 'wk-header__nav-link--active' : ''
                }`}
              >
                Case Studies
              </a>
            </li>
            <li>
              <a
                href="/careers"
                className={`wk-header__nav-link ${
                  pathname === '/careers' ? 'wk-header__nav-link--active' : ''
                }`}
              >
                Careers
              </a>
            </li>
            <li>
              <a
                href="/events"
                className={`wk-header__nav-link ${
                  pathname?.startsWith('/events') ? 'wk-header__nav-link--active' : ''
                }`}
              >
                Events
              </a>
            </li>
          </ul>
        </nav>

        {/* Header Right Action CTA + Mobile Toggle */}
        <div className="wk-header__actions">
          <a href="/contact-us" className="wk-header__contact-btn">
            <span>Contact us</span>
            <svg
              className="wk-header__btn-icon"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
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
          </a>
          <button
            type="button"
            className="wk-header__mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="wk-header__mobile-drawer" aria-label="Mobile Navigation">
          <a href="/about-us" onClick={() => setMobileOpen(false)}>About</a>
          <a href="/insights" onClick={() => setMobileOpen(false)}>Insights</a>
          <a href="/blog" onClick={() => setMobileOpen(false)}>Blog</a>
          <a href="/case-studies" onClick={() => setMobileOpen(false)}>Case Studies</a>
          <a href="/careers" onClick={() => setMobileOpen(false)}>Careers</a>
          <a href="/events" onClick={() => setMobileOpen(false)}>Events</a>
          <a href="/contact-us" onClick={() => setMobileOpen(false)}>Contact us</a>
        </nav>
      )}
    </header>
      <div className="wk-header-spacer" aria-hidden="true" />
    </>
  );
};
