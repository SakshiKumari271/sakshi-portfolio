import React, { useEffect, useRef } from 'react';
import { ArrowRight, Award, GraduationCap } from 'lucide-react';
import { Button } from '../../components/Button';
import { CERTIFICATIONS, EDUCATION_ENTRIES, PROFILE } from '../../data/profile';
import { gsap, prefersReducedMotion } from '../../utils/motion';
import './Education.css';

export const Education: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = 'Education — Sakshi Kumari | THE WEB';
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.edu-reveal', {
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
        <div className="edu-reveal flex items-center gap-gutter-sm mb-gutter-md">
          <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
          <span className="font-label text-label-md text-primary uppercase">
            Education &amp; Credentials
          </span>
        </div>

        <h1 className="edu-reveal font-headline text-display-lg-mobile md:text-display-lg text-on-surface mb-gutter-md">
          Academic foundation &amp; certifications.
        </h1>

        <p className="edu-reveal font-body text-body-lg text-on-surface-variant max-w-prose">
          Undergraduate Computer Science &amp; Engineering studies paired with NPTEL coursework from
          IIT Madras, IIT Roorkee, and IIT Kharagpur.
        </p>

        {/* Quick Coordinates */}
        <div className="edu-reveal grid grid-cols-2 sm:grid-cols-4 gap-gutter-md mt-gutter-xl">
          <div className="bg-surface-container border border-outline p-gutter-md rounded-sm">
            <span className="block font-label text-label-sm text-on-surface-variant uppercase mb-gutter-xs">
              Degree
            </span>
            <span className="font-title text-title-md text-on-surface">{PROFILE.degree}</span>
          </div>
          <div className="bg-surface-container border border-outline p-gutter-md rounded-sm">
            <span className="block font-label text-label-sm text-on-surface-variant uppercase mb-gutter-xs">
              Institute
            </span>
            <span className="font-title text-title-md text-on-surface">{PROFILE.institute}</span>
          </div>
          <div className="bg-surface-container border border-outline p-gutter-md rounded-sm">
            <span className="block font-label text-label-sm text-on-surface-variant uppercase mb-gutter-xs">
              CGPA
            </span>
            <span className="font-title text-title-md text-primary-text tabular-nums">
              {PROFILE.cgpa}
            </span>
          </div>
          <div className="bg-surface-container border border-outline p-gutter-md rounded-sm">
            <span className="block font-label text-label-sm text-on-surface-variant uppercase mb-gutter-xs">
              Graduation
            </span>
            <span className="font-title text-title-md text-on-surface tabular-nums">
              {PROFILE.graduation}
            </span>
          </div>
        </div>
      </section>

      {/* Degrees */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="mb-gutter-xl">
          <span className="font-label text-label-sm text-secondary-text uppercase block mb-gutter-xs">
            Academic Path
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Institutions.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          {EDUCATION_ENTRIES.map((edu) => {
            const isSecondary = edu.accent === 'secondary';
            return (
              <article
                key={edu.institution}
                className={`edu-reveal bg-surface-container border border-outline ${
                  isSecondary ? 'hover:border-secondary' : 'hover:border-primary'
                } rounded-sm p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-state-change`}
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <div className="inline-flex items-center gap-gutter-xs">
                    <GraduationCap
                      className={`w-4 h-4 ${isSecondary ? 'text-secondary-text' : 'text-primary-text'}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-label text-label-sm uppercase ${
                        isSecondary ? 'text-secondary-text' : 'text-primary-text'
                      }`}
                    >
                      {edu.period}
                    </span>
                  </div>
                  {edu.score && (
                    <span className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline rounded-sm font-label text-label-sm text-primary-text tabular-nums">
                      {edu.score}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-headline text-headline-md text-on-surface mb-gutter-xs">
                    {edu.level}
                  </h3>
                  <p className="font-title text-title-md text-on-surface-variant">
                    {edu.institution} · {edu.location}
                  </p>
                </div>

                <p className="font-body text-body-md text-on-surface-variant">{edu.detail}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="mb-gutter-xl">
          <span className="font-label text-label-sm text-primary uppercase block mb-gutter-xs">
            Verified Learning
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Certifications &amp; programs.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {CERTIFICATIONS.map((cert) => {
            const isSecondary = cert.accent === 'secondary';
            return (
              <article
                key={`${cert.issuer}-${cert.title}`}
                className={`edu-reveal education-cert-card bg-surface-container border border-outline ${
                  isSecondary ? 'hover:border-secondary' : 'hover:border-primary'
                } rounded-sm p-gutter-lg flex flex-col gap-gutter-sm`}
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <div className="inline-flex items-center gap-gutter-xs">
                    <Award
                      className={`w-4 h-4 ${isSecondary ? 'text-secondary-text' : 'text-primary-text'}`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      {cert.issuer}
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    {cert.date}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">{cert.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{cert.focus}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div>
          <span className="font-label text-label-sm text-primary-text uppercase block mb-gutter-xs">
            Get in Touch
          </span>
          <span className="font-headline text-headline-md text-on-surface">
            Let&apos;s connect &amp; build.
          </span>
        </div>
        <Button to="/contact" variant="primary">
          <span>Contact Me</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </section>
    </div>
  );
};
