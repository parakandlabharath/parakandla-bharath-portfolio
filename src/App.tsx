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

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-cinematic-reveal]'));
    if (!nodes.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ids = ['hero', ...NAV_CHAPTERS.map((chapter) => chapter.id)];
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const id = visible[0]?.target.id;
      setActiveSection(id === 'hero' ? '' : id || '');
    }, { threshold: [0.2, 0.45, 0.7], rootMargin: '-18% 0px -32% 0px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] overflow-x-clip">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="ambient-red-fallback" aria-hidden="true">
        <div className="fallback-orb fallback-orb--one" />
        <div className="fallback-orb fallback-orb--two" />
      </div>
      {/* Original Three.js Liquid Glass animation */}
      <GlassScene3D />
      <CinematicNav activeSection={activeSection} />
      <main id="main-content" className="relative z-10">
        <CinematicHero />
        <CinematicAbout />
        <CinematicSkills />
        <CinematicProjects />
        <CinematicTimeline />
        <CinematicContact />
      </main>
    </div>
  );
}
