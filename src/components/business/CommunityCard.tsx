import { MediaFrame } from '@/components/common/MediaFrame';
import { Button } from '@/components/ui/Button';
import type { CommunityItem } from '@/types/content.types';
import styles from './CommunityCard.module.css';

/** Portrait card with a name and line beneath, as in the template's people grid. */
export function CommunityCard({ item, level = 3, eager }: { item: CommunityItem; level?: 2 | 3; eager?: boolean }) {
  const Title = `h${level}` as const;
  return (
    <article className={styles.card} data-zoom>
      <MediaFrame media={item.media} ratio="portrait" eager={eager} decorative />
      <Title className={styles.title}>{item.title}</Title>
      <p>{item.body}</p>
      {item.link && (
        <div className={styles.action}>
          <Button href={item.link.href} external={item.link.external} variant="outline">
            {item.link.label}
          </Button>
        </div>
      )}
    </article>
  );
}
