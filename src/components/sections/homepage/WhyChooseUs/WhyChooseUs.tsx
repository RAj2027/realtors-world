'use client';

import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { StickyCard } from './StickyCard';
import { SectionHeader } from './SectionHeader';
import { ProgressIndicator } from './ProgressIndicator';
import { placeholderCards } from './card-stack.data';
import { getTargetScale, getScrollRange } from './animations';

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <Section
      ref={sectionRef}
      spacing="none"
      className="relative mt-24 md:mt-36"
      data-section="why-choose-us"
    >
      {/* ── Section header ── */}
      <div className="absolute inset-x-0 top-0 pt-8 md:pt-12 z-10 pointer-events-none">
        <SectionHeader heading="What Makes Us Different" />
      </div>

      {/* ── Card stack area with progress indicator ── */}
      <div className="relative mx-auto flex w-full max-w-screen-xl items-start justify-center px-4 pb-[50vh] sm:px-6 lg:px-8">
        {/* Left progress indicator — hidden on mobile */}
        <div className="sticky top-0 hidden h-screen items-center lg:flex">
          <ProgressIndicator
            total={placeholderCards.length}
            progress={scrollYProgress}
            className="mr-8 xl:mr-12"
          />
        </div>

        {/* Card stack column */}
        <div className="relative flex w-full flex-col items-center">
          {placeholderCards.map((card, idx) => {
            const targetScale = getTargetScale(idx, placeholderCards.length);
            const range = getScrollRange(idx, placeholderCards.length);

            return (
              <StickyCard
                key={card.id}
                index={idx}
                totalCards={placeholderCards.length}
                progress={scrollYProgress}
                range={range}
                targetScale={targetScale}
                {...card}
              />
            );
          })}
        </div>
      </div>
    </Section>
  );
}
