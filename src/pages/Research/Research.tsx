import React, { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '../../components/Button';
import { RESEARCH_PUBLICATION } from '../../data/profile';
import { gsap, prefersReducedMotion } from '../../utils/motion';
import './Research.css';

export const Research: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = 'Research — Sakshi Kumari | THE WEB';
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.research-reveal', {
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
        <div className="research-reveal flex items-center gap-gutter-sm mb-gutter-md">
          <span className="inline-block w-6 h-0.5 bg-secondary" aria-hidden="true" />
          <span className="font-label text-label-md text-secondary-text uppercase">
            Research Publication
          </span>
        </div>

        <h1 className="research-reveal font-headline text-display-lg-mobile md:text-display-lg text-on-surface mb-gutter-md text-balance">
          Exploring the science behind intelligence.
        </h1>

        <p className="research-reveal font-body text-body-lg text-on-surface-variant max-w-prose">
          Academic literature synthesis focused on how Natural Language Processing evolved toward
          transformer-based and multimodal sentiment understanding.
        </p>
      </section>

      {/* Featured Paper Card */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <article className="research-reveal relative bg-surface-container border border-outline rounded-sm p-gutter-lg md:p-gutter-xl halftone-subtle mb-gutter-xl">
          <span
            className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-secondary"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-primary"
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md mb-gutter-lg border-b border-outline">
            <div className="inline-flex items-center gap-gutter-xs">
              <BookOpen className="w-4 h-4 text-secondary-text" aria-hidden="true" />
              <span className="font-label text-label-md text-secondary-text uppercase">
                {RESEARCH_PUBLICATION.journal}
              </span>
            </div>
            <span className="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
              Published {RESEARCH_PUBLICATION.year}
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-gutter-md text-balance">
            {RESEARCH_PUBLICATION.title}
          </h2>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose mb-gutter-lg">
            {RESEARCH_PUBLICATION.summary}
          </p>

          <div className="flex flex-wrap gap-gutter-sm">
            {RESEARCH_PUBLICATION.keywords.map((kw) => (
              <span
                key={kw}
                className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline rounded-sm font-label text-label-sm text-on-surface"
              >
                {kw}
              </span>
            ))}
          </div>
        </article>

        {/* Progression Across Paradigms */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {RESEARCH_PUBLICATION.themes.map((theme, i) => (
            <div
              key={theme.stage}
              className={`research-reveal research-theme-card bg-surface-container border border-outline ${
                i === 2 ? 'hover:border-primary' : 'hover:border-secondary'
              } rounded-sm p-gutter-lg flex flex-col gap-gutter-sm`}
            >
              <span
                className={`font-label text-label-sm uppercase ${
                  i === 2 ? 'text-primary-text' : 'text-secondary-text'
                }`}
              >
                {theme.stage}
              </span>
              <h3 className="font-title text-title-lg text-on-surface">{theme.heading}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{theme.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div>
          <span className="font-label text-label-sm text-primary-text uppercase block mb-gutter-xs">
            Next Section
          </span>
          <span className="font-headline text-headline-md text-on-surface">
            Education &amp; Certifications
          </span>
        </div>
        <Button to="/education" variant="secondary">
          <span>View Education</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </section>
    </div>
  );
};
