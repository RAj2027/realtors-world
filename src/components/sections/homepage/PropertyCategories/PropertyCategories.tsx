import './property-categories.css';
import { CategoryHeader } from './components/CategoryHeader';
import { CategoryItem } from './components/CategoryItem';
import { BottomSearchCTA } from './components/BottomSearchCTA';

/**
 * PropertyCategories — Homepage section displaying property category rows.
 *
 * Replicates the "Services" section layout from the findrealestate.com reference:
 *   - Dark background (#151717) with white text
 *   - Two-column header grid (caption + editorial title)
 *   - Full-width interactive rows with background image hover transitions
 *   - Bottom brief text + CTA button
 *
 * Content is customized for Realtors World's Residential and Commercial categories.
 */
export function PropertyCategories() {
  return (
    <section
      className="property-categories-root dark"
      data-section="property-categories"
      aria-label="Property Categories"
    >
      {/* ── Section Header ─────────────────────────────────────────── */}
      <CategoryHeader
        caption="Categories"
        title="Property Categories"
        titleEmphasis="We Offer"
      />

      {/* ── Category Rows ──────────────────────────────────────────── */}
      <div className="categories-items">
        <CategoryItem
          title="Residential"
          description="Curated residential collections including Featured, Hot Selling and Exclusive Deals. Browse premium residential listings with advanced property filters."
          imageSrc="/images/prop_category/residential.webp"
          imageAlt="Residential property"
          href="/properties?category=residential"
        />

        <CategoryItem
          title="Commercial"
          description="Discover commercial properties including offices, retail spaces and industrial developments. Filter listings using business-focused specifications and requirements."
          imageSrc="/images/prop_category/commercial.webp"
          imageAlt="Commercial property"
          href="/properties?category=commercial"
        />
      </div>

      {/* ── Bottom Brief + CTA ─────────────────────────────────────── */}
      <BottomSearchCTA
        briefText="Browse our curated property collections"
        briefEmphasis="with advanced filters and real-time availability."
        ctaLabel="Search Properties"
        ctaHref="/search"
      />
    </section>
  );
}
