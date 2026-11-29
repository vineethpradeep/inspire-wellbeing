import { BotanicalArtwork } from '@/components/artwork/BotanicalArtwork';
import { MediaFrame } from '@/components/common/MediaFrame';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Link } from '@/types/content.types';
import type { HomeContent } from '@/services/content/content.service';
import styles from './Home.module.css';

export function FutureSection({ content, source }: { content: HomeContent['futureGenerations']; source: Link }) {
  return (
    <Section tone="cream">
      <Container className={`${styles.split} ${styles.sprigged}`}>
        <Reveal variant="fade" className={styles.sprig}>
          <BotanicalArtwork />
        </Reveal>
        <Reveal variant="image" className={styles.tagged}>
          <MediaFrame media={content.media} ratio="portrait" sizes="(max-width: 991px) 100vw, 50vw" />
          <p className={styles.tag}>{content.tag}</p>
        </Reveal>
        <div>
          <SectionHeading copy={content} />
          <ul role="list" className={styles.features}>
            {content.features.map((feature, index) => (
              <Reveal as="li" key={feature.id} index={index} className={styles.feature}>
                <Icon name={feature.icon} size={48} />
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Button href={source.href} external={source.external}>
            {source.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
