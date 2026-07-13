'use client';

import React, { useState } from 'react';
import { MotionValue, useMotionValueEvent } from 'framer-motion';
import { getActiveCardIndex } from './animations';

interface ProgressIndicatorProps {
  /** Total number of cards / steps */
  total: number;
  /** Scroll progress MotionValue (0–1) driving the active state */
  progress: MotionValue<number>;
  /** Optional class for positioning overrides */
  className?: string;
}

/**
 * Vertical progress indicator showing step numbers (01, 02, 03…)
 * aligned to the left of the card stack. The active number is
 * derived from the shared scrollYProgress MotionValue, keeping it
 * perfectly synchronized with the card stack animation.
 */
export function ProgressIndicator({
  total,
  progress,
  className,
}: ProgressIndicatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(progress, 'change', (latest) => {
    const next = getActiveCardIndex(latest, total);
    setActiveIndex(next);
  });

  return (
    <div className={className} aria-hidden="true">
      <nav className="flex flex-col gap-12">
        {Array.from({ length: total }, (_, i) => {
          const isActive = i === activeIndex;

          return (
            <span
              key={i}
              className="tabular-nums transition-all duration-500 ease-out"
              style={{
                opacity: isActive ? 1 : 0.25,
                fontWeight: isActive ? 600 : 400,
                fontSize: isActive ? '1rem' : '0.875rem',
                transform: isActive
                  ? 'translateX(6px) scale(1.1)'
                  : 'translateX(0px) scale(1)',
                color: 'var(--color-foreground)',
              }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
          );
        })}
      </nav>
    </div>
  );
}
