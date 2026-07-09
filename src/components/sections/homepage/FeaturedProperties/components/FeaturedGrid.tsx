/**
 * FeaturedGrid.tsx
 *
 * Staggered alternating-alignment grid for the Featured Properties section.
 *
 * Replicates the Fugazi reference layout:
 *   - Even-index rows: card pushed to the RIGHT (justify-end)
 *   - Odd-index rows:  card pushed to the LEFT  (justify-start)
 *
 * On desktop (≥1024px) each card occupies ~45% of the container width,
 * leaving generous negative space on the opposite side — matching the
 * editorial, museum-like feel of the reference site.
 *
 * On tablet (<1024px) and mobile (<768px) cards stack full-width for clarity.
 *
 * A final "Explore All Properties" CTA card (variant="cta") is appended as
 * the last row using the same staggering logic — matching Fugazi's final entry.
 *
 * Phase 3B Note: scroll-driven vertical translations (translateY stagger) and
 * hover-zoom on images are intentionally omitted and will be layered on in 3B.
 */

import * as React from 'react';
import { FeaturedPropertyCard } from '@/components/shared/FeaturedPropertyCard';
import { FeaturedPropertyItem } from '../FeaturedProperties.types';

interface FeaturedGridProps {
  properties: FeaturedPropertyItem[];
}

/**
 * Determines the horizontal alignment of a row by its index.
 * Even → right-aligned | Odd → left-aligned (mirrors Fugazi reference).
 */
function rowAlignment(index: number): 'left' | 'right' {
  // Reference: row 0 = right, row 1 = left, row 2 = right, row 3 = left ...
  return index % 2 === 0 ? 'right' : 'left';
}

export function FeaturedGrid({ properties }: FeaturedGridProps) {
  // Total rows = property cards + 1 CTA card
  const totalRows = properties.length + 1;

  return (
    <div
      aria-label="Featured properties grid"
      className="flex flex-col gap-8 md:gap-14 lg:gap-16"
    >
      {/* ------------------------------------------------------------------ */}
      {/* Property cards — staggered left / right                            */}
      {/* ------------------------------------------------------------------ */}
      {properties.map((property, index) => {
        const alignment = rowAlignment(index);

        return (
          <div
            key={property.id}
            className={
              alignment === 'right'
                ? 'flex w-full justify-end'
                : 'flex w-full justify-start'
            }
          >
            {/*
             * Card sizing:
             *   - Mobile / Tablet (<1024px): full-width
             *   - Desktop (≥1024px):         ~45% of container width,
             *     capped at 560px, minimum 380px.
             * Using Tailwind's responsive variants to replicate the reference
             * proportions without hardcoding pixel values.
             */}
            <div className="w-full lg:w-[45%] lg:min-w-[380px] lg:max-w-[560px]">
              <FeaturedPropertyCard
                title={property.title}
                location={property.location}
                category={property.category}
                price={property.price}
                image={property.image}
                imageAlt={`${property.title} — ${property.location}`}
                href={`/properties/${property.slug}`}
                variant="default"
              />
            </div>
          </div>
        );
      })}

      {/* ------------------------------------------------------------------ */}
      {/* Final CTA card — "Explore All Properties" (dashed border variant)  */}
      {/* Alignment follows the same even/odd rule based on total row count.  */}
      {/* ------------------------------------------------------------------ */}
      {(() => {
        const ctaIndex = properties.length;
        const alignment = rowAlignment(ctaIndex);

        return (
          <div
            className={
              alignment === 'right'
                ? 'flex w-full justify-end'
                : 'flex w-full justify-start'
            }
          >
            <div className="w-full lg:w-[45%] lg:min-w-[380px] lg:max-w-[560px]">
              <FeaturedPropertyCard
                title="Explore All Properties"
                location=""
                category=""
                price=""
                image=""
                href="/properties"
                variant="cta"
              />
            </div>
          </div>
        );
      })()}

      {/* Hidden total row count — consumed by Phase 3B animation logic */}
      <data
        value={totalRows}
        data-featured-grid-rows={totalRows}
        aria-hidden="true"
        className="hidden"
      />
    </div>
  );
}
