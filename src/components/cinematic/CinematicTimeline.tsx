import React from 'react';
import { Award } from 'lucide-react';
import { CERT_BADGES, TIMELINE_ENTRIES } from '../../data/cinematicData';

export function CinematicTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 py-24 sm:py-32 px-6 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        <div data-cinematic-reveal className="mb-14 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              04 / Experience, Education &amp; Activities
            </p>
          </div>
          <h2 id="experience-heading" className="chapter-title text-white">
            Foundations &amp; milestones.
          </h2>
        </div>

        <div className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-[var(--accent)] via-white/20 to-transparent"
          />

          <div className="space-y-8">
            {TIMELINE_ENTRIES.map((entry, idx) => (
              <div
                key={entry.title}
                data-cinematic-reveal
                style={{ ['--reveal-delay' as string]: `${idx * 90}ms` }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="timeline-red-node absolute -left-[27px] sm:-left-[39px] top-7 h-3.5 w-3.5 rounded-full bg-[var(--accent)]"
                />
                <article className="glass rounded-[28px] p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      {entry.kind}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-white/60">
                      {entry.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white/80">
                    {entry.org} · <span className="text-[var(--text-muted)]">{entry.location}</span>
                  </p>
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-3xl">
                    {entry.details}
                  </p>
                  {entry.todo && (
                    <p className="mt-3 text-xs text-[var(--text-muted)]">{entry.todo}</p>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Certification names are transcribed from the supplied résumé. */}
        {CERT_BADGES.length > 0 && (
        <div data-cinematic-reveal className="mt-14">
          <div className="mb-6 flex items-center gap-2.5 text-white">
            <Award className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="text-xl font-semibold tracking-tight">Certifications</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CERT_BADGES.map((cert) => (
              <div key={cert.provider} className="glass rounded-[24px] p-5 sm:p-6">
                <p className="text-lg font-bold tracking-tight text-white">{cert.provider}</p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{cert.label}</p>
                <p className="mt-3 text-xs text-[var(--text-muted)]">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
