export interface Testimonial {
  id: string;
  clientName: string;
  company: string;
  designation: string;
  quote: string;
  projectSlug?: string;
  verified: true;
  video?: {
    src: string;
    captions: string;
    poster?: string;
    language: string;
  };
}

/**
 * Intentionally empty until verified, attributed client testimonials are supplied.
 * Never populate with fabricated names, companies, ratings, or quotes.
 * Add verified entries here and the TestimonialsSection renders them automatically.
 */
export const TESTIMONIALS: Testimonial[] = [];

