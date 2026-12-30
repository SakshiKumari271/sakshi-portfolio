import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github } from 'lucide-react';
import { FLAGSHIP_PROJECTS, ProjectDetail } from '../data/projects';

interface ProjectShowcaseProps {
  projects?: ProjectDetail[];
  compact?: boolean;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  projects = FLAGSHIP_PROJECTS,
  compact = false,
}) => {
  const [featured, ...secondaryList] = projects;
  if (!featured) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
      {/* Featured Large Card */}
      <article
        data-component-id="card-action"
        data-component-type="card"
        data-component-variant="action"
        className="project-card group lg:col-span-7 bg-surface-container border border-outline hover:border-primary rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-all duration-panel-reveal hover:-translate-y-0.5"
      >
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm text-primary-text uppercase" data-design-text-token="label-sm">
              {featured.index} · {featured.category}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
              {featured.stackLabel}
            </span>
          </div>

          <h3 className="font-headline text-headline-md text-on-surface group-hover:text-primary-text transition-colors duration-state-change" data-design-text-token="headline-md">
            {featured.title}
          </h3>

          <p className="font-body text-body-md text-on-surface-variant max-w-prose" data-design-text-token="body-md">
            {featured.summary}
          </p>

          {/* Mini Visual Risk / Pipeline Bar */}
          <div className="bg-surface border border-outline-variant p-gutter-md rounded-sm">
            <div className="flex flex-wrap items-center justify-between gap-gutter-xs mb-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase" data-design-text-token="label-sm">
                Pipeline Stages
              </span>
              <span className="font-label text-label-sm text-secondary-text" data-design-text-token="label-sm">
                {featured.stages.map((s) => s.label).join(' → ')}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-gutter-xs h-2">
              <div
                className="pipeline-segment-pulse bg-secondary rounded-sm"
                style={{ animationDelay: '0ms' }}
              />
              <div
                className="pipeline-segment-pulse bg-secondary rounded-sm"
                style={{ animationDelay: '450ms' }}
              />
              <div
                className="pipeline-segment-pulse bg-primary-container rounded-sm"
                style={{ animationDelay: '900ms' }}
              />
              <div
                className="pipeline-segment-pulse bg-primary rounded-sm"
                style={{ animationDelay: '1350ms' }}
              />
            </div>
          </div>

          {!compact && (
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              {featured.stack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline rounded-sm font-label text-label-sm text-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          {featured.githubUrl ? (
            <a
              href={featured.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface hover:text-primary-text transition-colors duration-state-change"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span data-design-text-token="label-md">Inspect Repository</span>
            </a>
          ) : (
            <span className="font-label text-label-sm text-on-surface-variant uppercase">Case Study</span>
          )}
          <Link
            to={`/projects/${featured.slug}`}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary-text hover:underline"
          >
            <span data-design-text-token="label-md">Architecture &amp; Details</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </footer>
      </article>

      {/* Stacked Right Column */}
      <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
        {secondaryList.map((project) => {
          const isSecondary = project.accent === 'secondary';
          return (
            <article
              key={project.slug}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className={`project-card group flex-1 bg-surface-container border border-outline ${
                isSecondary ? 'hover:border-secondary' : 'hover:border-primary'
              } rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-panel-reveal hover:-translate-y-0.5`}
            >
              <div className="flex flex-col gap-gutter-sm">
                <span
                  className={`font-label text-label-sm ${
                    isSecondary ? 'text-secondary-text' : 'text-primary-text'
                  } uppercase`}
                  data-design-text-token="label-sm"
                >
                  {project.index} · {project.category}
                </span>
                <h3
                  className="font-title text-title-lg text-on-surface group-hover:text-on-surface transition-colors duration-state-change"
                  data-design-text-token="title-lg"
                >
                  {project.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">
                  {project.summary}
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
                <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">
                  {project.stackLabel}
                </span>
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary-text hover:underline"
                >
                  <span data-design-text-token="label-md">Explore</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </footer>
            </article>
          );
        })}
      </div>
    </div>
  );
};
