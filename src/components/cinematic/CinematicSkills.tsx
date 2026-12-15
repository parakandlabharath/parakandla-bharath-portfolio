import React, { useState } from 'react';
import { BENTO_SKILLS } from '../../data/cinematicData';
import { computeCardTilt } from '../../utils/cinematicLogic';

export function CinematicSkills() {
  const [activeTilt, setActiveTilt] = useState<{ id: string | null; rx: number; ry: number }>({
    id: null,
    rx: 0,
    ry: 0,
  });

  const onMove = (id: string, event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { rotateX, rotateY } = computeCardTilt(
      event.clientX,
      event.clientY,
      event.currentTarget.getBoundingClientRect(),
      8
    );
    setActiveTilt({ id, rx: rotateX, ry: rotateY });
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 py-24 sm:py-32 px-6 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        <div data-cinematic-reveal className="mb-12 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              02 / Skills
            </p>
          </div>
          <h2 id="skills-heading" className="chapter-title text-white">
            Core stack, plainly listed.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)]">
            No inflated percentage bars—only the languages, frameworks, and tools I study and use in real repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {BENTO_SKILLS.map((group, index) => {
            const isTilting = activeTilt.id === group.id;
            return (
              <div
                key={group.id}
                data-cinematic-reveal
                onPointerMove={(e) => onMove(group.id, e)}
                onPointerLeave={() => setActiveTilt({ id: null, rx: 0, ry: 0 })}
                style={{
                  ['--reveal-delay' as string]: `${index * 70}ms`,
                  ['--rx' as string]: `${isTilting ? activeTilt.rx : 0}deg`,
                  ['--ry' as string]: `${isTilting ? activeTilt.ry : 0}deg`,
                }}
                className={`${group.span} tilt-3d glass rounded-[28px] p-7 sm:p-8 flex flex-col justify-between min-h-[210px] hover:border-white/25 ${
                  isTilting ? 'is-tilting' : ''
                }`}
              >
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{group.subtitle}</p>
                </div>

                <ul className="mt-7 flex flex-wrap gap-2.5" aria-label={`${group.title} technologies`}>
                  {group.chips.map((chip) => (
                    <li
                      key={chip}
                      className="glass-inner rounded-full px-4 py-1.5 text-sm font-medium text-white/90"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
