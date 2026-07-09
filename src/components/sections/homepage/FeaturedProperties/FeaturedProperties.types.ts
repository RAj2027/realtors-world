/**
 * FeaturedProperties.types.ts
 *
 * Type definitions for the Featured Properties section data model.
 */

export interface FeaturedPropertyItem {
  /** Unique identifier */
  id: string;
  /** Display title of the property */
  title: string;
  /** Location string, e.g. "Beverly Hills, CA" */
  location: string;
  /** Property category, e.g. "Residential" | "Penthouse" | "Commercial" */
  category: string;
  /** Formatted price string, e.g. "$5,800,000" */
  price: string;
  /** Absolute image path relative to public/, e.g. "/images/properties/foo.avif" */
  image: string;
  /** URL-friendly slug for the property detail page */
  slug: string;
  /** Listing status */
  status: 'sale' | 'rent' | 'sold';
}
