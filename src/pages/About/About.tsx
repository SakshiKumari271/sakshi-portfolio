import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEARNING_TIMELINE, PROFILE, TimelineEntry } from '../../data/profile';
import { gsap, prefersReducedMotion } from '../../utils/motion';
import './About.css';

const NODE_CLASS: Record<TimelineEntry['accent'], string> = {
  muted: 'bg-surface border-2 border-on-surface-variant',
  secondary: 'bg-surface border-2 border-secondary',
  primary: 'bg-surface border-2 border-primary',
  'solid-primary': 'bg-primary',
};

const LABEL_CLASS: Record<TimelineEntry['accent'], string> = {
  muted: 'text-on-surface-variant',
  secondary: 'text-secondary-text',
  primary: 'text-primary',
  'solid-primary': 'text-primary',
};

export const About: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = 'About — Sakshi Kumari | THE WEB';
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.about-timeline-item', {
        x: -16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-timeline-list',
          start: 'top 90%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="flex-1">
      {/* Editorial Profile Intro */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="about-reveal flex items-center gap-gutter-sm">
              <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md text-primary uppercase" data-design-text-token="label-md">
                About / {PROFILE.name}
              </span>
            </div>

            <h1
              className="about-reveal font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
              data-design-text-token="display-lg"
            >
              Not just writing code. Understanding how things work.
            </h1>

            <div className="about-reveal flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-lg text-on-surface text-pretty" data-design-text-token="body-lg">
                I&apos;m Sakshi, a Computer Science Engineering student at {PROFILE.fullInstitute}.
                My interests revolve around Python development, Machine Learning, Artificial
                Intelligence and automation.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
                I enjoy understanding problems, experimenting with technologies and turning ideas into
                practical applications. From working with datasets and building machine learning
                pipelines to exploring document intelligence and automated workflows, I am
                continuously developing my engineering skills.
              </p>
            </div>

            {/* Academic Coordinates Strip */}
            <div id="credentials" className="about-reveal grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-gutter-md">
              <div className="bg-surface-container border border-outline p-gutter-md rounded-sm">
                <span
                  className="block font-label text-label-sm text-on-surface-variant uppercase mb-gutter-xs"
                  data-design-text-token="label-sm"
                >
                  Degree
                </span>
                <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  {PROFILE.degree}
                </span>
              </div>
              <div className="bg-surface-container border border-outline p-gutter-md rounded-sm">
                <span
                  className="block font-label text-label-sm text-on-surface-variant uppercase mb-gutter-xs"
                  data-design-text-token="label-sm"
                >
                  Institute
                </span>
                <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">
                  {PROFILE.institute}
                </span>
              </div>
              <div className="bg-surface-container border border-outline p-gutter-md rounded-sm">
                <span
                  className="block font-label text-label-sm text-on-surface-variant uppercase mb-gutter-xs"
                  data-design-text-token="label-sm"
                >
                  CGPA
                </span>
                <span
                  className="font-title text-title-md text-primary-text tabular-nums"
                  data-design-text-token="title-md"
                >
                  {PROFILE.cgpa}
                </span>
              </div>
              <div className="bg-surface-container border border-outline p-gutter-md rounded-sm">
                <span
                  className="block font-label text-label-sm text-on-surface-variant uppercase mb-gutter-xs"
                  data-design-text-token="label-sm"
                >
                  Graduation
                </span>
                <span
                  className="font-title text-title-md text-on-surface tabular-nums"
                  data-design-text-token="title-md"
                >
                  {PROFILE.graduation}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Workspace Photograph */}
          <div className="lg:col-span-5 about-reveal">
            <div className="relative bg-surface-container border border-outline p-gutter-md rounded-sm">
              <span
                className="absolute -top-[1px] -right-[1px] w-4 h-4 border-t-2 border-r-2 border-primary"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-[1px] -left-[1px] w-4 h-4 border-b-2 border-l-2 border-secondary"
                aria-hidden="true"
              />

              <img
                src={PROFILE.aboutImageUrl}
                alt="Minimalist dark developer workstation in Udaipur"
                className="w-full h-72 md:h-80 object-cover rounded-sm mb-gutter-md"
              />

              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span
                    className="font-label text-label-sm text-primary-text uppercase"
                    data-design-text-token="label-sm"
                  >
                    Current Status
                  </span>
                  <span
                    className="font-label text-label-sm text-on-surface-variant"
                    data-design-text-token="label-sm"
                  >
                    Udaipur, Rajasthan
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  {PROFILE.availability}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Timeline of Learning & Development */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span
              className="font-label text-label-sm text-secondary-text uppercase block mb-gutter-xs"
              data-design-text-token="label-sm"
            >
              Progression
            </span>
            <h2
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
              data-design-text-token="headline-lg"
            >
              Timeline of learning &amp; building.
            </h2>
          </div>
          <Link
            to="/education"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary-text hover:underline uppercase"
          >
            <span>Education &amp; Certifications</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="about-timeline-list relative border-l border-outline ml-gutter-sm md:ml-gutter-md pl-gutter-lg md:pl-gutter-xl flex flex-col gap-gutter-xl">
          {LEARNING_TIMELINE.map((entry) => (
            <div key={entry.period} className="about-timeline-item relative">
              <span
                className={`about-timeline-node absolute -left-[29px] md:-left-[37px] top-1.5 w-3 h-3 rounded-full ${NODE_CLASS[entry.accent]}`}
                aria-hidden="true"
              />
              <span
                className={`font-label text-label-sm uppercase block mb-gutter-xs ${LABEL_CLASS[entry.accent]}`}
                data-design-text-token="label-sm"
              >
                {entry.period}
              </span>
              <h3
                className="font-title text-title-lg text-on-surface text-balance mb-gutter-xs"
                data-design-text-token="title-lg"
              >
                {entry.title}
              </h3>
              <p
                className="font-body text-body-md text-on-surface-variant max-w-prose"
                data-design-text-token="body-md"
              >
                {entry.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
