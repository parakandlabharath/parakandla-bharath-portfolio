import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { GlassCard } from './GlassCard';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-[1] mx-auto max-w-[1220px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div data-reveal="text" className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
          02 · Technical Toolkit
        </p>
        <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
          Tools I use, and <span className="accent-italic font-normal">how</span> I use them.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          No made-up progress bars or percentages—just the languages, frameworks, and tools from my
          projects and coursework.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => (
          <GlassCard
            key={group.number}
            reveal="card"
            revealDelayMs={idx * 75}
            className="p-6"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
              <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                {group.title}
              </h3>
              <span className="font-mono text-xs tabular-nums text-[var(--accent)]">
                {group.number}
              </span>
            </div>

            <ul className="mt-4 flex flex-col divide-y divide-[var(--border-hairline)]">
              {group.skills.map((skill) => (
                <li key={skill.name} className="skill-row py-3.5 first:pt-1 last:pb-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{skill.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {skill.usage}
                  </p>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
