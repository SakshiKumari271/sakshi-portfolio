import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const STITCH_EASE = {
  stateChange: [0.2, 0, 0, 1] as const,
  panelReveal: [0.16, 1, 0.3, 1] as const,
  pageTransition: [0.76, 0, 0.24, 1] as const,
};

export const STITCH_DURATION = {
  stateChange: 0.12,
  panelReveal: 0.32,
  pageTransition: 0.42,
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: fine)').matches;
}
