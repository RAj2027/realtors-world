/**
 * Homepage Mock Data
 *
 * Placeholder data structures matching future section requirements.
 * Each export corresponds to a homepage section's data needs.
 * Replace with live data from Sanity/Supabase when integrations are ready.
 */

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------
export interface NavLink {
  label: string;
  href: string;
}

export const MOCK_NAV_LINKS: NavLink[] = [
  { label: 'Buy', href: '/properties?status=sale' },
  { label: 'Rent', href: '/properties?status=rent' },
  { label: 'Commercial', href: '/properties?category=commercial' },
  { label: 'Search', href: '/search' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
export const MOCK_HERO = {
  headline: 'Find Your Dream Property',
  subheadline:
    'Discover premium residential and commercial real estate curated for discerning buyers.',
  searchPlaceholder: 'Search by city, neighbourhood, or ZIP...',
  locations: ['Los Angeles, CA', 'New York, NY', 'Miami, FL', 'Austin, TX'],
  propertyTypes: [
    'Villas',
    'Apartments',
    'Penthouses',
    'Townhouses',
    'Commercial',
  ],
  priceRanges: ['$500K+', '$1M+', '$2.5M+', '$5M+', '$10M+'],
};

// ---------------------------------------------------------------------------
// Featured Properties
// ---------------------------------------------------------------------------
export interface MockProperty {
  id: string;
  title: string;
  price: string;
  location: string;
  status: 'sale' | 'rent' | 'sold';
  imageUrl?: string;
}

export const MOCK_FEATURED_PROPERTIES: MockProperty[] = [
  {
    id: 'fp-1',
    title: 'Luxury Villa in Beverly Hills',
    price: '$4,500,000',
    location: 'Los Angeles, CA',
    status: 'sale',
  },
  {
    id: 'fp-2',
    title: 'Modern Downtown Apartment',
    price: '$3,200 / mo',
    location: 'New York, NY',
    status: 'rent',
  },
  {
    id: 'fp-3',
    title: 'Cozy Suburban House',
    price: '$850,000',
    location: 'Austin, TX',
    status: 'sold',
  },
  {
    id: 'fp-4',
    title: 'Waterfront Penthouse Suite',
    price: '$7,200,000',
    location: 'Miami, FL',
    status: 'sale',
  },
  {
    id: 'fp-5',
    title: 'Charming Townhouse',
    price: '$1,100,000',
    location: 'Chicago, IL',
    status: 'sale',
  },
  {
    id: 'fp-6',
    title: 'Industrial Loft Studio',
    price: '$2,800 / mo',
    location: 'San Francisco, CA',
    status: 'rent',
  },
];

// ---------------------------------------------------------------------------
// Residential Categories
// ---------------------------------------------------------------------------
export interface ResidentialCategory {
  id: string;
  title: string;
  description: string;
  count: number;
  imageUrl?: string;
}

export const MOCK_RESIDENTIAL_CATEGORIES: ResidentialCategory[] = [
  {
    id: 'rc-1',
    title: 'Luxury Villas',
    description: 'Exclusive estates with world-class amenities.',
    count: 48,
  },
  {
    id: 'rc-2',
    title: 'City Apartments',
    description: 'Prime urban living in the heart of the city.',
    count: 124,
  },
  {
    id: 'rc-3',
    title: 'Penthouses',
    description: 'Sky-high residences with panoramic views.',
    count: 19,
  },
  {
    id: 'rc-4',
    title: 'Townhouses',
    description: 'Classic neighbourhood living with modern comfort.',
    count: 67,
  },
];

// ---------------------------------------------------------------------------
// Commercial Offers
// ---------------------------------------------------------------------------
export interface CommercialOffer {
  id: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
}

export const MOCK_COMMERCIAL_OFFERS: CommercialOffer[] = [
  {
    id: 'co-1',
    title: 'Office Spaces',
    description: 'Grade-A offices in prime business districts.',
    metric: '320+',
    metricLabel: 'Available',
  },
  {
    id: 'co-2',
    title: 'Retail Units',
    description: 'High-footfall retail locations for maximum visibility.',
    metric: '85+',
    metricLabel: 'Available',
  },
  {
    id: 'co-3',
    title: 'Warehouses',
    description: 'Logistics-ready spaces with seamless access.',
    metric: '42+',
    metricLabel: 'Available',
  },
];

export const MOCK_COMMERCIAL_STATS = [
  { value: '2.5K+', label: 'Properties Sold' },
  { value: '$1.2B', label: 'Total Value Transacted' },
  { value: '98%', label: 'Client Satisfaction' },
];

// ---------------------------------------------------------------------------
// Why Choose Us
// ---------------------------------------------------------------------------
export interface WhyChooseUsFeature {
  id: string;
  title: string;
  description: string;
}

export const MOCK_WHY_CHOOSE_US_FEATURES: WhyChooseUsFeature[] = [
  {
    id: 'wcu-1',
    title: 'Instant CRM Syncing',
    description:
      'Every lead is automatically synced to HubSpot and Zoho within seconds.',
  },
  {
    id: 'wcu-2',
    title: 'AI-Powered Matching',
    description:
      'Our algorithms connect buyers with their ideal properties faster than any competitor.',
  },
  {
    id: 'wcu-3',
    title: 'Premium Support',
    description:
      'Dedicated 24/7 client success managers ensure your journey is seamless.',
  },
  {
    id: 'wcu-4',
    title: 'Verified Listings',
    description:
      'Every property is legally vetted and photographed by our in-house team.',
  },
  {
    id: 'wcu-5',
    title: 'Market Intelligence',
    description:
      'Real-time market data and analytics to make informed investment decisions.',
  },
  {
    id: 'wcu-6',
    title: 'Automated Follow-Ups',
    description:
      'WhatsApp-powered engagement keeps prospects warm without manual effort.',
  },
];

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatarUrl?: string;
}

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 'tm-1',
    name: 'Sarah Mitchell',
    role: 'Home Buyer',
    content:
      'Realtors World made finding our dream home effortless. The team was professional, responsive, and genuinely cared about our needs.',
    rating: 5,
  },
  {
    id: 'tm-2',
    name: 'James Rodriguez',
    role: 'Property Investor',
    content:
      'The market intelligence tools gave me a clear edge. I closed three deals in my first quarter using the platform.',
    rating: 5,
  },
  {
    id: 'tm-3',
    name: 'Priya Sharma',
    role: 'First-Time Buyer',
    content:
      'As a first-time buyer the process felt overwhelming, but the support team walked me through every step. Highly recommended.',
    rating: 4,
  },
  {
    id: 'tm-4',
    name: 'David Chen',
    role: 'Commercial Client',
    content:
      'We secured our new office space in under two weeks. The commercial listings are comprehensive and up to date.',
    rating: 5,
  },
];

export const MOCK_TESTIMONIALS_SUMMARY = {
  averageRating: 4.9,
  totalReviews: 1240,
  headline: 'Trusted by Thousands of Happy Clients',
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

export const MOCK_FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: 'Properties',
    links: [
      { label: 'Buy', href: '/properties?status=sale' },
      { label: 'Rent', href: '/properties?status=rent' },
      { label: 'Commercial', href: '/properties?category=commercial' },
      { label: 'New Developments', href: '/properties?category=new' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Market Reports', href: '/reports' },
      { label: 'Help Centre', href: '/help' },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
];
