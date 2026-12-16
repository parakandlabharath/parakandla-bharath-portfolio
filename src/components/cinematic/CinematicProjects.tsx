import React, { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from 'lucide-react';
import { CAROUSEL_PROJECTS, LEARNING_REPOS } from '../../data/cinematicData';

function ProjectVisual({
  src,
  alt,
  index,
  title,
  accentLabel,
  parallaxX,
}: {
  src: string;
  alt: string;
  index: string;
  title: string;
  accentLabel: string;
  parallaxX: number;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="glass-inner relative aspect-[16/10] w-full overflow-hidden rounded-[20px]">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          width={640}
          height={400}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-apple)]"
          style={{ transform: `scale(1.04) translate3d(${parallaxX}px, 0, 0)` }}
        />
      ) : (
        <div
          className="relative flex h-full w-full flex-col justify-between p-5 sm:p-6 transition-transform duration-500 overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 82% 18%, rgba(255,45,70,0.22) 0%, rgba(16,12,16,0.95) 50%, rgba(8,8,11,0.99) 100%)',
            transform: `translate3d(${parallaxX * 0.35}px, 0, 0)`,
          }}
        >
          {/* Lightweight project-specific previews; these are illustrative UI mockups, not screenshots. */}
          {index === '01' && (
            <div aria-hidden="true" className="my-auto rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-white/55">
                <span>SMS safety check</span><span className="text-[var(--accent)]">DEMO</span>
              </div>
              <div className="mt-3 rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-xs leading-6 text-white/70">
                <span className="text-white/40">Message</span><br />
                Your bank account is blocked. Verify now...<br />
                <span className="text-[var(--accent)]">Review suspicious signals →</span>
              </div>
              <div className="mt-3 flex gap-2 text-[9px] uppercase tracking-wider text-white/55">
                <span className="rounded-full border border-white/10 px-2 py-1">URL check</span>
                <span className="rounded-full border border-white/10 px-2 py-1">SMS scan</span>
                <span className="rounded-full border border-white/10 px-2 py-1">Report</span>
              </div>
            </div>
          )}
          {index === '02' && (
            <div aria-hidden="true" className="my-auto grid grid-cols-3 gap-2.5 opacity-80">
              {['TO DO', 'ACTIVE', 'DONE'].map((col, colIdx) => (
                <div key={col} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 space-y-2">
                  <div className="flex items-center justify-between text-[9px] font-semibold tracking-widest text-white/45">
                    <span>{col}</span>
                    {colIdx === 1 && <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />}
                  </div>
                  <div className="h-6 rounded-md bg-white/[0.06] border border-white/[0.06]" />
                  <div className={`h-6 rounded-md ${colIdx === 1 ? 'bg-[var(--accent)]/20 border border-[var(--accent)]/35' : 'bg-white/[0.04]'}`} />
                </div>
              ))}
            </div>
          )}
          {index === '03' && (
            <div aria-hidden="true" className="my-auto rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-white/50">
                <span>Price watchlist</span><span className="text-[var(--accent)]">Target price</span>
              </div>
              <svg viewBox="0 0 280 72" className="w-full h-16 overflow-visible">
                <line x1="0" y1="48" x2="280" y2="48" stroke="#ff2d46" strokeDasharray="4 4" strokeOpacity="0.6" />
                <polyline fill="none" stroke="#ffffff" strokeOpacity="0.82" strokeWidth="2" points="8,18 60,26 112,20 164,38 216,32 268,52" />
                <circle cx="268" cy="52" r="4" fill="#ff2d46" />
              </svg>
              <div className="flex justify-between text-[10px] text-white/45"><span>Product history</span><span>Watchlist</span></div>
            </div>
          )}
          {index === '04' && (
            <div aria-hidden="true" className="my-auto rounded-2xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs leading-6">
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/45"><span>Challenge 01</span><span className="text-[var(--accent)]">JavaScript</span></div>
              <p className="mt-3 text-white/80">function reverseText(value) {'{'}</p>
              <p className="pl-4 text-white/55">return value.split('').reverse().join('');</p>
              <p className="text-white/80">{'}'}</p>
              <div className="mt-3 rounded-lg bg-black/30 px-3 py-2 text-[10px] text-white/50">Run challenge · View lesson</div>
            </div>
          )}
          {index === '05' && (
            <div aria-hidden="true" className="my-auto rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/45"><span>Vocabulary notebook</span><span className="text-[var(--accent)]">Saved</span></div>
              {['Abstraction', 'Inheritance', 'Polymorphism'].map((word, i) => (
                <div key={word} className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-xs">
                  <span className="text-white/80">{word}</span><span className={i === 0 ? 'text-[var(--accent)]' : 'text-white/40'}>{i === 0 ? 'LEARNED' : 'NEW'}</span>
                </div>
              ))}
            </div>
          )}
          {index === '06' && (
            <div aria-hidden="true" className="my-auto mx-auto w-full max-w-[230px] rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2.5">
              <div className="rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-right font-mono text-sm text-white/80">128 + 256</div>
              <div className="grid grid-cols-4 gap-1.5">
                {['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '='].map((k) => (
                  <div key={k} className={`rounded-md py-1.5 text-center text-[11px] font-medium ${k === '=' ? 'bg-[var(--accent)] text-white' : 'bg-white/[0.06] text-white/60'}`}>{k}</div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 text-[11px] font-medium text-white/55">
            <span className="truncate">{title}</span>
            <span className="shrink-0 text-[var(--accent)]">{accentLabel}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function CinematicProjects() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);

  const handleCarouselScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / max;
    setScrollRatio(ratio);
    const idx = Math.round(ratio * (CAROUSEL_PROJECTS.length - 1));
    setActiveIndex(Math.max(0, Math.min(CAROUSEL_PROJECTS.length - 1, idx)));
  };

  const scrollToSlide = (targetIndex: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(CAROUSEL_PROJECTS.length - 1, targetIndex));
    const slide = el.children[clamped] as HTMLElement | undefined;
    if (slide) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      slide.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
    }
    setActiveIndex(clamped);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 py-24 sm:py-32 px-6 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        <div
          data-cinematic-reveal
          className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
                03 / Projects
              </p>
            </div>
            <h2 id="projects-heading" className="chapter-title text-white">
              Proof of work.
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-white/35 disabled:opacity-35 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === CAROUSEL_PROJECTS.length - 1}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-white/35 disabled:opacity-35 disabled:pointer-events-none"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleCarouselScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects carousel"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') scrollToSlide(activeIndex + 1);
            if (e.key === 'ArrowLeft') scrollToSlide(activeIndex - 1);
          }}
          className="projects-carousel focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-4 rounded-[32px]"
        >
          {CAROUSEL_PROJECTS.map((project, idx) => {
            const slideOffset = idx / Math.max(1, CAROUSEL_PROJECTS.length - 1) - scrollRatio;
            const parallaxX = Math.max(-18, Math.min(18, slideOffset * 22));
            return (
              <article
                key={project.id}
                className="carousel-slide glass rounded-[32px] p-5 sm:p-7 flex flex-col justify-between gap-6"
              >
                <ProjectVisual
                  src={project.imagePath}
                  alt={project.imageAlt}
                  index={project.index}
                  title={project.title}
                  accentLabel={project.accentLabel}
                  parallaxX={parallaxX}
                />

                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                      {project.index}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm sm:text-[15px] leading-relaxed">
                    <p className="text-[var(--text-secondary)]">
                      <span className="font-semibold text-white/90">Problem: </span>
                      {project.problem}
                    </p>
                    <p className="text-[var(--text-secondary)]">
                      <span className="font-semibold text-white/90">Built: </span>
                      {project.built}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2 pt-1">
                    {project.tech.map((item) => (
                      <li
                        key={item}
                        className="glass-inner rounded-full px-3 py-1 text-xs font-medium text-white/85"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill-btn bg-white text-[#08080b] px-5 py-2.5 text-sm hover:bg-white/90"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        View Source
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/60">
                        Listed in résumé
                      </span>
                    )}

                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Slide indicator dots */}
        <div className="mt-5 flex items-center justify-center gap-2" aria-label="Carousel slide indicators">
          {CAROUSEL_PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Show project ${project.title}`}
              aria-current={activeIndex === idx ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx ? 'w-7 bg-[var(--accent)]' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Learning in public strip */}
        <div
          data-cinematic-reveal
          className="mt-12 glass rounded-[28px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Learning in public
            </p>
            <p className="mt-1.5 text-base sm:text-lg font-medium text-white">
              Ongoing practice repositories on GitHub.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {LEARNING_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn glass-inner px-5 py-2.5 text-sm text-white hover:border-[var(--accent)]/60"
              >
                <Github className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {repo.name}
                <ArrowUpRight className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
