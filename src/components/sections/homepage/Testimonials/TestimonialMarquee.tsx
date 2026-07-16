'use client';

import React, { useMemo } from 'react';
import { Marquee } from '@/components/ui/marquee-01-utils/marquee';
import { ReviewCard } from './ReviewCard';
import { TESTIMONIALS_MOCK } from './testimonial-data';
import { TestimonialItem } from './Testimonials.types';

export interface TestimonialMarqueeProps {
  testimonials?: TestimonialItem[];
}

export function TestimonialMarquee({
  testimonials = TESTIMONIALS_MOCK,
}: TestimonialMarqueeProps) {
  const { firstRow, secondRow } = useMemo(() => {
    const mid = Math.ceil(testimonials.length / 2);
    return {
      firstRow: testimonials.slice(0, mid),
      secondRow: testimonials.slice(mid),
    };
  }, [testimonials]);

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden gap-5 sm:gap-6 md:gap-8 py-2">
      {/* ── Mobile Layout (Single Marquee Row) ── */}
      <div className="flex md:hidden w-full overflow-hidden">
        <Marquee pauseOnHover className="[--duration:36s] [--gap:1.25rem]">
          {testimonials.map((item) => (
            <ReviewCard key={item.id} {...item} />
          ))}
        </Marquee>
      </div>

      {/* ── Tablet Layout (Two Marquee Rows, Adjusted Spacing) ── */}
      <div className="hidden md:flex lg:hidden w-full flex-col gap-6 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:42s] [--gap:1.5rem]">
          {firstRow.map((item) => (
            <ReviewCard key={item.id} {...item} />
          ))}
        </Marquee>
        <Marquee
          reverse
          pauseOnHover
          className="[--duration:42s] [--gap:1.5rem]"
        >
          {secondRow.map((item) => (
            <ReviewCard key={item.id} {...item} />
          ))}
        </Marquee>
      </div>

      {/* ── Desktop Layout (Two Marquee Rows, Premium Spacing) ── */}
      <div className="hidden lg:flex w-full flex-col gap-8 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:45s] [--gap:2rem]">
          {firstRow.map((item) => (
            <ReviewCard key={item.id} {...item} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:45s] [--gap:2rem]">
          {secondRow.map((item) => (
            <ReviewCard key={item.id} {...item} />
          ))}
        </Marquee>
      </div>
    </div>
  );
}

export { TestimonialMarquee as TestimonialMarqueeDemo };
export default TestimonialMarquee;
