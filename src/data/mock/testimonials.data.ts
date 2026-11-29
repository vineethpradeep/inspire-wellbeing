import type { Testimonial } from '@/types/content.types';

/**
 * Intentionally empty. The quotes on the existing website are template sample
 * text (placeholder names and handles), so they are not reproduced here.
 * Add real testimonials only with recorded consent.
 */
export const testimonials: Testimonial[] = [];

export const testimonialsEmptyState = {
  title: 'Testimonials are on the way',
  body: 'We will share experiences from participants and organisations here once they have given permission.',
  action: { label: 'Share your experience', href: '/contact?topic=testimonial#enquiry' },
};
