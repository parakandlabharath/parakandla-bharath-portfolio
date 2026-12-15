import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_CHAPTERS, PORTFOLIO_PROFILE } from '../../data/cinematicData';

interface CinematicNavProps {
  activeSection: string;
}

export function CinematicNav({ activeSection }: CinematicNavProps) {
  const [compact, setCompact] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const lastScrollY = useRef(0);
  const listRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      if (y < 120) {
        setCompact(false);
      } else if (delta > 8) {
        setCompact(true);
      } else if (delta < -8) {
        setCompact(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  // Measure active link inside the desktop pill to slide the subtle glass indicator.
  useLayoutEffect(() => {
    const updateIndicator = () => {
      const list = listRef.current;
      const activeEl = linkRefs.current[activeSection];
      if (!list || !activeEl || compact) {
        setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
        return;
      }
      const listRect = list.getBoundingClientRect();
      const linkRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        left: linkRect.left - listRect.left,
        width: linkRect.width,
        opacity: 1,
      });
    };
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection, compact]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setDrawerOpen(false);
    const target = document.getElementById(id);
    if (target) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className={`pill-nav glass pointer-events-auto flex items-center justify-between gap-2 rounded-full ${
            compact ? 'px-3 py-2 max-w-[168px]' : 'px-3 sm:px-4 py-2 max-w-[760px] w-full md:w-auto'
          }`}
        >
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            aria-label="Parakandla Bharath home"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-xs font-bold tracking-tight text-white transition-colors hover:border-[var(--accent)]"
          >
            {PORTFOLIO_PROFILE.monogram}
          </a>

          {!compact && (
            <ul
              ref={listRef}
              className="relative hidden md:flex items-center gap-1 mx-2"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 rounded-full bg-white/[0.11] border border-white/15 transition-all duration-300 ease-[var(--ease-apple)]"
                style={{
                  transform: `translateX(${indicatorStyle.left}px)`,
                  width: `${indicatorStyle.width}px`,
                  opacity: indicatorStyle.opacity,
                }}
              />
              {NAV_CHAPTERS.map((chapter) => {
                const isActive = activeSection === chapter.id;
                return (
                  <li key={chapter.id}>
                    <a
                      ref={(el) => {
                        linkRefs.current[chapter.id] = el;
                      }}
                      href={`#${chapter.id}`}
                      onClick={(e) => handleNavClick(e, chapter.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative z-10 block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {chapter.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="flex items-center gap-2">
            {!compact && (
              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn hidden md:inline-flex bg-[var(--accent)] px-4 py-1.5 text-[13px] text-white hover:bg-[#ff4259]"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                if (compact) {
                  setCompact(false);
                } else {
                  setDrawerOpen((open) => !open);
                }
              }}
              aria-label={compact ? 'Expand navigation bar' : drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={!compact && drawerOpen}
              className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-white/35 ${
                compact ? 'inline-flex' : 'inline-flex md:hidden'
              }`}
            >
              {!compact && drawerOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Accessible mobile glass drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 flex items-start justify-center bg-black/60 px-4 pt-20 md:hidden"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="glass w-full max-w-sm rounded-[28px] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="flex flex-col gap-1">
              {NAV_CHAPTERS.map((chapter) => {
                const isActive = activeSection === chapter.id;
                return (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      onClick={(e) => handleNavClick(e, chapter.id)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-white/10 text-white border border-white/15'
                          : 'text-white/75 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span>{chapter.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn w-full bg-[var(--accent)] py-3 text-sm text-white hover:bg-[#ff4259]"
              >
                Download Resume
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
