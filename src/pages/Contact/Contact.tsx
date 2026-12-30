import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '../../components/Button';
import { PROFILE } from '../../data/profile';
import { gsap, prefersReducedMotion } from '../../utils/motion';
import './Contact.css';

export const Contact: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'Contact — Sakshi Kumari | THE WEB';
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatus('sent');
  };

  return (
    <div ref={rootRef} className="flex-1">
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg border-b border-outline">
        <div className="contact-reveal flex items-center gap-gutter-sm mb-gutter-md">
          <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
          <span className="font-label text-label-md text-primary uppercase">Contact</span>
        </div>

        <h1 className="contact-reveal font-headline text-display-lg-mobile md:text-display-lg text-on-surface mb-gutter-md text-balance">
          Open for conversations &amp; opportunities.
        </h1>

        <p className="contact-reveal font-body text-body-lg text-on-surface-variant max-w-prose">
          {PROFILE.availability}
        </p>
      </section>

      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="contact-reveal contact-channel-card bg-surface-container border border-outline hover:border-primary rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-gutter-xs">
                  <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span className="font-label text-label-sm text-primary-text uppercase">Email</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <span>Copy</span>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-title text-title-md text-on-surface hover:text-primary-text transition-colors duration-state-change break-all"
              >
                {PROFILE.email}
              </a>
            </div>

            <a
              href={PROFILE.phoneHref}
              className="contact-reveal contact-channel-card bg-surface-container border border-outline hover:border-primary rounded-sm p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <div className="inline-flex items-center gap-gutter-xs">
                <Phone className="w-4 h-4 text-primary-text" aria-hidden="true" />
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Phone
                </span>
              </div>
              <span className="font-title text-title-md text-on-surface tabular-nums">
                {PROFILE.phone}
              </span>
            </a>

            <div className="contact-reveal bg-surface-container border border-outline rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-xs">
                <MapPin className="w-4 h-4 text-secondary-text" aria-hidden="true" />
                <span className="font-label text-label-sm text-secondary-text uppercase">
                  Location
                </span>
              </div>
              <span className="font-title text-title-md text-on-surface">{PROFILE.location}</span>
            </div>

            <div className="contact-reveal grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card bg-surface-container border border-outline hover:border-primary rounded-sm p-gutter-md flex items-center justify-between gap-gutter-sm"
              >
                <div className="inline-flex items-center gap-gutter-xs">
                  <Github className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span className="font-label text-label-md text-on-surface uppercase">GitHub</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card bg-surface-container border border-outline hover:border-secondary rounded-sm p-gutter-md flex items-center justify-between gap-gutter-sm"
              >
                <div className="inline-flex items-center gap-gutter-xs">
                  <Linkedin className="w-4 h-4 text-secondary-text" aria-hidden="true" />
                  <span className="font-label text-label-md text-on-surface uppercase">LinkedIn</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Direct Message Composer */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 contact-reveal relative bg-surface-container border border-outline rounded-sm p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <span
              className="absolute -top-[1px] -right-[1px] w-4 h-4 border-t-2 border-r-2 border-primary"
              aria-hidden="true"
            />
            <span
              className="absolute -bottom-[1px] -left-[1px] w-4 h-4 border-b-2 border-l-2 border-secondary"
              aria-hidden="true"
            />

            <div className="pb-gutter-md border-b border-outline-variant">
              <span className="font-label text-label-sm text-primary-text uppercase block mb-gutter-xs">
                Direct Note
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">Send a message</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="bg-surface border border-outline focus:border-primary focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors duration-state-change"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="bg-surface border border-outline focus:border-primary focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors duration-state-change"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Subject
              </span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship, collaboration, or engineering role"
                className="bg-surface border border-outline focus:border-primary focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors duration-state-change"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Message
              </span>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the project, role, or idea."
                className="bg-surface border border-outline focus:border-primary focus:outline-none rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors duration-state-change resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <Button type="submit" variant="primary">
                <span>Compose in Email Client</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </Button>
              {status === 'sent' && (
                <span className="font-label text-label-sm text-secondary-text uppercase">
                  Mail draft opened for {PROFILE.email}
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
