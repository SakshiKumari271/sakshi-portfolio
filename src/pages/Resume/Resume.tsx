import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Mail, Printer } from 'lucide-react';
import { Button } from '../../components/Button';
import { PROFILE } from '../../data/profile';
import { gsap, prefersReducedMotion } from '../../utils/motion';
import './Resume.css';

const RESUME_SKILLS = [
  {
    group: 'Programming & Logic',
    items: 'Core Python (List Comprehensions, Match-Case, Tuples/Sets), File I/O, OOP, Data Structures.',
  },
  {
    group: 'Machine Learning',
    items:
      'Scikit-learn, Imbalanced-learn (SMOTE), Feature Engineering, Anomaly Detection, Model Evaluation (Precision-Recall, F1-Score, ROC-AUC).',
  },
  {
    group: 'Deep Learning & NLP',
    items:
      'PyTorch, Hugging Face Transformers, DeBERTa-v3, Natural Language Inference (NLI), ONNX, ONNX Runtime.',
  },
  {
    group: 'Data Analysis',
    items: 'Pandas, NumPy, Matplotlib, Seaborn, Data Cleaning & Transformation.',
  },
  {
    group: 'AI & Automation',
    items: 'n8n, LangChain, AI APIs, Workflow Automation.',
  },
  {
    group: 'Tools & Dev',
    items: 'Git, GitHub (Branching/Merging), VS Code, Virtual Environments (venv), Flask, Streamlit.',
  },
  {
    group: 'CS Fundamentals',
    items: 'Operating Systems (Memory/Process Management), SDLC, UI/UX Principles.',
  },
];

const RESUME_KEY_PROJECTS = [
  {
    title: '1) FinShield – Fraud Detection System',
    meta: 'Python, Scikit-learn, Pandas, SMOTE, Matplotlib',
    detailRoute: '/projects/finshield',
    githubUrl: 'https://github.com/SakshiKumari271/fraud-detection-system',
    bullets: [
      'Developed an end-to-end ML pipeline to identify fraudulent financial transactions using advanced feature engineering and data scaling.',
      'Resolved data imbalance by implementing SMOTE, significantly improving the model’s ability to detect rare fraud cases.',
      'Optimized precision through rigorous EDA and threshold fine-tuning, resulting in a substantial reduction in false positives.',
    ],
  },
  {
    title: '2) ManuscriptLens AI',
    meta: 'Python, OpenCV, EasyOCR, FAISS, RAG',
    detailRoute: '/projects/manuscriptlens',
    githubUrl: PROFILE.githubUrl,
    bullets: [
      'Built an AI-powered manuscript digitization and OCR platform.',
      'Implemented image processing, Devanagari text extraction and semantic search.',
      'Integrated RAG-based Q&A with LLMs and OCR evaluation (CER/WER).',
    ],
  },
];

const RESUME_TEAM_PROJECT = {
  title: '1) ColdForge – Outreach Platform',
  meta: 'Flask | Python | SMTP | LangChain | Role: Backend Developer',
  detailRoute: '/projects/coldforge',
  githubUrl: PROFILE.githubUrl,
  bullets: [
    'Developed REST APIs for SMTP email verification, email permutation, and bulk CSV processing.',
    'Integrated OpenAI/Groq AI models using API keys with LangChain for AI-powered cold email generation.',
    'Built backend services with validation, error handling, and seamless frontend integration.',
  ],
};

const RESUME_CERTS = [
  { title: 'Introduction to Machine Learning', issuer: 'NPTEL (IIT Madras)', date: 'Oct 2024' },
  { title: 'Introduction to Operating Systems', issuer: 'NPTEL (IIT Kharagpur)', date: 'Nov 2025' },
  { title: 'Object-Oriented Programming', issuer: 'NPTEL (IIT Roorkee)', date: 'May 2025' },
  { title: 'Deloitte Virtual Internship', issuer: 'Completed via Forage', date: 'July 2025' },
];

