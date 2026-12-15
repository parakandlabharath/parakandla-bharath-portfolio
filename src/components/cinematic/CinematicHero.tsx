import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/cinematicData';
import { buildContactMailto, clamp01 } from '../../utils/cinematicLogic';

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [heroProgress, setHeroProgress] = useState(0);
  const mailtoHref = useMemo(() => buildContactMailto(), []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      setHeroProgress(clamp01(-rect.top / scrollable));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const titleScale = 1 + heroProgress * 0.08;
  const titleOpacity = Math.max(0, 1 - heroProgress * 1.25);
  const contentShift = heroProgress * -28;

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative z-10 h-[155vh] sm:h-[168vh]"
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6 pt-20 pb-10 text-center">
        <div
          className="mx-auto max-w-5xl will-change-transform"
          style={{
            transform: `translate3d(0, ${contentShift}px, 0) scale(${titleScale})`,
            opacity: titleOpacity,
          }}
        >
          <p className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/18 bg-[#08080b]/55 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-[13px] font-medium tracking-wide text-white/88">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>{PORTFOLIO_PROFILE.availability}</span>
          </p>

          <h1 className="hero-title text-white tracking-tight">
            {PORTFOLIO_PROFILE.headline}
          </h1>

          <p className="mt-5 text-lg sm:text-2xl font-medium tracking-tight text-white/88">
            {PORTFOLIO_PROFILE.subline}
          </p>

          <p className="mt-2 text-sm sm:text-base text-white/65">
            {PORTFOLIO_PROFILE.location}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('projects');
              }}
              className="pill-btn bg-[var(--accent)] px-7 py-3.5 text-sm sm:text-[15px] text-white hover:bg-[#ff4259]"
            >
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn glass px-7 py-3.5 text-sm sm:text-[15px] text-white hover:border-white/35"
            >
              Download Resume
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-white/35 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-white/35 hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={mailtoHref}
              aria-label="Send email"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-[var(--accent)] hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('about')}
          aria-label="Scroll to About section"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
          style={{ opacity: Math.max(0, 1 - heroProgress * 3) }}
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
