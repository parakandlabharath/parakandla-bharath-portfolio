import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { assembleContactEmail, buildMailtoHref } from '../utils/portfolioLogic';

interface ContactSectionProps {
  onCopied: () => void;
}

export function ContactSection({ onCopied }: ContactSectionProps) {
  const [copiedRecently, setCopiedRecently] = useState(false);

  // Assemble the email address in JavaScript instead of plain HTML markup.
  const emailAddress = useMemo(() => assembleContactEmail(), []);
  const mailtoHref = useMemo(() => buildMailtoHref(), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
    } catch {
      // Fallback copy method if clipboard permission is blocked in sandboxed frames.
      const input = document.createElement('textarea');
      input.value = emailAddress;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedRecently(true);
    onCopied();
    window.setTimeout(() => setCopiedRecently(false), 2200);
  };

  return (
    <>
      <section
        id="contact"
        className="relative z-[1] mx-auto max-w-[1220px] border-t border-[var(--border-hairline)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <div data-reveal="text" className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            05 · Contact
          </p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
            Open to entry-level <span className="accent-italic font-normal">backend</span> and
            full-stack roles.
          </h2>
          <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            If your startup or engineering team is hiring freshers who care about clean Java,
            Spring Boot, or Node.js APIs, reach out directly by email. No form required.
          </p>

          {/* Big JS-assembled email + copy & mailto actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={mailtoHref}
              className="link-wipe break-all text-xl font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)] sm:text-3xl"
            >
              {emailAddress}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address to clipboard"
              className="glass-surface inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer whitespace-nowrap"
            >
              {copiedRecently ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">{PROFILE.timezone}</p>

          {/* Direct profile buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={mailtoHref}
              className="btn-primary-motion inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Send email</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-surface inline-flex h-11 items-center gap-1.5 rounded-xl px-5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] whitespace-nowrap"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-surface inline-flex h-11 items-center gap-1.5 rounded-xl px-5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Parakandla-Bharath-Resume.pdf"
              className="glass-surface inline-flex h-11 items-center gap-1.5 rounded-xl px-5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] whitespace-nowrap"
            >
              <FileDown className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Résumé</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quiet, flat footer (no glass) */}
      <footer className="relative z-[1] border-t border-[var(--border-hairline)]">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-4 px-4 py-8 text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p className="font-mono text-[11px]">{PROFILE.timezone}</p>
        </div>
      </footer>
    </>
  );
}
