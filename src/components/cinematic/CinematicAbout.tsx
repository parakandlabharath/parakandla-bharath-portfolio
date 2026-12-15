import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ABOUT_STATEMENT, PORTFOLIO_PROFILE } from '../../data/cinematicData';
import { calculateWordOpacity, clamp01, computeCardTilt } from '../../utils/cinematicLogic';

export function CinematicAbout() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, active: false });

  const words = useMemo(() => ABOUT_STATEMENT.split(' '), []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setReadProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Start brightening as top reaches 82% viewport height, complete near 18%.
      const total = Math.max(1, rect.height * 0.65 + vh * 0.45);
      const passed = vh * 0.85 - rect.top;
      setReadProgress(clamp01(passed / total));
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

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const { rotateX, rotateY } = computeCardTilt(event.clientX, event.clientY, rect, 8);
    setTilt({ rotateX, rotateY, active: true });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0, active: false });

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative z-10 py-18 sm:py-24 px-6 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl">
        <div data-cinematic-reveal className="mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
          <p
            id="about-heading"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60"
          >
            01 / About
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <h2 className="chapter-title text-white mb-6">
              Backend clarity, built one layer at a time.
            </h2>

            <p className="text-[1.28rem] sm:text-[1.6rem] lg:text-[1.82rem] font-medium leading-[1.36] tracking-[-0.02em] text-white">
              {words.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="inline-block mr-[0.28em] transition-opacity duration-200"
                  style={{ opacity: calculateWordOpacity(index, words.length, readProgress) }}
                >
                  {word}
                </span>
              ))}
            </p>

            <div
              data-cinematic-reveal
              className="mt-10 glass rounded-[24px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Education</p>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-white">
                  {PORTFOLIO_PROFILE.educationShort}
                </p>
              </div>
              <div className="glass-inner shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold text-white/90">
                CGPA 7.60
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end" data-cinematic-reveal>
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              style={{
                ['--rx' as string]: `${tilt.rotateX}deg`,
                ['--ry' as string]: `${tilt.rotateY}deg`,
              }}
              className={`tilt-3d glass rounded-[32px] p-5 w-full max-w-[340px] aspect-square flex flex-col items-center justify-center ${
                tilt.active ? 'is-tilting' : ''
              }`}
            >
              {!photoFailed ? (
                <div className="relative h-full w-full overflow-hidden rounded-[20px] border border-white/10">
                  <img
                    src={PORTFOLIO_PROFILE.profileImagePath}
                    alt="Portrait of Parakandla Bharath"
                    width={300}
                    height={300}
                    loading="eager"
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover object-[50%_14%] brightness-95 contrast-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#08080b]/85 via-[#08080b]/25 to-transparent"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-left">
                    <p className="text-sm font-semibold tracking-tight text-white">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                    <p className="text-[11px] text-white/70">Guntur, Andhra Pradesh · IST</p>
                  </div>
                </div>
              ) : (
                <div className="glass-inner relative h-full w-full rounded-[20px] flex flex-col items-center justify-center gap-4 text-center px-6">
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[var(--accent)]/60 bg-[radial-gradient(circle_at_30%_30%,rgba(255,45,70,0.4),rgba(12,12,16,0.92))] shadow-[0_0_48px_rgba(255,45,70,0.3)]">
                    <span className="text-4xl font-bold tracking-tight text-white">
                      {PORTFOLIO_PROFILE.monogram}
                    </span>
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">{PORTFOLIO_PROFILE.name}</p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      Guntur, Andhra Pradesh · IST
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
