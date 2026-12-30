import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { NAV_ITEMS } from './Navigation';

export const Footer: React.FC = () => {
  return (
    <footer id="contact-footer" className="bg-surface-container-low border-t border-outline relative z-10">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span
              className="font-headline text-title-lg text-on-surface uppercase"
              data-design-text-token="title-lg"
            >
              {PROFILE.name}
            </span>
            <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
              {PROFILE.roleLine} — {PROFILE.location}
            </p>
            <p className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              {PROFILE.availability}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-primary text-on-primary rounded-sm font-label text-label-md uppercase hover:bg-primary-container hover:text-on-primary-container transition-colors duration-state-change"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span data-design-text-token="label-md">{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-container border border-outline rounded-sm font-label text-label-md text-on-surface hover:border-primary transition-colors duration-state-change"
            >
              <Phone className="w-4 h-4 text-primary-text" aria-hidden="true" />
              <span className="tabular-nums" data-design-text-token="label-md">
                {PROFILE.phone}
              </span>
            </a>
          </div>
        </div>

        <div className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-gutter-md">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="font-label text-label-sm text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            THE WEB · {PROFILE.shortLocation}
          </span>
        </div>
      </div>
    </footer>
  );
};
