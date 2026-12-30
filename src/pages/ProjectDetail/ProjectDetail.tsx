import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Github } from 'lucide-react';
import { Button } from '../../components/Button';
import { FLAGSHIP_PROJECTS, ProjectDetail as ProjectDetailData } from '../../data/projects';
import { gsap, prefersReducedMotion } from '../../utils/motion';
import './ProjectDetail.css';

interface ProjectDetailProps {
  slug: ProjectDetailData['slug'];
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ slug }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const projectIndex = FLAGSHIP_PROJECTS.findIndex((p) => p.slug === slug);
  const project = FLAGSHIP_PROJECTS[projectIndex] ?? FLAGSHIP_PROJECTS[0];
  const nextProject = FLAGSHIP_PROJECTS[(projectIndex + 1) % FLAGSHIP_PROJECTS.length];
  const isSecondary = project.accent === 'secondary';

  useEffect(() => {
    document.title = `${project.shortTitle} — Sakshi Kumari | THE WEB`;
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.detail-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [project.shortTitle]);

  return (
    <div ref={rootRef} className="flex-1">
      {/* Header & Summary */}
      <section className="relative border-b border-outline overflow-hidden">
        <div className="absolute inset-0 perspective-grid opacity-25 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
          <Link
            to="/projects"
            className="detail-reveal inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase mb-gutter-lg transition-colors duration-state-change"
          >
            <ArrowLeft className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="detail-reveal flex items-center gap-gutter-sm">
                <span
                  className={`inline-block w-6 h-0.5 ${isSecondary ? 'bg-secondary' : 'bg-primary'}`}
                  aria-hidden="true"
                />
                <span
                  className={`font-label text-label-md uppercase ${
                    isSecondary ? 'text-secondary-text' : 'text-primary'
                  }`}
                >
                  {project.index} · {project.category}
                </span>
              </div>

              <h1 className="detail-reveal font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {project.title}
              </h1>

              <p className="detail-reveal font-body text-body-lg text-on-surface max-w-prose">
                {project.tagline}
              </p>

              <p className="detail-reveal font-body text-body-md text-on-surface-variant max-w-prose">
                {project.summary}
              </p>

              <div className="detail-reveal flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                {project.githubUrl && (
                  <Button
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>Inspect Repository</span>
                  </Button>
                )}
                <Button to="/contact" variant="secondary">
                  <span>Discuss This System</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Code Snapshot Frame */}
            <div className="lg:col-span-5 detail-reveal">
              <div className="relative bg-surface-container border border-outline rounded-sm p-gutter-lg halftone-subtle">
                <span
                  className={`absolute -top-[1px] -left-[1px] w-3 h-3 border-t-2 border-l-2 ${
                    isSecondary ? 'border-secondary' : 'border-primary'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`absolute -bottom-[1px] -right-[1px] w-3 h-3 border-b-2 border-r-2 ${
                    isSecondary ? 'border-primary' : 'border-secondary'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between pb-gutter-md mb-gutter-md border-b border-outline">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className={`w-2 h-2 rounded-full ${isSecondary ? 'bg-secondary' : 'bg-primary'}`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm text-on-surface uppercase">
                      {project.codeSnippet.filename}
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-secondary-text">
                    {project.codeSnippet.runtime}
                  </span>
                </div>

                <pre className="font-label text-label-md text-on-surface overflow-x-auto leading-relaxed">
                  <code>{project.codeSnippet.code}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Pipeline Stages */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="mb-gutter-xl">
          <span className="font-label text-label-sm text-primary uppercase block mb-gutter-xs">
            Architecture
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Pipeline stages.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {project.stages.map((stage, idx) => (
            <div
              key={stage.step}
              className={`detail-stage-card bg-surface-container border border-outline ${
                idx >= 2 ? 'hover:border-primary' : 'hover:border-secondary'
              } rounded-sm p-gutter-lg flex flex-col gap-gutter-sm`}
            >
              <span
                className={`font-label text-label-sm uppercase ${
                  idx >= 2 ? 'text-primary-text' : 'text-secondary-text'
                }`}
              >
                Stage {stage.step}
              </span>
              <h3 className="font-title text-title-lg text-on-surface">{stage.label}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{stage.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem, Approach & Stack */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-secondary-text uppercase">Problem</span>
              <h2 className="font-headline text-headline-md text-on-surface">What needed solving</h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {project.problem}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-primary-text uppercase">Engineering Approach</span>
              <h2 className="font-headline text-headline-md text-on-surface">How it works</h2>
              <ul className="flex flex-col gap-gutter-md">
                {project.approach.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-gutter-sm bg-surface-container border border-outline rounded-sm p-gutter-md"
                  >
                    <CheckCircle2
                      className={`w-4 h-4 mt-1 shrink-0 ${
                        isSecondary ? 'text-secondary-text' : 'text-primary-text'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-surface-container border border-outline rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Technology Stack
              </span>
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

            <div className="bg-surface-container border border-outline rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-primary-text uppercase">
                Evaluation &amp; Engineering Focus
              </span>
              <ul className="flex flex-col gap-gutter-sm">
                {project.evaluationFocus.map((point) => (
                  <li
                    key={point}
                    className="border-l-2 border-secondary pl-gutter-md font-body text-body-sm text-on-surface-variant"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Next Project Link */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
        <div>
          <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-gutter-xs">
            Next System
          </span>
          <span className="font-headline text-headline-md text-on-surface">{nextProject.title}</span>
        </div>
        <Button to={`/projects/${nextProject.slug}`} variant="primary">
          <span>Explore {nextProject.shortTitle}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </section>
    </div>
  );
};

export const FinShieldPage: React.FC = () => <ProjectDetail slug="finshield" />;
export const ManuscriptLensPage: React.FC = () => <ProjectDetail slug="manuscriptlens" />;
export const ColdForgePage: React.FC = () => <ProjectDetail slug="coldforge" />;
