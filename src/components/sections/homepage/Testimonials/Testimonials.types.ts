export interface TestimonialItem {
  id: string;
  clientName: string;
  clientImage: string;
  clientType: string;
  location: string;
  rating: number;
  testimonial: string;
  purchasedProperty: string;
  propertyType: string;
}

export interface TestimonialsProps {
  /** Optional custom dataset; defaults to local mock testimonials */
  testimonials?: TestimonialItem[];
}
