import React, { useEffect, useState } from 'react';
import { Bell, Pause, Play, RotateCcw, StepForward } from 'lucide-react';
import {
  evaluatePriceAlert,
  PRICE_MAX,
  PRICE_MIN,
  PRICE_START,
  stepSimulatedPrice,
} from '../utils/portfolioLogic';

export function PriceTrackingDemo() {
  const [targetPrice, setTargetPrice] = useState(1600);
  const [currentPrice, setCurrentPrice] = useState(PRICE_START);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isRunning, setIsRunning] = useState(true);

  // Respect prefers-reduced-motion: stop automatic ticks and rely on the Step button.
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReducedMotion(media.matches);
      if (media.matches) setIsRunning(false);
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (!isRunning || reducedMotion) return;
    const timer = window.setInterval(() => {
      setCurrentPrice((prev) => stepSimulatedPrice(prev));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, reducedMotion]);

  const alertState = evaluatePriceAlert(currentPrice, targetPrice);

  const handleStep = () => {
    setCurrentPrice((prev) => stepSimulatedPrice(prev));
  };

  const handleReset = () => {
    setCurrentPrice(PRICE_START);
    setTargetPrice(1600);
  };

  return (
    <div className="inner-panel rounded-xl p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Interactive Demo · Price Tracking
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Example simulation, runs in your browser. Not the live app.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer whitespace-nowrap"
            >
              {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isRunning ? 'Pause' : 'Resume'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleStep}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer whitespace-nowrap"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset price tracking simulation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Controls */}
        <div className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-base)] p-4">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Current simulated price
              </p>
              <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-[var(--text-primary)]">
                INR {currentPrice.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Target price
              </p>
              <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[var(--accent)]">
                INR {targetPrice.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="target-price-slider"
              className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]"
            >
              <span>Adjust alert threshold</span>
              <span className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                {PRICE_MIN} – {PRICE_MAX}
              </span>
            </label>
            <input
              id="target-price-slider"
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={50}
              value={targetPrice}
              onChange={(e) => setTargetPrice(Number(e.target.value))}
              className="mt-2.5 h-2 w-full cursor-pointer accent-[var(--accent)]"
            />
          </div>
        </div>

        {/* Alert output panel */}
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col justify-between rounded-xl border p-4 font-mono text-[11px] leading-relaxed"
          style={{
            backgroundColor: 'var(--terminal-bg)',
            color: 'var(--terminal-text)',
            borderColor: alertState.triggered ? 'var(--accent)' : 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Bell
                className={`h-3.5 w-3.5 ${alertState.triggered ? 'text-[var(--accent)]' : 'text-zinc-400'}`}
              />
              <span>{alertState.triggered ? 'Alert triggered' : 'Waiting for drop'}</span>
            </span>
            <span style={{ color: 'var(--terminal-muted)' }}>GET /api/price-check</span>
          </div>

          <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--terminal-text)' }}>
            {alertState.message}
          </p>

          <pre
            className="mt-3 overflow-x-auto rounded-lg bg-white/5 p-2.5 text-[11px]"
            style={{ color: 'var(--terminal-muted)' }}
          >
            {JSON.stringify(
              {
                currentPrice,
                targetPrice,
                shouldNotify: alertState.triggered,
              },
              null,
              2
            )}
          </pre>
        </div>
      </div>
    </div>
  );
}
