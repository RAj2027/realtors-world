'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import Image from 'next/image';
import { CardItem } from './card-stack.types';
import { getActiveCardIndex } from './animations';
import { NumberTicker } from '@/components/magicui/number-ticker';

interface StickyCardProps extends CardItem {
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export function StickyCard({
  title,
  src,
  description,
  stat,
  statValue,
  statSuffix,
  statPrefix,
  statLabel,
  index,
  totalCards,
  progress,
  range,
  targetScale,
}: StickyCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useMotionValueEvent(progress, 'change', (latest) => {
    const activeIdx = getActiveCardIndex(latest, totalCards);
    if (!hasAnimated && activeIdx >= index && (index > 0 || latest > 0.001)) {
      setHasAnimated(true);
    }
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  // ── Depth effect: progressive blur & fade for stacked (non-active) cards ──
  // Each card's "active zone" ends when the next card starts dominating.
  // After that threshold the card smoothly fades and blurs.
  const isLastCard = index === totalCards - 1;
  const interval = 1 / totalCards;
  const fadeStart = (index + 1) * interval; // next card takes focus
  const fadeEnd = Math.min(fadeStart + interval, 1); // fully faded one step later

  const opacity = useTransform(
    progress,
    isLastCard ? [0, 1] : [fadeStart, fadeEnd],
    isLastCard ? [1, 1] : [1, 0.4]
  );

  const blurValue = useTransform(
    progress,
    isLastCard ? [0, 1] : [fadeStart, fadeEnd],
    isLastCard ? [0, 0] : [0, 6]
  );

  // Convert numeric blur to a CSS filter string
  const filter = useTransform(blurValue, (v) => `blur(${v}px)`);

  return (
    <div
      ref={containerRef}
      className="sticky top-0 flex h-screen w-full items-center justify-center"
      style={{
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale,
          opacity,
          filter,
          top: `calc(8vh + ${index * 28}px)`,
        }}
        className="relative aspect-[16/9] w-full max-w-[900px] origin-top overflow-hidden rounded-2xl shadow-2xl xl:max-w-[1000px]"
      >
        {/* Full-bleed background image */}
        <Image
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 95vw, (max-width: 1280px) 80vw, 1000px"
          className="object-cover"
          priority={index === 0}
        />

        {/* Bottom gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Bottom content bar */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8 md:p-10">
          {/* Left — Title & description */}
          <div className="max-w-[55%]">
            <h3 className="text-xl font-bold text-white sm:text-2xl md:text-3xl">
              {title}
            </h3>
            {description && (
              <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base md:mt-3">
                {description}
              </p>
            )}
          </div>

          {/* Right — Statistic block */}
          {(statValue !== undefined || stat) && (
            <div className="text-right">
              <span className="block text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {statPrefix && <span>{statPrefix}</span>}
                {statValue !== undefined ? (
                  <NumberTicker
                    value={statValue}
                    startAnimation={hasAnimated}
                    className="tracking-tight text-white dark:text-white"
                  />
                ) : (
                  stat
                )}
                {statSuffix && <span>{statSuffix}</span>}
              </span>
              {statLabel && (
                <span className="mt-1 block text-xs font-medium tracking-wide text-white/70 sm:text-sm">
                  {statLabel}
                </span>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