export const Resume: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = 'Resume — Sakshi Kumari | THE WEB';
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.resume-reveal', {
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div ref={rootRef} className="flex-1">
      {/* Screen Toolbar */}
      <section className="no-print max-w-[1000px] mx-auto px-gutter-md md:px-page-margin pt-section-sm pb-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="resume-reveal flex items-center gap-gutter-md">
          <Link
            to="/about"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change"
          >
            <ArrowLeft className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>Back</span>
          </Link>
          <span className="text-outline">|</span>
          <span className="font-label text-label-md text-primary uppercase">Curriculum Vitae</span>
        </div>

        <div className="resume-reveal flex flex-wrap items-center gap-gutter-sm">
          <Button onClick={handlePrint} variant="primary" magnetic={false} className="!py-gutter-sm !px-gutter-md !text-label-md">
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </Button>
          <Button href={`mailto:${PROFILE.email}`} variant="ghost" magnetic={false}>
            <Mail className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span>Email</span>
          </Button>
        </div>
      </section>

      {/* Printable Resume Sheet */}
      <section className="resume-page-wrapper max-w-[1000px] mx-auto px-gutter-md md:px-page-margin pb-section-lg">
        <article
          id="resume-sheet"
          className="resume-reveal relative bg-surface-container border border-outline rounded-sm p-gutter-lg sm:p-gutter-xl md:p-12 flex flex-col gap-gutter-lg"
        >
          <span
            className="resume-accent-corner absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-primary"
            aria-hidden="true"
          />
          <span
            className="resume-accent-corner absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-secondary"
            aria-hidden="true"
          />

          {/* Header Block */}
          <header className="text-center flex flex-col gap-1.5 pb-gutter-md border-b border-outline-variant">
            <h1 className="resume-print-name font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-tight">
              {PROFILE.name}
            </h1>
            <p className="font-body text-body-md text-on-surface">
              AI/ML &amp; Automation Enthusiast | Python Developer | Data Science Learner
            </p>
            <p className="font-label text-label-sm text-on-surface-variant tabular-nums">
              (+91) 9783555960 |{' '}
              <a href={`mailto:${PROFILE.email}`} className="hover:text-on-surface underline-offset-2 hover:underline">
                {PROFILE.email}
              </a>{' '}
              | Udaipur, India
            </p>
            <p className="font-label text-label-sm text-secondary-text flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {PROFILE.linkedinLabel}
              </a>
              <span className="text-on-surface-variant">|</span>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {PROFILE.githubLabel}
              </a>
              <span className="text-on-surface-variant">|</span>
              <Link to="/" className="hover:underline">
                Portfolio
              </Link>
            </p>
          </header>

          {/* Technical Skills */}
          <section className="flex flex-col gap-gutter-xs">
            <h2 className="resume-section-heading font-label text-label-lg text-primary-text uppercase border-b border-outline pb-1">
              Technical Skills
            </h2>
            <ul className="flex flex-col gap-1.5 pl-4 list-disc marker:text-primary">
              {RESUME_SKILLS.map((row) => (
                <li key={row.group} className="font-body text-body-sm text-on-surface-variant">
                  <strong className="text-on-surface font-semibold">{row.group}:</strong> {row.items}
                </li>
              ))}
            </ul>
          </section>

          {/* Key Projects */}
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="resume-section-heading font-label text-label-lg text-primary-text uppercase border-b border-outline pb-1">
              Key Projects
            </h2>
            <div className="flex flex-col gap-gutter-md">
              {RESUME_KEY_PROJECTS.map((proj) => (
                <div key={proj.title} className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <p className="font-body text-body-sm text-on-surface">
                      <Link to={proj.detailRoute} className="font-semibold hover:text-primary-text transition-colors duration-state-change">
                        {proj.title}
                      </Link>{' '}
                      <span className="text-on-surface-variant italic">| {proj.meta} | </span>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-secondary-text hover:underline"
                      >
                        GitHub
                        <ArrowUpRight className="no-print w-3 h-3" aria-hidden="true" />
                      </a>
                    </p>
                  </div>
                  <ul className="pl-5 list-disc flex flex-col gap-0.5 marker:text-secondary">
                    {proj.bullets.map((b) => (
                      <li key={b} className="font-body text-body-sm text-on-surface-variant">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Team Project */}
          <section className="flex flex-col gap-gutter-xs">
            <h2 className="resume-section-heading font-label text-label-lg text-primary-text uppercase border-b border-outline pb-1">
              Team Project
            </h2>
            <div className="flex flex-col gap-1">
              <p className="font-body text-body-sm text-on-surface">
                <Link to={RESUME_TEAM_PROJECT.detailRoute} className="font-semibold hover:text-primary-text transition-colors duration-state-change">
                  {RESUME_TEAM_PROJECT.title}
                </Link>{' '}
                <span className="text-on-surface-variant italic">| {RESUME_TEAM_PROJECT.meta} | </span>
                <a
                  href={RESUME_TEAM_PROJECT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-secondary-text hover:underline"
                >
                  GitHub
                  <ArrowUpRight className="no-print w-3 h-3" aria-hidden="true" />
                </a>
              </p>
              <ul className="pl-5 list-disc flex flex-col gap-0.5 marker:text-secondary">
                {RESUME_TEAM_PROJECT.bullets.map((b) => (
                  <li key={b} className="font-body text-body-sm text-on-surface-variant">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Experience & Research */}
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="resume-section-heading font-label text-label-lg text-primary-text uppercase border-b border-outline pb-1">
              Experience
            </h2>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-body text-body-sm font-semibold text-on-surface">
                  Automation Engineer | Iverton AI
                </p>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  May 2026 – Aug 2026
                </span>
              </div>
              <ul className="pl-5 list-disc flex flex-col gap-0.5 marker:text-primary">
                <li className="font-body text-body-sm text-on-surface-variant">
                  Build Automation using n8n.
                </li>
                <li className="font-body text-body-sm text-on-surface-variant">
                  Work as a Quality Assurance, test UI flow, functional testing.
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-1 pt-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-body text-body-sm font-semibold text-on-surface">
                  Research Publication | JETIR Journal | The Evolution of Sentiment Analysis in NLP{' '}
                  <Link to="/research" className="font-normal text-secondary-text hover:underline">
                    | View Paper
                  </Link>
                </p>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  2025
                </span>
              </div>
              <ul className="pl-5 list-disc flex flex-col gap-0.5 marker:text-secondary">
                <li className="font-body text-body-sm text-on-surface-variant">
                  Published systematic review on NLP evolution, covering the shift from lexicon-based
                  models to Transformers (BERT/RoBERTa).
                </li>
                <li className="font-body text-body-sm text-on-surface-variant">
                  Analyzed multimodal sentiment and audio-visual integration to improve cross-modal
                  consistency and detection accuracy.
                </li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section className="flex flex-col gap-gutter-xs">
            <h2 className="resume-section-heading font-label text-label-lg text-primary-text uppercase border-b border-outline pb-1">
              Education
            </h2>
            <ul className="pl-4 list-disc flex flex-col gap-1.5 marker:text-primary">
              <li className="font-body text-body-sm text-on-surface-variant">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <strong className="text-on-surface font-semibold">Bachelor of Technology</strong>{' '}
                    (Computer Science and Engineering) | CGPA: 8.49
                  </span>
                  <span className="font-label text-label-sm tabular-nums">2023 – Present</span>
                </div>
                <p className="pl-3 text-on-surface-variant">
                  ○ Geetanjali Institute of Technical Studies, Udaipur | (Current Status: 4th Year / 6th Semester)
                </p>
              </li>
              <li className="font-body text-body-sm text-on-surface-variant">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>
                    <strong className="text-on-surface font-semibold">Senior Secondary (12th Grade)</strong>{' '}
                    | V.B. Balika Vidyapith School
                  </span>
                  <span className="font-label text-label-sm tabular-nums">2023</span>
                </div>
              </li>
            </ul>
          </section>

          {/* Certifications & Achievements */}
          <section className="flex flex-col gap-gutter-xs">
            <h2 className="resume-section-heading font-label text-label-lg text-primary-text uppercase border-b border-outline pb-1">
              Certifications &amp; Achievements
            </h2>
            <ul className="pl-4 list-disc flex flex-col gap-1 marker:text-secondary">
              {RESUME_CERTS.map((cert) => (
                <li key={cert.title} className="font-body text-body-sm text-on-surface-variant">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span>
                      <strong className="text-on-surface font-semibold">{cert.title}:</strong>{' '}
                      {cert.issuer}
                    </span>
                    <span className="font-label text-label-sm tabular-nums">{cert.date}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </section>
    </div>
  );
};
