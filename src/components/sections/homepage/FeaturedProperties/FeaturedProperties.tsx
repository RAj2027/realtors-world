import * as React from 'react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { FeaturedGrid } from './components/FeaturedGrid';
import { FEATURED_PROPERTIES_MOCK } from './FeaturedProperties.mock';
import { FeaturedPropertyItem } from './FeaturedProperties.types';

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
        {/* Section Heading — Editorial presentation                         */}
        {/* ---------------------------------------------------------------- */}
        <SectionHeading
          title="Featured Properties"
          description="Curated architectural landmarks and prime real estate sanctuaries across premier destinations."
          alignment="center"
          className="mb-12 md:mb-20 lg:mb-24"
        />

        {/* ---------------------------------------------------------------- */}
        {/* Staggered Alternating Grid                                       */}
        {/* ---------------------------------------------------------------- */}
        <FeaturedGrid properties={properties} />
      </Container>
    </Section>
  );
}
