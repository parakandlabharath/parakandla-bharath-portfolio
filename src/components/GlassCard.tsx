import React, { useRef } from 'react';
import { calculateTiltAngles } from '../utils/portfolioLogic';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  mobileSolid?: boolean;
  hoverable?: boolean;
  tiltMaxDeg?: number;
  reveal?: 'card' | 'text' | 'none';
  revealDelayMs?: number;
  as?: 'div' | 'article' | 'section';
}

// Reusable frosted-glass container.
// Uses transform-only spotlight glow, light sheen, and subtle 3D tilt on desktop pointer hover.
export function GlassCard({
  children,
  className = '',
  strong = false,
  mobileSolid = false,
  hoverable = true,
  tiltMaxDeg = 2.6,
  reveal = 'card',
  revealDelayMs = 0,
  as = 'div',
}: GlassCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const canTilt = () =>
    hoverable &&
    tiltMaxDeg > 0 &&
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Move the soft radial spotlight and subtle 3D tilt angles with the cursor.
  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!hoverable || event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);

    if (canTilt()) {
      const { rotateX, rotateY } = calculateTiltAngles(event.clientX, event.clientY, rect, tiltMaxDeg);
      cardRef.current.classList.add('is-tilting');
      cardRef.current.style.setProperty('--tilt-x', `${rotateX}deg`);
      cardRef.current.style.setProperty('--tilt-y', `${rotateY}deg`);
    }
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.classList.remove('is-tilting');
    cardRef.current.style.setProperty('--tilt-x', '0deg');
    cardRef.current.style.setProperty('--tilt-y', '0deg');
  };

  const Tag = as;
  const surfaceClass = strong ? 'glass-surface-strong' : 'glass-surface';
  const mobileClass = mobileSolid ? 'glass-mobile-solid' : '';
  const hoverClass = hoverable ? 'hover-card' : '';
  const revealProps =
    reveal === 'none'
      ? {}
      : {
          'data-reveal': reveal,
          style: revealDelayMs ? ({ '--reveal-delay': `${revealDelayMs}ms` } as React.CSSProperties) : undefined,
        };

  return (
    <Tag
      ref={cardRef as React.RefObject<never>}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`rounded-2xl ${surfaceClass} ${mobileClass} ${hoverClass} ${className}`}
      {...revealProps}
    >
      {hoverable && (
        <>
          <span aria-hidden="true" className="card-spotlight" />
          <span aria-hidden="true" className="card-sheen" />
        </>
      )}
      <div className="relative z-[1] h-full">{children}</div>
    </Tag>
  );
}
