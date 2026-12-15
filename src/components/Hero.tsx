import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, FileDown } from 'lucide-react';
import { HERO_SPECS, PROFILE } from '../data/portfolioData';
import { GlassCard } from './GlassCard';

// Subtle desktop-only node-and-line canvas behind the hero (max 32 nodes).
// Disabled automatically on mobile widths and prefers-reduced-motion.
function HeroNodeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 197) % 100) * 0.01 * canvas.width,
      y: ((i * 73) % 100) * 0.01 * canvas.height,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.12 + (i % 4) * 0.05)),
      vy: ((i % 3 === 0 ? 1 : -1) * (0.08 + (i % 3) * 0.05)),
    }));

    const draw = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            const alpha = (1 - dist / 155) * (isDark ? 0.14 : 0.09);
            ctx.strokeStyle = `rgba(255, 106, 43, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = isDark ? 'rgba(245, 243, 239, 0.22)' : 'rgba(20, 20, 25, 0.16)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    });
    observer.observe(canvas);

    rafId = window.requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block opacity-75"
    />
  );
}

const FLOW_NODES = [
  { id: 'client', label: 'Client', sub: 'Browser / HTTP', y: 40 },
  { id: 'api', label: 'REST API', sub: 'Controller routes', y: 122 },
  { id: 'service', label: 'Service', sub: 'Rules & checks', y: 204 },
  { id: 'jpa', label: 'JPA', sub: 'Entities & repos', y: 286 },
  { id: 'db', label: 'Database', sub: 'Stored records', y: 368 },
];

// SVG request-flow panel with animated line draw on reveal and travelling dots.
function RequestFlowDiagram() {
  return (
    <div className="float-gentle h-full">
      <GlassCard
        strong
        hoverable={false}
        reveal="none"
        className="diagram-panel is-visible h-full p-6 sm:p-7"
      >
        <span aria-hidden="true" className="glass-ambient-sheen" />
        <div className="relative z-[1]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Request Flow
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
            How my backend projects handle a request
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)] whitespace-nowrap">
          5 layers
        </span>
      </div>

      <div className="mt-5 flex justify-center">
        <svg
          viewBox="0 0 360 422"
          className="h-auto w-full max-w-[360px]"
          role="img"
          aria-label="Request flow diagram from Client to REST API, Service, JPA, and Database"
        >
          {/* Connector lines with stroke-dashoffset draw */}
          {[0, 1, 2, 3].map((idx) => {
            const y1 = FLOW_NODES[idx].y + 42;
            const y2 = FLOW_NODES[idx + 1].y;
            return (
              <g key={`link-${idx}`}>
                <line
                  x1="180"
                  y1={y1}
                  x2="180"
                  y2={y2}
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                  className="diagram-line"
                />
                <circle
                  r="3.5"
                  fill="var(--accent)"
                  className="diagram-dot"
                  cx="180"
                  cy={y1}
                >
                  <animate
                    attributeName="cy"
                    values={`${y1};${y2}`}
                    dur="2.4s"
                    begin={`${idx * 0.55}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    dur="2.4s"
                    begin={`${idx * 0.55}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })}

          {/* Layer nodes */}
          {FLOW_NODES.map((node, idx) => (
            <g
              key={node.id}
              className="diagram-node"
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <rect
                x="28"
                y={node.y}
                width="304"
                height="42"
                rx="12"
                fill="var(--bg-subtle)"
                stroke="var(--border-hairline)"
                strokeWidth="1"
              />
              <text
                x="48"
                y={node.y + 25}
                fill="var(--accent)"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {String(idx + 1).padStart(2, '0')}
              </text>
              <text
                x="76"
                y={node.y + 25}
                fill="var(--text-primary)"
                fontSize="13"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {node.label}
              </text>
              <text
                x="312"
                y={node.y + 25}
                textAnchor="end"
                fill="var(--text-muted)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
        </div>
      </GlassCard>
    </div>
  );
}

export function Hero() {
  const primaryBtnRef = useRef<HTMLAnchorElement | null>(null);

  // Subtle magnetic pull (max 8px) on desktop mouse hover for the primary button.
  const handleMagnetMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse' || !primaryBtnRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = primaryBtnRef.current.getBoundingClientRect();
    const dx = ((event.clientX - (rect.left + rect.width / 2)) / rect.width) * 14;
    const dy = ((event.clientY - (rect.top + rect.height / 2)) / rect.height) * 14;
    const clampedX = Math.max(-8, Math.min(8, dx));
    const clampedY = Math.max(-8, Math.min(8, dy));
    primaryBtnRef.current.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  };

  const handleMagnetLeave = () => {
    if (primaryBtnRef.current) {
      primaryBtnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1220px] px-4 pt-28 pb-16 sm:px-6 lg:px-8 lg:pt-32 lg:pb-24"
    >
      <HeroNodeCanvas />

      <div className="relative z-[1] grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Typographic anchor */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              {PROFILE.kicker}
            </p>

            <h1 className="mt-5 text-[clamp(2.5rem,5.2vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] [text-wrap:balance]">
              <span className="block">
                <span className="word-mask">
                  <span className="word-inner" style={{ transitionDelay: '40ms' }}>
                    Building
                  </span>
                </span>
                <span className="word-mask">
                  <span className="word-inner" style={{ transitionDelay: '100ms' }}>
                    clean
                  </span>
                </span>
              </span>
              <span className="block">
                <span className="word-mask">
                  <span className="word-inner" style={{ transitionDelay: '160ms' }}>
                    backend
                  </span>
                </span>
                <span className="word-mask">
                  <span className="word-inner" style={{ transitionDelay: '220ms' }}>
                    APIs
                  </span>
                </span>
                <span className="word-mask">
                  <span className="word-inner" style={{ transitionDelay: '280ms' }}>
                    with
                  </span>
                </span>
              </span>
              <span className="block">
                <span className="word-mask">
                  <span className="word-inner accent-italic font-normal" style={{ transitionDelay: '340ms' }}>
                    steady
                  </span>
                </span>
                <span className="word-mask">
                  <span className="word-inner" style={{ transitionDelay: '400ms' }}>
                    structure.
                  </span>
                </span>
              </span>
            </h1>

            <p
              data-reveal="text"
              className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
              style={{ '--reveal-delay': '260ms' } as React.CSSProperties}
            >
              I am Parakandla Bharath, a fresher Java Full-Stack and Backend Developer from Guntur,
              India. I write readable controllers, services, and JPA repositories for practical web apps.
            </p>

            <div
              data-reveal="text"
              className="mt-8 flex flex-wrap items-center gap-3.5"
              style={{ '--reveal-delay': '340ms' } as React.CSSProperties}
            >
              <a
                ref={primaryBtnRef}
                href="#projects"
                onPointerMove={handleMagnetMove}
                onPointerLeave={handleMagnetLeave}
                className="btn-primary-motion inline-flex h-12 items-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] whitespace-nowrap"
              >
                <span>View projects</span>
                <ArrowDownRight className="btn-arrow h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Parakandla-Bharath-Resume.pdf"
                className="glass-surface inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] whitespace-nowrap"
              >
                <FileDown className="h-4 w-4 text-[var(--accent)]" />
                <span>Download résumé</span>
              </a>
            </div>
          </div>

          <p className="mt-8 font-mono text-xs text-[var(--text-muted)]">
            {PROFILE.availability} · Startups &amp; MNCs · {PROFILE.timezone}
          </p>
        </div>

        {/* Right: SVG Request-Flow Panel */}
        <div className="lg:col-span-5">
          <RequestFlowDiagram />
        </div>
      </div>

      {/* Four spec cards in a full-width row beneath the hero split */}
      <div className="relative z-[1] mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HERO_SPECS.map((spec, idx) => (
          <GlassCard key={spec.label} reveal="card" revealDelayMs={idx * 70} className="p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {spec.label}
            </p>
            <p className="mt-2 text-base font-semibold tracking-tight text-[var(--text-primary)]">
              {spec.value}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {spec.detail}
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
