/**
 * FeaturedProperties.mock.ts
 *
 * Local mock dataset for the Featured Properties section.
 * Images reference existing AVIF files in /public/images/properties/.
 *
 * Replace with live Sanity / Supabase data when CMS integration is ready.
 */

import { FeaturedPropertyItem } from './FeaturedProperties.types';

export const FEATURED_PROPERTIES_MOCK: FeaturedPropertyItem[] = [
  {
    id: 'fp-2',
    title: 'Aeris Tower Penthouse',
    location: 'Manhattan, NY',
    category: 'Penthouse',
    price: '$8,400,000',
    image: '/images/properties/T3YLZcXGpt1TdH7YItJSwHADkM.avif',
    slug: 'aeris-tower-penthouse',
    status: 'sale',
  },
  {
    id: 'fp-3',
    title: 'Qarar Waterfront Sanctuary',
    location: 'Miami, FL',
    category: 'Waterfront Estate',
    price: '$6,200,000',
    image: '/images/properties/ZmqtOGCxPb9IfX5hMAaaMQnoY.avif',
    slug: 'qarar-waterfront-sanctuary',
    status: 'sale',
  },
  {
    id: 'fp-4',
    title: 'Ethereal Alpine Estate',
    location: 'Aspen, CO',
    category: 'Mountain Estate',
    price: '$11,500,000',
    image: '/images/properties/lNWAJYUCzklq0iIT5h5rsFjKv8.avif',
    slug: 'ethereal-alpine-estate',
    status: 'sale',
  },
];
