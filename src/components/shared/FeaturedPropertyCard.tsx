import * as React from 'react';
import Image from 'next/image';
import NextLink from 'next/link';
import { cn } from '@/utils/cn';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface FeaturedPropertyCardProps {
  /** Property title displayed at the bottom of the card */
  title: string;
  /** Short location or neighbourhood string displayed at the top */
  location: string;
  /** Property category / type displayed at the top alongside location */
  category: string;
  /** Price string, e.g. "$5,800,000" */
  price: string;
  /** Absolute path to the cover image (from public/) */
  image: string;
  /** Alt text for the cover image */
  imageAlt?: string;
  /** Next.js href for the card link */
  href: string;
  /**
   * Card variant:
   * - "default"  → full-bleed editorial card with image and overlay text.
   * - "cta"      → dashed-border card with centred "Explore All" editorial CTA.
   */
  variant?: 'default' | 'cta';
  /** Optional additional className on the outer wrapper */
  className?: string;
}

// ---------------------------------------------------------------------------
// FeaturedPropertyCard
// ---------------------------------------------------------------------------

/**
 * FeaturedPropertyCard — Shared editorial card used inside the Featured
 * Properties section grid.
 *
 * Replicates the Fugazi reference design:
 *   - Variant "default": 1:1 square, sharp edges, full-bleed cover image,
 *     dark bottom gradient, top-left location + category badge, bottom-left
 *     title + price.
 *   - Variant "cta": same 1:1 square with a dashed rectangular border and
 *     centred "Explore All Properties" editorial CTA — no background image.
 *
 * Phase 3B Note: hover zoom on the image and link underline transitions are
 * intentionally omitted in this phase and will be added in Phase 3B.
 */
export const FeaturedPropertyCard = React.forwardRef<
  HTMLAnchorElement,
  FeaturedPropertyCardProps
>(
  (
    {
      title,
      location,
      category,
      price,
      image,
      imageAlt,
      href,
      variant = 'default',
      className,
    },
    ref
  ) => {
    // -----------------------------------------------------------------------
    // CTA Variant
    // -----------------------------------------------------------------------
    if (variant === 'cta') {
      return (
        <NextLink
          ref={ref}
          href={href}
          aria-label="Explore all properties"
          className={cn(
            // Square 1:1 aspect — same as default cards
            'relative flex aspect-square w-full items-center justify-center',
            // Dashed rectangular border matching Fugazi reference
            'border-2 border-dashed border-foreground/30',
            // No border radius — sharp architectural edges
            'rounded-none',
            // Focus ring for keyboard accessibility
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2',
            className
          )}
        >
          <div className="flex flex-col items-center gap-4 px-8 text-center">
            {/* Decorative overline */}
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Full Catalogue
            </span>

            {/* Primary CTA text */}
            <p className="text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
              Explore All
              <br />
              Properties
            </p>

            {/* Arrow icon */}
            <span
              aria-hidden="true"
              className="mt-2 inline-flex h-10 w-10 items-center justify-center border border-foreground/40 rounded-full text-foreground"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </NextLink>
      );
    }

    // -----------------------------------------------------------------------
    // Default Variant — Full-bleed editorial card
    // -----------------------------------------------------------------------
    return (
      <NextLink
        ref={ref}
        href={href}
        aria-label={`View property: ${title}`}
        className={cn(
          // Stacking context for all absolute children
          'group relative flex aspect-square w-full overflow-hidden',
          // Sharp architectural edges matching Fugazi reference (no border-radius)
          'rounded-none',
          // Focus ring
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2',
          className
        )}
      >
        {/* --------------------------------------------------------------- */}
        {/* Cover Image — fills entire card                                  */}
        {/* --------------------------------------------------------------- */}
        <Image
          src={image}
          alt={imageAlt ?? title}
          fill
          sizes="(max-width: 1023px) 100vw, 45vw"
          className="object-cover"
          priority={false}
        />

        {/* --------------------------------------------------------------- */}
        {/* Dark gradient overlay — bottom-weighted for text legibility      */}
        {/* --------------------------------------------------------------- */}
        {/* Top gradient: subtle darkening so top-left text is readable */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black/50 to-transparent"
        />
        {/* Bottom gradient: stronger darkening for title + price */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
        />

        {/* --------------------------------------------------------------- */}
        {/* Top-left: Location + Category                                    */}
        {/* --------------------------------------------------------------- */}
        <div className="absolute left-5 top-5 flex flex-col gap-1 sm:left-6 sm:top-6">
          {/* Location */}
          <span className="text-xs font-medium text-white/90 uppercase tracking-wider drop-shadow-sm">
            {location}
          </span>
          {/* Category pill */}
          <span className="self-start rounded-none bg-white/15 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm border border-white/20">
            {category}
          </span>
        </div>

        {/* --------------------------------------------------------------- */}
        {/* Bottom-left: Title + Price                                       */}
        {/* --------------------------------------------------------------- */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-5 sm:px-6 sm:pb-6">
          {/* Property Title */}
          <h3 className="text-xl font-bold leading-tight text-white line-clamp-2 sm:text-2xl lg:text-3xl">
            {title}
          </h3>
          {/* Price */}
          <p className="mt-1.5 text-sm font-semibold text-white/80 sm:text-base">
            {price}
          </p>
        </div>
      </NextLink>
    );
  }
);

FeaturedPropertyCard.displayName = 'FeaturedPropertyCard';
