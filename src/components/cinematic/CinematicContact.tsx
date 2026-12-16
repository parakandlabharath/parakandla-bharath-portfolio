import React, { useMemo, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/cinematicData';
import {
  assemblePortfolioEmail,
  buildContactMailto,
  ContactFormInput,
  validateContactForm,
} from '../../utils/cinematicLogic';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export function CinematicContact() {
  const email = useMemo(() => assemblePortfolioEmail(), []);
  const mailtoHref = useMemo(() => buildContactMailto(), []);

  const [form, setForm] = useState<ContactFormInput>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus('idle');
      return;
    }

    setErrors({});
    if (PORTFOLIO_PROFILE.formspreeEndpoint.includes('YOUR_FORM_ID')) {
      setStatus('unconfigured');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(PORTFOLIO_PROFILE.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error('Request failed');
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 pt-24 pb-12 sm:pt-32 px-6 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div data-cinematic-reveal className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
                05 / Contact
              </p>
            </div>
            <h2 id="contact-heading" className="chapter-title text-white">
              Let&apos;s build something.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              Looking for entry-level Java full-stack or backend roles. Email is the best way to reach me while the message form is being connected.
            </p>

            <div className="mt-8 space-y-3">
              <div className="glass rounded-[22px] p-4 flex items-center justify-between gap-3">
                <a
                  href={mailtoHref}
                  className="flex min-w-0 items-center gap-3 text-sm sm:text-base font-medium text-white hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="truncate">{email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="glass-inner shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white/90 hover:border-white/30"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <span
                role="status"
                aria-live="polite"
                aria-hidden={!copied}
                className="block text-xs text-white/60 min-h-[16px]"
              >
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn glass px-5 py-2.5 text-sm text-white hover:border-white/30"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn glass px-5 py-2.5 text-sm text-white hover:border-white/30"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={PORTFOLIO_PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn glass px-5 py-2.5 text-sm text-white hover:border-white/30"
                >
                  Resume
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div data-cinematic-reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass rounded-[32px] p-6 sm:p-8 space-y-5"
            >
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/70 mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="glass-inner w-full rounded-[18px] px-4 py-3 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-[var(--accent)]"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-[#ff6b7d]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/70 mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="glass-inner w-full rounded-[18px] px-4 py-3 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-[var(--accent)]"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-[#ff6b7d]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/70 mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell me about the role or project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="glass-inner w-full rounded-[18px] px-4 py-3 text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none focus:border-[var(--accent)] resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-[#ff6b7d]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="pill-btn bg-[var(--accent)] px-7 py-3.5 text-sm sm:text-[15px] text-white hover:bg-[#ff4259] disabled:opacity-55"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                <span className="text-xs text-[var(--text-muted)]">
                  Use the email link for a direct reply
                </span>
              </div>

              {status === 'success' && (
                <p role="status" className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white">
                  Thanks for reaching out. Your message has been sent.
                </p>
              )}

              {status === 'error' && (
                <p role="alert" className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-3 text-sm text-white">
                  Could not send automatically. Please email{' '}
                  <a href={mailtoHref} className="underline">
                    {email}
                  </a>{' '}
                  directly.
                </p>
              )}

              {status === 'unconfigured' && (
                <p role="status" className="rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white/85">
                  Form endpoint is not configured yet (replace <code className="text-[var(--accent)]">YOUR_FORM_ID</code> with your Formspree ID). Meanwhile, you can{' '}
                  <a href={mailtoHref} className="underline text-white">
                    send an email directly
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-white/30 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
