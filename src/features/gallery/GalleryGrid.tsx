import { MediaFrame } from '@/components/common/MediaFrame';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { RevealGroup } from '@/components/motion/RevealGroup';
import { EmptyState } from '@/components/ui/States';
import type { GalleryItem } from '@/types/content.types';
import styles from './Gallery.module.css';

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <Section>
      <Container>
        {items.length === 0 ? (
          <EmptyState level={2} title="No images yet" body="Photographs will appear here once they are approved for use." />
        ) : (
          <RevealGroup as="ul" itemAs="li" role="list" variant="image" className={styles.grid}>
            {items.map((item, index) => (
              <figure key={item.id} className={styles.figure} data-zoom>
                <MediaFrame media={item.media} eager={index < 4} sizes="(max-width: 767px) 100vw, 25vw" />
                <figcaption className={styles.caption}>{item.caption}</figcaption>
              </figure>
            ))}
          </RevealGroup>
        )}
      </Container>
    </Section>
  );
}
