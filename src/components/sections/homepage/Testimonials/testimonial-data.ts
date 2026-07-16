import { TestimonialItem } from './Testimonials.types';

export const TESTIMONIALS_MOCK: TestimonialItem[] = [
  {
    id: 'rw-tm-1',
    clientName: 'Sarah Mitchell',
    clientImage: '/images/testimonials/client-1.png',
    clientType: 'Luxury Home Buyer',
    location: 'Beverly Hills, CA',
    rating: 5,
    testimonial:
      '“Finding our family residence in Beverly Hills required exceptional market discretion and precision. Realtors World not only curated off-market gems but navigated the closing with effortless professionalism.”',
    purchasedProperty: 'Beverly Hills Modern Villa',
    propertyType: 'Luxury Villa',
  },
  {
    id: 'rw-tm-2',
    clientName: 'James Rodriguez',
    clientImage: '/images/testimonials/client-2.png',
    clientType: 'Real Estate Portfolio Manager',
    location: 'Manhattan, NY',
    rating: 5,
    testimonial:
      '“The data analytics and real-time valuation tools gave my investment group a distinct advantage. We secured three prime commercial and residential units in our first quarter using their platform.”',
    purchasedProperty: 'Aeris Tower Penthouse',
    propertyType: 'Penthouse',
  },
  {
    id: 'rw-tm-3',
    clientName: 'Elena Rostova',
    clientImage: '/images/testimonials/client-3.png',
    clientType: 'Architect & Collector',
    location: 'Miami Beach, FL',
    rating: 5,
    testimonial:
      '“As an architect, architectural integrity and spatial elegance are non-negotiable for me. The team immediately understood my vision and introduced me to a waterfront sanctuary that exceeded every expectation.”',
    purchasedProperty: 'Qarar Waterfront Sanctuary',
    propertyType: 'Waterfront Estate',
  },
  {
    id: 'rw-tm-4',
    clientName: 'Marcus Vance',
    clientImage: '/images/testimonials/client-4.png',
    clientType: 'Tech Executive & Investor',
    location: 'Aspen, CO',
    rating: 5,
    testimonial:
      '“Transitioning between Silicon Valley and Aspen needed seamless coordination. Realtors World handled every legal and architectural inspection remotely, allowing us to acquire our mountain retreat without missing a beat.”',
    purchasedProperty: 'Ethereal Alpine Estate',
    propertyType: 'Mountain Estate',
  },
  {
    id: 'rw-tm-5',
    clientName: 'Dr. Priya Sharma',
    clientImage: '/images/testimonials/client-5.png',
    clientType: 'First-Time Luxury Buyer',
    location: 'Austin, TX',
    rating: 5,
    testimonial:
      '“Stepping into the luxury residential market for the first time felt daunting until we partnered with Realtors World. Their dedicated advisor guided us through pricing strategies and neighborhood nuances with complete transparency.”',
    purchasedProperty: 'Highland Park Modern Residence',
    propertyType: 'Contemporary Residence',
  },
  {
    id: 'rw-tm-6',
    clientName: 'David Chen',
    clientImage: '/images/testimonials/client-6.png',
    clientType: 'Commercial Acquisitions Director',
    location: 'Chicago, IL',
    rating: 5,
    testimonial:
      '“We needed to expand our corporate footprint into downtown Chicago within a strict timeframe. Their commercial desk delivered comprehensive options and secured our lease agreements two weeks ahead of schedule.”',
    purchasedProperty: 'Michigan Avenue Executive Suite',
    propertyType: 'Commercial Space',
  },
  {
    id: 'rw-tm-7',
    clientName: 'Victoria Laurent',
    clientImage: '/images/testimonials/client-7.png',
    clientType: 'International Art Collector',
    location: 'San Francisco, CA',
    rating: 5,
    testimonial:
      '“The caliber of properties listed on Realtors World is unmatched. They found us a historic industrial loft with the exact ceiling heights and natural lighting required for our private contemporary sculpture collection.”',
    purchasedProperty: 'Pacific Heights Heritage Loft',
    propertyType: 'Industrial Loft',
  },
];

export const testimonials = TESTIMONIALS_MOCK;
export const reviews = TESTIMONIALS_MOCK;

export const firstRow = TESTIMONIALS_MOCK.slice(
  0,
  Math.ceil(TESTIMONIALS_MOCK.length / 2)
);
export const secondRow = TESTIMONIALS_MOCK.slice(
  Math.ceil(TESTIMONIALS_MOCK.length / 2)
);
