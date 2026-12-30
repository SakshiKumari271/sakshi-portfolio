import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Research', to: '/research' },
  { label: 'Education', to: '/education' },
  { label: 'Contact', to: '/contact' },
];

interface NavigationProps {
  variant: 'desktop' | 'mobile';
  onNavigate?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ variant, onNavigate }) => {
  const { pathname } = useLocation();

  const isRouteActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  if (variant === 'mobile') {
    return (
      <nav className="flex flex-col gap-gutter-md" aria-label="Mobile Navigation">
        {NAV_ITEMS.map((item) => {
          const active = isRouteActive(item.to);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={`font-label text-label-lg uppercase transition-colors duration-state-change ${
                active ? 'text-primary-text' : 'text-on-surface hover:text-primary-text'
              }`}
            >
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="hidden lg:flex items-center gap-gutter-md xl:gap-gutter-lg" aria-label="Primary Navigation">
      {NAV_ITEMS.map((item) => {
        const active = isRouteActive(item.to);
        return (
          <NavLink
            key={item.to}
            to={item.to}
            aria-current={active ? 'page' : undefined}
            className={`nav-link-underline font-label text-label-md uppercase transition-colors duration-state-change ${
              active ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {item.label}
          </NavLink>
        );
      })}
    </nav>
  );
};
