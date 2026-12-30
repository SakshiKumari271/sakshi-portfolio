import React, { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { EXPERIENCE_ITEMS } from '../../data/profile';
import { gsap, prefersReducedMotion } from '../../utils/motion';
import './Experience.css';

export const Experience: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = 'Experience — Sakshi Kumari | THE WEB';
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="flex-1">
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="exp-reveal flex items-center gap-gutter-sm mb-gutter-md">
          <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
          <span className="font-label text-label-md text-primary uppercase">Experience</span>
        </div>
        <h1 className="exp-reveal font-headline text-display-lg-mobile md:text-display-lg text-on-surface mb-gutter-md">
          Learning through real work.
        </h1>
        <p className="exp-reveal font-body text-body-lg text-on-surface-variant max-w-prose">
          Hands-on automation workflows, quality assurance, UI flow verification, and structured
          engineering delivery across production and simulated environments.
        </p>
      </section>

      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="flex flex-col gap-gutter-xl">
          {EXPERIENCE_ITEMS.map((item) => {
            const isSecondary = item.accent === 'secondary';
            return (
              <article
                key={item.id}
                className={`exp-reveal experience-card bg-surface-container border border-outline ${
                  isSecondary ? 'hover:border-secondary' : 'hover:border-primary'
                } rounded-sm p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-label text-label-sm uppercase ${
                        isSecondary ? 'text-secondary-text' : 'text-primary-text'
                      }`}
                    >
                      {item.type}
                    </span>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {item.organization} — {item.role}
                    </h2>
                  </div>
                  <span className="font-label text-label-md text-on-surface-variant uppercase tabular-nums shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="font-body text-body-lg text-on-surface max-w-prose">{item.summary}</p>

                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="bg-surface border border-outline-variant rounded-sm p-gutter-md flex items-start gap-gutter-sm"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 mt-1 shrink-0 ${
                          isSecondary ? 'text-secondary-text' : 'text-primary-text'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-body text-body-sm text-on-surface-variant">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-gutter-sm">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline rounded-sm font-label text-label-sm text-on-surface"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div>
          <span className="font-label text-label-sm text-secondary-text uppercase block mb-gutter-xs">
            Next Section
          </span>
          <span className="font-headline text-headline-md text-on-surface">
            Research Publication
          </span>
        </div>
        <Button to="/research" variant="secondary">
          <span>Explore Research</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </section>
    </div>
  );
};
