import type { Metadata } from 'next';
import { TestimonialsSection } from '@/components/business/TestimonialsSection';
import { PageHero } from '@/components/common/PageHero';
import { media } from '@/data/mock/media.data';
import { ProcessSection } from '@/features/home/ProcessSection';
import { ServicesGrid } from '@/features/services/ServicesGrid';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('services'));
}

export default async function ServicesPage() {
  const [page, services, home, testimonials] = await Promise.all([
    content.getServicesPage(),
    content.getServices(),
    content.getHome(),
    content.getTestimonials(),
  ]);
  return (
    <>
      <PageHero copy={{ ...page, body: undefined }} variant="banner" media={media.about} />
      <ServicesGrid
        copy={{ eyebrow: 'Our services', title: 'Your journey to', titleAccent: 'wellbeing', body: page.body }}
        services={services}
      />
      <ProcessSection copy={home.processCopy} steps={home.processSteps} />
      <TestimonialsSection copy={home.testimonialsCopy} items={testimonials} empty={home.testimonialsEmptyState} />
    </>
  );
}
