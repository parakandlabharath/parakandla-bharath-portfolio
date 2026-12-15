import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MORE_WORK, PRINCIPLES, PROFILE } from '../data/portfolioData';
import { GlassCard } from './GlassCard';

export function AboutAndWorkSection() {
  return (
    <>
      {/* About section */}
      <section
        id="about"
        className="relative z-[1] mx-auto max-w-[1220px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div data-reveal="text" className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            04 · About
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
            How I approach <span className="accent-italic font-normal">everyday</span> engineering.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Profile card */}
          <GlassCard strong reveal="card" className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Profile
              </p>
              <dl className="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
                <div className="flex justify-between gap-4 py-3 first:pt-0">
                  <dt className="text-[var(--text-muted)]">Degree</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">{PROFILE.degree}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[var(--text-muted)]">College</dt>
                  <dd className="max-w-[240px] text-right font-medium text-[var(--text-primary)]">
                    {PROFILE.college}, {PROFILE.collegeLocation}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[var(--text-muted)]">Location</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">{PROFILE.location}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3 last:pb-0">
                  <dt className="text-[var(--text-muted)]">Primary language</dt>
                  <dd className="text-right font-mono font-medium text-[var(--accent)]">
                    {PROFILE.primaryLanguage}
                  </dd>
                </div>
              </dl>
            </div>

            <blockquote className="mt-6 border-t border-[var(--border-hairline)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <span className="font-serif italic text-[17px] text-[var(--text-primary)]">
                “I like turning small ideas into working endpoints with clear names, honest
                validation, and simple structure I can explain line by line.”
              </span>
            </blockquote>
          </GlassCard>

          {/* Three principle cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {PRINCIPLES.map((item, idx) => (
              <GlassCard
                key={item.number}
                reveal="card"
                revealDelayMs={idx * 70}
                className="flex flex-col p-6"
              >
                <span className="font-mono text-xs tabular-nums text-[var(--accent)]">
                  {item.number}
                </span>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* More work compact grid */}
      <section
        aria-labelledby="more-work-heading"
        className="relative z-[1] mx-auto max-w-[1220px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
      >
        <div data-reveal="text" className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              More Work
            </p>
            <h2
              id="more-work-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Other GitHub repositories
            </h2>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="link-wipe text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <span>View GitHub profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MORE_WORK.map((repo, idx) => (
            <GlassCard key={repo.name} reveal="card" revealDelayMs={idx * 60} className="p-5">
              <a
                href={repo.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-mono text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors break-words">
                      {repo.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {repo.summary}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  github.com/parakandlabharath
                </span>
              </a>
            </GlassCard>
          ))}
        </div>
      </section>
    </>
  );
}
