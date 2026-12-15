import React, { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X, FileDown } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
  scrollProgress: number;
  isScrolled: boolean;
  isHidden: boolean;
}

export function Header({
  theme,
  onToggleTheme,
  activeSection,
  scrollProgress,
  isScrolled,
  isHidden,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ x: number; w: number; visible: boolean }>({
    x: 0,
    w: 0,
    visible: false,
  });

  // Slide the active-section underline smoothly to match the current nav link.
  useEffect(() => {
    const updateIndicator = () => {
      if (!navRef.current) return;
      const activeLink = navRef.current.querySelector<HTMLAnchorElement>(
        `a[data-nav-id="${activeSection}"]`
      );
      if (!activeLink) {
        setIndicatorStyle((prev) => ({ ...prev, visible: false }));
        return;
      }
      const navRect = navRef.current.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      setIndicatorStyle({
        x: linkRect.left - navRect.left,
        w: linkRect.width,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  // Close mobile menu with Escape and prevent body scroll while open.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`nav-shell fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'is-scrolled' : ''} ${
          isHidden && !mobileMenuOpen ? 'is-hidden' : ''
        }`}
      >
        <div className="nav-glass-bg" aria-hidden="true" />
        <div className="mx-auto flex h-[68px] max-w-[1220px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Monogram + Name + mono role line + availability pill */}
          <div className="flex min-w-0 items-center gap-3">
            <a
              href="#top"
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-offset-4"
              aria-label="Parakandla Bharath — back to top"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--accent-soft)] font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
                {PROFILE.monogram}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
                  {PROFILE.name}
                </span>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] sm:block whitespace-nowrap">
                  Java · Spring Boot
                </span>
              </span>
            </a>

            <span className="hidden xl:inline-flex shrink-0 items-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-secondary)] whitespace-nowrap">
              {PROFILE.availability}
            </span>
          </div>

          {/* Center: Numbered navigation with sliding active underline */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="relative hidden lg:flex items-center gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  data-nav-id={item.id}
                  href={`#${item.id}`}
                  className={`whitespace-nowrap shrink-0 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="mr-1 font-mono text-[10px] tabular-nums text-[var(--accent)]">
                    {item.number}
                  </span>{' '}
                  {item.label}
                </a>
              );
            })}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[var(--accent)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                opacity: indicatorStyle.visible ? 1 : 0,
                transform: `translate3d(${indicatorStyle.x}px, 0, 0) scaleX(${
                  indicatorStyle.w / (navRef.current?.offsetWidth || 1)
                })`,
              }}
            />
          </nav>

          {/* Right: Theme toggle + Résumé button + mobile menu button */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="glass-surface inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              <span className={`theme-icon-wrap ${theme === 'light' ? 'is-light' : ''}`}>
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Parakandla-Bharath-Resume.pdf"
              className="hidden sm:inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] whitespace-nowrap btn-primary-motion"
            >
              <FileDown className="h-3.5 w-3.5 shrink-0" />
              <span>Résumé</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-overlay"
              className="glass-surface inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--text-primary)] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <div className="scroll-progress-track" aria-hidden="true">
          <div
            className="scroll-progress-bar"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Mobile full-screen glass navigation overlay */}
      <div
        id="mobile-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`mobile-menu-overlay fixed inset-0 z-40 flex flex-col justify-center px-6 pt-20 pb-10 lg:hidden ${
          mobileMenuOpen ? 'is-open' : ''
        }`}
      >
        <nav className="mx-auto flex w-full max-w-sm flex-col gap-3">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {PROFILE.availability}
          </p>
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileMenuOpen(false)}
              style={{ transitionDelay: mobileMenuOpen ? `${idx * 60}ms` : '0ms' }}
              className="mobile-menu-link flex items-center justify-between border-b border-[var(--border-hairline)] py-3.5 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              <span>{item.label}</span>
              <span className="font-mono text-sm tabular-nums text-[var(--accent)]">
                {item.number}
              </span>
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            download="Parakandla-Bharath-Resume.pdf"
            onClick={() => setMobileMenuOpen(false)}
            style={{ transitionDelay: mobileMenuOpen ? `${NAV_ITEMS.length * 60}ms` : '0ms' }}
            className="mobile-menu-link mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white"
          >
            <FileDown className="h-4 w-4" />
            <span>Download résumé</span>
          </a>
        </nav>
      </div>
    </>
  );
}
