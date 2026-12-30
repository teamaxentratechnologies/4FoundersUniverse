import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useMotionProfile } from '../../context/MotionProfileContext';

interface AnimatedStatProps {
  value: number;
  suffix?: string;
  className?: string;
  durationMs?: number;
  immediate?: boolean;
}

/**
 * Smooth ease-out counter for verified metrics only (#18).
 * Screen readers and reduced-motion users immediately receive the final value.
 */
export default function AnimatedStat({
  value,
  suffix = '',
  className = '',
  durationMs = 900,
  immediate = false,
}: AnimatedStatProps) {
  const { tokens } = useMotionProfile();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldRun = immediate || isInView;
  const [displayValue, setDisplayValue] = useState<number>(
    tokens.enableCounters ? 0 : value
  );

  useEffect(() => {
    if (!tokens.enableCounters) {
      setDisplayValue(value);
      return;
    }
    if (!shouldRun) return;

    let rafId = 0;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const t = Math.min(1, elapsed / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(eased * value));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, durationMs, shouldRun, tokens.enableCounters]);

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      <span aria-hidden="true">
        {tokens.enableCounters ? displayValue : value}
        {suffix}
      </span>
    </span>
  );
}
