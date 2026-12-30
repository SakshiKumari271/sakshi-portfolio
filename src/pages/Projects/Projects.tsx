import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github } from 'lucide-react';
import { ProjectShowcase } from '../../components/ProjectShowcase';
import { FLAGSHIP_PROJECTS, SUPPORTING_PROJECTS } from '../../data/projects';
import { PROFILE } from '../../data/profile';
import { gsap, prefersReducedMotion } from '../../utils/motion';
import './Projects.css';

type FilterType = 'All' | 'Machine Learning' | 'AI / RAG' | 'Backend';

const FILTERS: FilterType[] = ['All', 'Machine Learning', 'AI / RAG', 'Backend'];

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('All');
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = 'Projects — Sakshi Kumari | THE WEB';
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.projects-reveal', {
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

  const filteredFlagship = useMemo(() => {
    if (filter === 'All') return FLAGSHIP_PROJECTS;
    if (filter === 'Machine Learning') return FLAGSHIP_PROJECTS.filter((p) => p.slug === 'finshield');
    if (filter === 'AI / RAG') return FLAGSHIP_PROJECTS.filter((p) => p.slug === 'manuscriptlens');
    return FLAGSHIP_PROJECTS.filter((p) => p.slug === 'coldforge');
  }, [filter]);

  return (
    <div ref={rootRef} className="flex-1">
      {/* Header */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <div className="projects-reveal flex items-center gap-gutter-sm">
              <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md text-primary uppercase" data-design-text-token="label-md">
                Selected Systems
              </span>
            </div>
            <h1
              className="projects-reveal font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
              data-design-text-token="display-lg"
            >
              Some things I&apos;ve built.
            </h1>
            <p className="projects-reveal font-body text-body-md text-on-surface-variant max-w-prose">
              Machine learning pipelines, document intelligence with RAG, and backend automation
              services — built to understand systems end-to-end.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="projects-reveal inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-container border border-outline hover:border-primary rounded-sm font-label text-label-md text-on-surface uppercase transition-colors duration-state-change shrink-0"
          >
            <Github className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>View GitHub Profile</span>
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="projects-reveal flex flex-wrap gap-gutter-sm" role="tablist" aria-label="Filter Projects">
          {FILTERS.map((item) => {
            const active = item === filter;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={
                  active
                    ? 'px-gutter-md py-gutter-sm bg-primary text-on-primary rounded-sm font-label text-label-md uppercase transition-colors duration-state-change'
                    : 'px-gutter-md py-gutter-sm bg-surface-container border border-outline text-on-surface-variant hover:border-primary hover:text-on-surface rounded-sm font-label text-label-md uppercase transition-colors duration-state-change'
                }
              >
                {item}
              </button>
            );
          })}
        </div>
      </section>

      {/* Flagship Systems */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        {filter === 'All' ? (
          <ProjectShowcase projects={filteredFlagship} />
        ) : (
          <div className="grid grid-cols-1 gap-gutter-lg">
            {filteredFlagship.map((project) => (
              <article
                key={project.slug}
                id={project.slug}
                className={`bg-surface-container border border-outline ${
                  project.accent === 'secondary' ? 'hover:border-secondary' : 'hover:border-primary'
                } rounded-sm p-gutter-lg flex flex-col gap-gutter-lg transition-colors duration-state-change`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
                  <span
                    className={`font-label text-label-sm uppercase ${
                      project.accent === 'secondary' ? 'text-secondary-text' : 'text-primary-text'
                    }`}
                  >
                    {project.index} · {project.category}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {project.stackLabel}
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                  <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-headline-md text-on-surface">{project.title}</h2>
                    <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-gutter-sm">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline rounded-sm font-label text-label-sm text-on-surface"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex flex-col gap-gutter-md bg-surface border border-outline-variant p-gutter-md rounded-sm">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Pipeline Flow
                    </span>
                    <div className="grid grid-cols-2 gap-gutter-sm">
                      {project.stages.map((s) => (
                        <div key={s.step} className="border-l-2 border-primary pl-gutter-sm">
                          <span className="block font-label text-label-sm text-on-surface-variant">
                            {s.step}
                          </span>
                          <span className="font-title text-title-md text-on-surface">{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface hover:text-primary-text transition-colors duration-state-change"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>Inspect Repository</span>
                    </a>
                  ) : (
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Full Case Study
                    </span>
                  )}
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary-text hover:underline uppercase"
                  >
                    <span>Open Case Study</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Supporting Experiments & CLI Utilities */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="mb-gutter-xl">
          <span className="font-label text-label-sm text-secondary-text uppercase block mb-gutter-xs">
            Additional Systems &amp; Utilities
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Experiments &amp; Python tooling.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {SUPPORTING_PROJECTS.map((item) => (
            <article
              key={item.title}
              className="projects-supporting-card bg-surface-container border border-outline hover:border-secondary rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-secondary-text uppercase">
                  {item.domain}
                </span>
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{item.description}</p>
              </div>
              <div className="flex flex-wrap gap-gutter-xs pt-gutter-sm border-t border-outline-variant">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="font-label text-label-sm text-on-surface-variant"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
