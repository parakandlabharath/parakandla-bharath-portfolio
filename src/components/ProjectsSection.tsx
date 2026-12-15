import React from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { PROJECTS, ProjectData } from '../data/portfolioData';
import { GlassCard } from './GlassCard';
import { CodeQuestDemo } from './CodeQuestDemo';
import { PriceTrackingDemo } from './PriceTrackingDemo';

function ProjectCard({ project }: { project: ProjectData }) {
  return (
    <GlassCard
      as="article"
      mobileSolid
      tiltMaxDeg={1.2}
      reveal="card"
      className={`p-5 sm:p-8 ${project.flagship ? 'border-[var(--border-strong)]' : ''}`}
    >
      {/* Project header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div className="min-w-0 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            <span className="tabular-nums text-[var(--accent)]">{project.index}</span>
            {project.flagship && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--text-primary)]">Flagship project</span>
              </>
            )}
          </div>

          <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.85rem]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.tagline}
          </p>

          {/* Tech stack list */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {project.sourceUrl ? (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary-motion inline-flex h-10 items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] whitespace-nowrap"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Source code</span>
              <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex h-10 items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap">
              Source code · Coming soon
            </span>
          )}

          <span className="inline-flex h-10 items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap">
            Live demo · Coming soon
          </span>
        </div>
      </div>

      {/* Problem & Approach callout cards with accent left border */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="accent-callout rounded-xl p-4 sm:p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Problem
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.problem}
          </p>
        </div>

        <div className="accent-callout rounded-xl p-4 sm:p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Approach
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.approach}
          </p>
        </div>
      </div>

      {/* Numbered flow steps */}
      <div className="mt-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Request flow steps
        </p>
        <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {project.flowSteps.map((step, idx) => (
            <li key={idx} className="inner-panel project-step-tile rounded-xl p-3.5">
              <span className="font-mono text-[10px] tabular-nums text-[var(--accent)]">
                Step {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Decisions & next improvement */}
      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-5 md:grid-cols-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Decisions and trade-offs
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.decisions}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Next improvement
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.nextImprovement}
          </p>
        </div>
      </div>

      {/* Interactive browser simulation */}
      {project.demoType === 'kanban' && (
        <div className="mt-6">
          <CodeQuestDemo />
        </div>
      )}
      {project.demoType === 'price' && (
        <div className="mt-6">
          <PriceTrackingDemo />
        </div>
      )}
    </GlassCard>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-[1] mx-auto max-w-[1220px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div data-reveal="text" className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
          01 · Selected Work
        </p>
        <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
          Projects built to practise <span className="accent-italic font-normal">real</span> request paths.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Three focused applications showing controllers, services, repositories, and REST routes—plus
          interactive browser simulations for the first two.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-7">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
