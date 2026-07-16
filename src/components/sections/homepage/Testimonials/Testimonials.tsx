'use client';

import React from 'react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { TestimonialMarquee } from './TestimonialMarquee';
import { TESTIMONIALS_MOCK } from './testimonial-data';
import { TestimonialsProps } from './Testimonials.types';

/**
 * Testimonials — Homepage section displaying client testimonials in an editorial,
 * dual-row infinite marquee layout.
 *
 * Prepared for Sanity CMS integration: accepts `testimonials` prop with clean
 * fallback to `TESTIMONIALS_MOCK`.
 */
export function Testimonials({
  testimonials = TESTIMONIALS_MOCK,
}: TestimonialsProps) {
  return (
    <Section
      spacing="xl"
      data-section="testimonials"
      aria-label="Client Testimonials"
      className="bg-background relative overflow-hidden"
    >
      <Container size="xl">
        {/* Section Heading — Editorial Luxury Presentation */}
        <div className="flex flex-col items-center text-center justify-center py-12 md:py-16 lg:py-20 mb-8 md:mb-12">
          <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary/80 mb-3 block">
            Client Experiences
          </span>
          <h2 className="font-heading font-light tracking-tight text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.15] max-w-3xl text-foreground">
            Trusted by buyers who demand{' '}
            <span className="font-bold italic">precision</span> and{' '}
            <span className="font-bold italic">excellence.</span>
          </h2>
          <p className="font-sans font-light tracking-normal text-muted-foreground text-[clamp(1rem,1.8vw,1.25rem)] leading-relaxed max-w-2xl mt-5 md:mt-6">
            Explore authentic experiences from homeowners, investors, and
            commercial clients who found their ideal properties with Realtors
            World.
          </p>
        </div>
      </Container>

      {/* Marquee Track Container */}
      <div className="w-full">
        <TestimonialMarquee testimonials={testimonials} />
      </div>
    </Section>
  );
}

export default Testimonials;
