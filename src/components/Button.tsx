import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { prefersReducedMotion } from '../utils/motion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

type AnchorProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: never;
  };

type RouterLinkProps = BaseProps & {
  to: string;
  href?: never;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  'aria-label'?: string;
};

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = AnchorProps | RouterLinkProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change',
  secondary:
    'inline-flex items-center justify-center gap-gutter-sm bg-surface-container text-on-surface border border-outline px-gutter-lg py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change',
  ghost:
    'inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-container border border-outline hover:border-primary rounded-sm font-label text-label-md text-on-surface uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change',
};

function useMagnetic<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T | null>(null);

  const onMouseMove = (e: React.MouseEvent<T>) => {
    if (!enabled || prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    ref.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const onMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return { ref, onMouseMove, onMouseLeave };
}

export const Button: React.FC<ButtonProps> = (props) => {
  const { variant = 'primary', magnetic = variant !== 'ghost', className = '', children } = props;
  const combined = `${VARIANT_CLASSES[variant]} ${magnetic ? 'magnetic-btn will-change-transform' : ''} ${className}`.trim();
  const magAnchor = useMagnetic<HTMLAnchorElement>(magnetic);
  const magBtn = useMagnetic<HTMLButtonElement>(magnetic);

  if ('to' in props && props.to !== undefined) {
    return (
      <Link
        ref={magAnchor.ref}
        to={props.to}
        onClick={props.onClick}
        aria-label={props['aria-label']}
        onMouseMove={magAnchor.onMouseMove}
        onMouseLeave={magAnchor.onMouseLeave}
        data-component-type="button"
        data-component-variant={variant}
        className={combined}
      >
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { variant: _v, magnetic: _m, className: _c, children: _ch, ...rest } = props;
    return (
      <a
        ref={magAnchor.ref}
        {...rest}
        onMouseMove={(e) => {
          magAnchor.onMouseMove(e);
          rest.onMouseMove?.(e);
        }}
        onMouseLeave={(e) => {
          magAnchor.onMouseLeave();
          rest.onMouseLeave?.(e);
        }}
        data-component-type="button"
        data-component-variant={variant}
        className={combined}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, magnetic: _m, className: _c, children: _ch, type = 'button', ...rest } = props;
  return (
    <button
      ref={magBtn.ref}
      type={type}
      {...rest}
      onMouseMove={(e) => {
        magBtn.onMouseMove(e);
        rest.onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        magBtn.onMouseLeave();
        rest.onMouseLeave?.(e);
      }}
      data-component-type="button"
      data-component-variant={variant}
      className={combined}
    >
      {children}
    </button>
  );
};
