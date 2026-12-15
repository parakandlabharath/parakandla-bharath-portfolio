import React, { useEffect, useState } from 'react';
import { GlassScene3D } from './components/GlassScene3D';
import { CinematicNav } from './components/cinematic/CinematicNav';
import { CinematicHero } from './components/cinematic/CinematicHero';
import { CinematicAbout } from './components/cinematic/CinematicAbout';
import { CinematicSkills } from './components/cinematic/CinematicSkills';
import { CinematicProjects } from './components/cinematic/CinematicProjects';
import { CinematicTimeline } from './components/cinematic/CinematicTimeline';
import { CinematicContact } from './components/cinematic/CinematicContact';
import { NAV_CHAPTERS } from './data/cinematicData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');

  // Reactive Liquid Glass specular highlight following pointer (desktop) or scroll (touch).
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const root = document.documentElement;
    let rafId = 0;
    let nextX = 35;
    let nextY = 25;
    let nextAngle = 132;

    const commit = () => {
      rafId = 0;
      root.style.setProperty('--spec-x', `${nextX.toFixed(1)}%`);
      root.style.setProperty('--spec-y', `${nextY.toFixed(1)}%`);
      root.style.setProperty('--spec-angle', `${nextAngle.toFixed(1)}deg`);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(commit);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      nextX = (event.clientX / Math.max(1, window.innerWidth)) * 100;
      nextY = (event.clientY / Math.max(1, window.innerHeight)) * 100;
      nextAngle = 110 + (nextX - 50) * 0.65;
      schedule();
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = window.scrollY / maxScroll;
      nextY = 20 + ratio * 60;
      nextAngle = 118 + ratio * 56;
      schedule();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll-reveal elements once using IntersectionObserver.
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-cinematic-reveal]'));
    if (nodes.length === 0) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // Track which chapter is currently active for the sliding navbar glass indicator.
  useEffect(() => {
    const sectionIds = ['hero', ...NAV_CHAPTERS.map((c) => c.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId === 'hero') {
          setActiveSection('');
        } else if (topId) {
          setActiveSection(topId);
        }
      },
      { threshold: [0.18, 0.45, 0.7], rootMargin: '-18% 0px -32% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Static crimson blurred orbs fallback (always behind canvas, full fallback if WebGL disabled) */}
      <div className="ambient-red-fallback" aria-hidden="true">
        <div className="fallback-orb fallback-orb--one" />
        <div className="fallback-orb fallback-orb--two" />
      </div>

      {/* Real-glass Three.js 3D background choreography */}
      <GlassScene3D />

      <CinematicNav activeSection={activeSection} />

      <main id="main-content" className="relative z-10">
        <CinematicHero />
        {/* About placed immediately after Hero as requested */}
        <CinematicAbout />
        <CinematicSkills />
        <CinematicProjects />
        <CinematicTimeline />
        <CinematicContact />
      </main>
    </div>
  );
}
