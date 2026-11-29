import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Carousel } from '@/components/ui/Carousel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EmptyState } from '@/components/ui/States';
import type { Link, SectionCopy, Testimonial } from '@/types/content.types';
import { TestimonialCard } from './TestimonialCard';

export function TestimonialsSection({ copy, items, empty }: {
  copy: SectionCopy;
  items: Testimonial[];
  empty: { title: string; body: string; action: Link };
}) {
  return (
    <Section tone="cream">
      <Container>
        <SectionHeading copy={copy} align="center" />
      </Container>
      {items.length > 0 ? (
        <Carousel label="Testimonials">
          {items.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </Carousel>
      ) : (
        <Container width="narrow">
          <Reveal>
            <EmptyState
              title={empty.title}
              body={empty.body}
              actions={
                <Button href={empty.action.href} variant="outline">
                  {empty.action.label}
                </Button>
              }
            />
          </Reveal>
        </Container>
      )}
    </Section>
  );
}
