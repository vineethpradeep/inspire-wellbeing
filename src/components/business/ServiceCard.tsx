import Link from 'next/link';
import { MediaFrame } from '@/components/common/MediaFrame';
import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import type { Service } from '@/types/content.types';
import styles from './ServiceCard.module.css';

/**
 * "overlay" is the template's photo card with a starred label; its summary panel slides
 * up when active and is always shown on touch screens. "plain" puts text below.
 */
export function ServiceCard({ service, level = 3, eager, variant = 'plain' }: {
  service: Service;
  level?: 2 | 3;
  eager?: boolean;
  variant?: 'overlay' | 'plain';
}) {
  const Title = `h${level}` as const;
  const link = (
    // The link covers the whole card.
    <Link href={ROUTES.service(service.slug)} className={styles.link}>
      {service.title}
    </Link>
  );

  if (variant === 'overlay') {
    return (
      <article className={styles.overlayCard} data-tone="dark">
        <MediaFrame media={service.media} ratio="card" eager={eager} decorative />
        <div className={styles.shade} />
        <Title className={styles.label}>
          <Icon name="star" size={14} />
          {link}
        </Title>
        <div className={styles.reveal}>
          <p>{service.summary}</p>
        </div>
      </article>
    );
  }

  return (
    <article className={styles.card} data-zoom>
      <MediaFrame media={service.media} ratio="landscape" eager={eager} decorative />
      <Title className={styles.title}>{link}</Title>
      <p>{service.summary}</p>
      <span className={styles.arrow} aria-hidden="true">
        <Icon name="arrow-up-right" size={18} />
      </span>
    </article>
  );
}
