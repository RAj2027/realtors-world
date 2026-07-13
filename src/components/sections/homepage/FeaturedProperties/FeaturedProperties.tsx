import * as React from 'react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { FeaturedGrid } from './components/FeaturedGrid';
import { FEATURED_PROPERTIES_MOCK } from './FeaturedProperties.mock';
import { FeaturedPropertyItem } from './FeaturedProperties.types';
import { TextAnimate } from '@/registry/magicui/text-animate';

export interface FeaturedPropertiesProps {
  /** Optional custom dataset; defaults to local mock properties */
  properties?: FeaturedPropertyItem[];
}

/**
 * FeaturedProperties — Homepage static section displaying curated property
 * landmarks in a staggered editorial layout.
 *
 * Replicates the Fugazi reference design:
 *   - Editorial typography hierarchy
 *   - Staggered left/right alternating grid via FeaturedGrid
 *   - Full-bleed 1:1 square cards with sharp architectural edges
 *   - Final "Explore All" dashed-border CTA card
 *
 * Phase 3B Note: Scroll animations, hover effects, and transitions are
 * intentionally omitted in this phase (3A.4) and will be implemented in Phase 3B.
 */
export function FeaturedProperties({
  properties = FEATURED_PROPERTIES_MOCK,
}: FeaturedPropertiesProps) {
  return (
    <Section
      spacing="xl"
      data-section="featured-properties"
      aria-label="Featured Properties"
      className="bg-background relative overflow-hidden"
    >
      <Container size="xl">
        {/* ---------------------------------------------------------------- */}
        {/* Section Heading — Editorial Quote presentation                   */}
        {/* ---------------------------------------------------------------- */}
        <div className="flex flex-col items-center text-center justify-center py-20 md:py-28 lg:py-32 mb-12 md:mb-20">
          <h2 className="font-heading font-light tracking-tight text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.15] max-w-4xl text-foreground flex flex-wrap justify-center">
            <span className="inline-flex flex-wrap justify-center">
              <TextAnimate
                animation="blurInUp"
                by="character"
                once
                as="span"
                delay={0}
                className="font-light"
              >
                Focused on
              </TextAnimate>
              <span className="inline-block w-2 md:w-3" />
              <TextAnimate
                animation="blurInUp"
                by="character"
                once
                as="span"
                delay={0.3}
                className="font-bold italic"
              >
                finding
              </TextAnimate>
              <span className="inline-block w-2 md:w-3" />
              <TextAnimate
                animation="blurInUp"
                by="character"
                once
                as="span"
                delay={0.5}
                className="font-light"
              >
                the right property,
              </TextAnimate>
            </span>
            <br className="hidden md:inline" />
            <span className="inline-flex justify-center md:mt-2">
              <span className="inline-block md:w-2" />
              <TextAnimate
                animation="blurInUp"
                by="character"
                once
                as="span"
                delay={0.9}
                className="font-light"
              >
                built for confident decisions.
              </TextAnimate>
            </span>
          </h2>
          <p className="font-sans font-light tracking-normal text-muted-foreground text-[clamp(1.125rem,2.2vw,1.5rem)] leading-[1.5] max-w-3xl mt-8 md:mt-10">
            We curate{' '}
            <span className="font-bold italic text-foreground">homes</span> and{' '}
            <span className="font-bold italic text-foreground">
              commercial spaces
            </span>{' '}
            that help buyers discover value, compare opportunities, and invest
            with confidence.
          </p>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Staggered Alternating Grid                                       */}
        {/* ---------------------------------------------------------------- */}
        <FeaturedGrid properties={properties} />
      </Container>
    </Section>
  );
}
