import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Navigation } from './Navigation';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
        <Link
          to="/"
          className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm shrink-0"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
          <span
            className="font-headline text-title-md text-on-surface tracking-tight uppercase"
            data-design-text-token="title-md"
          >
            {PROFILE.name}
          </span>
        </Link>

        <Navigation variant="desktop" />

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to="/resume"
            className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-container border border-outline hover:border-primary rounded-sm font-label text-label-md text-on-surface uppercase transition-colors duration-state-change"
          >
            <FileText className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span data-design-text-token="label-md">Resume</span>
          </Link>
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-surface-container border border-outline rounded-sm text-on-surface hover:border-primary transition-colors duration-state-change"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-surface-container border-t border-outline px-gutter-md py-gutter-lg"
        >
          <Navigation variant="mobile" onNavigate={() => setMenuOpen(false)} />
          <div className="mt-gutter-lg pt-gutter-md border-t border-outline-variant">
            <Link
              to="/resume"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface border border-outline hover:border-primary rounded-sm font-label text-label-md text-on-surface uppercase transition-colors duration-state-change"
            >
              <FileText className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>Resume &amp; Credentials</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
