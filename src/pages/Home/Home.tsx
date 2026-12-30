import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Github, Linkedin } from 'lucide-react';
import { Button } from '../../components/Button';
import { ProjectShowcase } from '../../components/ProjectShowcase';
import { EXPERIENCE_ITEMS, PROFILE, RESEARCH_PUBLICATION } from '../../data/profile';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../../utils/motion';
import './Home.css';

export const Home: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroBgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    document.title = 'THE WEB — Sakshi Kumari | AI/ML Engineer & Applied NLP';
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.from('.home-scroll-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.home-systems-section',
          start: 'top 90%',
          once: true,
        },
      });

      gsap.from('.home-snapshot-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#experience-preview',
          start: 'top 90%',
          once: true,
        },
      });

      window.setTimeout(() => ScrollTrigger.refresh(), 100);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const iverton = EXPERIENCE_ITEMS[0];

  return (
    <div ref={rootRef} className="flex-1">
      {/* HERO SECTION */}
      <section className="home-hero-section relative border-b border-outline overflow-hidden">
        {/* Architectural Urban Night Backdrop + Perspective Grid */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            ref={heroBgRef}
            src={PROFILE.heroImageUrl}
            alt=""
            className="home-hero-backdrop w-full h-full object-cover opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-surface/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/75" />
          <div className="absolute inset-0 perspective-grid opacity-40" />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Column: Editorial Typography & CTAs */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
                <span
                  className="font-label text-label-md text-primary uppercase tracking-widest"
                  data-design-text-token="label-md"
                >
                  {PROFILE.badge}
                </span>
              </div>

              <h1
                className="hero-reveal font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase tracking-tight text-balance"
                data-design-text-token="display-xl"
              >
                MODEL.
                <br />
                <span className="text-primary">VERIFY.</span>
                <br />
                DEPLOY.
              </h1>

              <p
                className="hero-reveal font-body text-body-lg text-on-surface max-w-prose text-pretty"
                data-design-text-token="body-lg"
              >
                I&apos;m Sakshi Kumari — a Computer Science Engineering student building applied
                AI/ML systems, retrieval-augmented pipelines, neural inference workflows, and
                intelligent automation in Python.
              </p>

              <p
                className="hero-reveal font-body text-body-md text-on-surface-variant max-w-prose text-pretty"
                data-design-text-token="body-md"
              >
                From imbalanced fraud detection to OCR-grounded Devanagari RAG — engineered for
                measurable reliability.
              </p>

              <div className="hero-reveal flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <Button to="/projects" variant="primary" data-component-id="button-primary">
                  <span data-design-text-token="label-lg">Explore My Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>

                <Button to="/about" variant="secondary" data-component-id="button-secondary">
                  <span data-design-text-token="label-lg">More About Me</span>
                </Button>
              </div>

              {/* Social & Location Metadata */}
              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-md border-t border-outline-variant">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
                >
                  <Github className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span data-design-text-token="label-md">{PROFILE.githubLabel}</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
                >
                  <Linkedin className="w-4 h-4 text-secondary-text" aria-hidden="true" />
                  <span data-design-text-token="label-md">{PROFILE.linkedinLabel}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Floating Python Code Composition & Perspective Frame */}
            <div className="lg:col-span-5 hero-reveal">
              <div className="home-code-frame bg-surface-container border border-outline rounded-sm p-gutter-lg halftone-subtle">
                <span
                  className="absolute -top-[1px] -left-[1px] w-3 h-3 border-t-2 border-l-2 border-primary"
                  aria-hidden="true"
                />
                <span
                  className="absolute -bottom-[1px] -right-[1px] w-3 h-3 border-b-2 border-r-2 border-secondary"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between pb-gutter-md mb-gutter-md border-b border-outline">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className="status-dot-pulse w-2 h-2 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span
                      className="font-label text-label-sm text-on-surface uppercase"
                      data-design-text-token="label-sm"
                    >
                      manuscriptlens_nli.py
                    </span>
                  </div>
                  <span
                    className="font-label text-label-sm text-secondary-text"
                    data-design-text-token="label-sm"
                  >
                    PYTORCH · RAG
                  </span>
                </div>

                <pre className="font-label text-label-md text-on-surface overflow-x-auto leading-relaxed">
                  <code>
                    <span className="text-primary-text">import</span> faiss, torch
                    {'\n'}
                    <span className="text-primary-text">from</span> transformers{' '}
                    <span className="text-primary-text">import</span> AutoTokenizer
                    {'\n\n'}
                    <span className="text-secondary-text">def</span>{' '}
                    <span className="text-on-surface">verify_claim</span>(q_vec, index, nli, k=
                    <span className="text-primary-text">4</span>):
                    {'\n'}    scores, ids = index.search(q_vec, k)
                    {'\n'}    ctx = [docs[i] <span className="text-primary-text">for</span> i{' '}
                    <span className="text-primary-text">in</span> ids[<span className="text-primary-text">0</span>]{' '}
                    <span className="text-primary-text">if</span> i != -<span className="text-primary-text">1</span>]
                    {'\n'}    <span className="text-primary-text">with</span> torch.no_grad():
                    {'\n'}        logits = nli(ctx, q_vec).logits
                    {'\n'}    <span className="text-primary-text">return</span> {'{'}
                    {'\n'}        <span className="text-secondary-text">&quot;entailment&quot;</span>
                    : round(logits.softmax(-<span className="text-primary-text">1</span>)[
                    <span className="text-primary-text">2</span>], <span className="text-primary-text">3</span>),
                    {'\n'}        <span className="text-secondary-text">&quot;top_score&quot;</span>
                    : round(float(scores[<span className="text-primary-text">0</span>][
                    <span className="text-primary-text">0</span>]), <span className="text-primary-text">3</span>),
                    {'\n'}    {'}'}
                  </code>
                </pre>

                <div className="mt-gutter-lg pt-gutter-md border-t border-outline-variant grid grid-cols-2 gap-gutter-md">
                  <div>
                    <span
                      className="block font-label text-label-sm text-on-surface-variant uppercase"
                      data-design-text-token="label-sm"
                    >
                      Focus
                    </span>
                    <span
                      className="font-title text-title-md text-on-surface"
                      data-design-text-token="title-md"
                    >
                      AI/ML · NLP · RAG
                    </span>
                  </div>
                  <div>
                    <span
                      className="block font-label text-label-sm text-on-surface-variant uppercase"
                      data-design-text-token="label-sm"
                    >
                      Location
                    </span>
                    <span
                      className="font-title text-title-md text-on-surface"
                      data-design-text-token="title-md"
                    >
                      {PROFILE.shortLocation}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Scroll Indicator */}
          <div className="mt-section-sm pt-gutter-lg border-t border-outline-variant flex items-center justify-between gap-gutter-md">
            <a
              href="#selected-work"
              className="flex items-center gap-gutter-sm font-label text-label-sm text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change"
            >
              <ArrowDown className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span data-design-text-token="label-sm">Scroll to explore AI systems</span>
            </a>
            <span
              className="font-label text-label-sm text-on-surface-variant tabular-nums"
              data-design-text-token="label-sm"
            >
              B.TECH CSE · CGPA {PROFILE.cgpa}
            </span>
          </div>
        </div>
      </section>

      {/* SELECTED SYSTEMS (Asymmetrical Preview) */}
      <section
        id="selected-work"
        className="home-systems-section max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline"
      >
        <div className="home-scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span
              className="font-label text-label-sm text-primary uppercase block mb-gutter-xs"
              data-design-text-token="label-sm"
            >
              Selected Work
            </span>
            <h2
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
              data-design-text-token="headline-lg"
            >
              Some things I&apos;ve built.
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:underline uppercase"
          >
            <span data-design-text-token="label-md">View All Projects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="home-scroll-reveal">
          <ProjectShowcase compact />
        </div>
      </section>

      {/* EXPERIENCE & RESEARCH SNAPSHOT */}
      <section
        id="experience-preview"
        className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          {/* Experience Snapshot */}
          <div className="home-snapshot-card bg-surface-container border border-outline hover:border-primary/70 transition-colors duration-state-change rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg">
            <div>
              <span
                className="font-label text-label-sm text-primary-text uppercase block mb-gutter-xs"
                data-design-text-token="label-sm"
              >
                Experience
              </span>
              <h2
                className="font-headline text-headline-md text-on-surface mb-gutter-md"
                data-design-text-token="headline-md"
              >
                Learning through real work.
              </h2>
              <div className="border-l-2 border-primary pl-gutter-md flex flex-col gap-gutter-xs">
                <span
                  className="font-label text-label-sm text-on-surface-variant uppercase"
                  data-design-text-token="label-sm"
                >
                  {iverton.period}
                </span>
                <h3
                  className="font-title text-title-lg text-on-surface"
                  data-design-text-token="title-lg"
                >
                  {iverton.organization} — {iverton.role}
                </h3>
                <p
                  className="font-body text-body-md text-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  {iverton.summary}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap gap-gutter-sm">
                {iverton.tools.slice(0, 3).map((tool) => (
                  <span
                    key={tool}
                    className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline rounded-sm font-label text-label-sm text-on-surface"
                    data-design-text-token="label-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <Link
                to="/experience"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary-text hover:underline uppercase"
              >
                <span>Details</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Research Snapshot */}
          <div
            id="research-preview"
            className="home-snapshot-card bg-surface-container border border-outline hover:border-secondary/80 transition-colors duration-state-change rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg"
          >
            <div>
              <span
                className="font-label text-label-sm text-secondary-text uppercase block mb-gutter-xs"
                data-design-text-token="label-sm"
              >
                Research Publication
              </span>
              <h2
                className="font-headline text-headline-md text-on-surface mb-gutter-md"
                data-design-text-token="headline-md"
              >
                Exploring the science behind intelligence.
              </h2>
              <div className="border-l-2 border-secondary pl-gutter-md flex flex-col gap-gutter-xs">
                <span
                  className="font-label text-label-sm text-on-surface-variant uppercase"
                  data-design-text-token="label-sm"
                >
                  {RESEARCH_PUBLICATION.journal}
                </span>
                <h3
                  className="font-title text-title-lg text-on-surface"
                  data-design-text-token="title-lg"
                >
                  {RESEARCH_PUBLICATION.title}
                </h3>
                <p
                  className="font-body text-body-md text-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  {RESEARCH_PUBLICATION.summary}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap gap-gutter-sm">
                {RESEARCH_PUBLICATION.keywords.slice(0, 2).map((kw) => (
                  <span
                    key={kw}
                    className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline rounded-sm font-label text-label-sm text-on-surface"
                    data-design-text-token="label-sm"
                  >
                    {kw}
                  </span>
                ))}
              </div>
              <Link
                to="/research"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-secondary-text hover:underline uppercase"
              >
                <span>Read Summary</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
