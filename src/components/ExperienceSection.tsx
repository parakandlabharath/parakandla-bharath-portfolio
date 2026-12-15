import React, { useEffect, useRef, useState } from 'react';
import { FileDown } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, TIMELINE_ITEMS } from '../data/portfolioData';
import { calculateTimelineProgress } from '../utils/portfolioLogic';
import { GlassCard } from './GlassCard';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let ticking = false;
    const update = () => {
      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const ratio = calculateTimelineProgress(rect.top, rect.height, window.innerHeight);
        setProgress(ratio);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="experience"
      className="relative z-[1] mx-auto max-w-[1220px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div data-reveal="text" className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
          03 · Experience &amp; Education
        </p>
        <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
          My learning path and <span className="accent-italic font-normal">internship</span> work.
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Vertical timeline with progressive accent fill and node dots */}
        <div className="lg:col-span-7">
          <div
            ref={timelineRef}
            className="relative pl-7 sm:pl-9"
            style={{ '--timeline-progress': progress.toFixed(3) } as React.CSSProperties}
          >
            {/* Base hairline connector */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[9px] w-px bg-[var(--border-strong)] sm:left-[11px]"
            />
            {/* Progressive accent line drawn smoothly on scroll */}
            <div
              aria-hidden="true"
              className="timeline-progress-line absolute top-3 bottom-3 left-[8.5px] w-[2px] rounded-full sm:left-[10.5px]"
            />

            <div className="flex flex-col gap-6">
              {TIMELINE_ITEMS.map((item, idx) => {
                const threshold = idx === 0 ? 0.12 : 0.6;
                const isDotActive = progress >= threshold;
                return (
                <div key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className={`timeline-node-dot absolute -left-7 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg-base)] sm:-left-9 ${
                      isDotActive ? 'is-active' : ''
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  </span>

                  <GlassCard reveal="card" revealDelayMs={idx * 80} className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                      <span className="text-[var(--accent)]">{item.kind}</span>
                      <span className="tabular-nums text-[var(--text-muted)]">{item.period}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {item.organization}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {item.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                  </GlassCard>
                </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Certifications & Résumé download card */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex flex-col gap-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <GlassCard key={cert.provider} reveal="card" revealDelayMs={idx * 65} className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {cert.provider}
                  </h3>
                  <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)] whitespace-nowrap">
                    {cert.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cert.note}
                </p>
              </GlassCard>
            ))}
          </div>

          <GlassCard strong reveal="card" revealDelayMs={200} className="p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Résumé
            </p>
            <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
              One-page PDF copy
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Includes my B.Tech CSE timeline, IIIDT-Blackbucks internship, core skills, and project
              repository links.
            </p>
            <a
              href={PROFILE.resumeUrl}
              download="Parakandla-Bharath-Resume.pdf"
              className="btn-primary-motion mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" />
              <span>Download résumé (PDF)</span>
            </a>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
