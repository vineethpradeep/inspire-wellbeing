import { Card } from '@/components/ui/Card';
import type { Testimonial } from '@/types/content.types';
import styles from './TestimonialCard.module.css';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card>
      <figure className={styles.figure}>
        <blockquote className={styles.quote}>
          <p>“{testimonial.quote}”</p>
        </blockquote>
        <figcaption className={styles.caption}>
          <span className={styles.name}>{testimonial.name}</span>
          {testimonial.role && <span className={styles.role}>{testimonial.role}</span>}
        </figcaption>
      </figure>
    </Card>
  );
}
