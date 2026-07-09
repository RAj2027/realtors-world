'use client';

import * as React from 'react';
import { useScroll } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { HeroProps } from './Hero.types';
import { HERO_MOCK_DATA } from './Hero.mock';
import { HeroBackground } from './components/HeroBackground';
import { HeroImage } from './components/HeroImage';
import { CloudLayer } from './components/CloudLayer';
import { SmokeLayer } from './components/SmokeLayer';
import { HeroContent } from './components/HeroContent';

/**
 * Hero — Homepage static hero section with scroll-driven parallax architecture.
 *
 * Implements the corrected atmospheric depth architecture:
 * Background Sky (z-0) -> Left/Right Clouds (z-10) -> Building (z-20) -> Bottom Smoke (z-30) -> Hero Typography & CTA (z-40).
 *
 * Maps scroll progress independently across layers:
 * - Sky: ~0.05x
 * - Clouds: ~0.20x
 * - Building & Smoke: ~0.45x
 * - Typography & CTA: ~0.90x
 */
export function Hero({ data = HERO_MOCK_DATA }: HeroProps) {
  const containerRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  return (
    <section
      ref={containerRef}
      data-section="hero"
      aria-label="Welcome to Realtors World"
      className="relative w-full h-[100vh] min-h-[680px] max-h-[1100px] -mt-16 lg:-mt-20 overflow-hidden bg-background flex items-center justify-center"
    >
      {/* Background layer (z-0) — ~0.05x speed */}
      <HeroBackground progress={scrollYProgress} />

      {/* Floating left and right cloud overlays (z-10) — ~0.20x speed */}
      <CloudLayer progress={scrollYProgress} />

      {/* Main architectural building layer (z-20) — ~0.45x speed */}
      <HeroImage progress={scrollYProgress} />

      {/* Atmospheric bottom smoke transition layer (z-30) — locked to building (~0.45x) */}
      <SmokeLayer progress={scrollYProgress} />

      {/* Typography and CTA container (z-20) — ~0.90x speed, exits early */}
      <Container className="relative z-20 w-full h-full flex items-start justify-center pt-28 sm:pt-32 lg:pt-36 pointer-events-auto">
        <HeroContent data={data} progress={scrollYProgress} />
      </Container>
    </section>
  );
}
