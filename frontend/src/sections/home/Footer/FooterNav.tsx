'use client';

import React, { useEffect, useState } from 'react';
import { FOOTER_NAV_GROUPS, type FooterNavLink } from './footerData';

export const FooterNav: React.FC = () => {
  const [dynamicEventLinks, setDynamicEventLinks] = useState<FooterNavLink[] | null>(null);

  useEffect(() => {
    fetch('/api/cms/public/events')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.items) && data.items.length > 0) {
          setDynamicEventLinks(
            data.items.map((ev: { name: string; slug: string }) => ({
              label: ev.name,
              href: `/events/${ev.slug}`,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <nav className="wk-footer__nav" aria-label="Footer Navigation">
      <div className="wk-footer__nav-grid">
        {FOOTER_NAV_GROUPS.map((group, index) => {
          const links =
            group.title === 'Events' && dynamicEventLinks
              ? dynamicEventLinks
              : group.links;
          return (
            <div
              key={group.title}
              className={`wk-footer__nav-col ${index < FOOTER_NAV_GROUPS.length - 1 ? 'wk-footer__nav-col--bordered' : ''}`}
            >
              <h3 className="wk-footer__nav-title">{group.title}</h3>
              <ul className="wk-footer__nav-list">
                {links.map((link) => (
                  <li key={link.label} className="wk-footer__nav-item">
                    <a href={link.href} className="wk-footer__nav-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </nav>
  );
};
