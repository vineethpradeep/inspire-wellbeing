import { MediaFrame } from '@/components/common/MediaFrame';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { RevealGroup } from '@/components/motion/RevealGroup';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Practice, SectionCopy } from '@/types/content.types';
import styles from './Workshops.module.css';

/** One block per practice; the menu links to each by its id. */
export function PracticeShowcase({ copy, practices }: { copy: SectionCopy; practices: Practice[] }) {
  return (
    <Section tone="cream">
      <Container>
        <SectionHeading copy={copy} align="center" />
        <RevealGroup className={styles.practices}>
          {practices.map((practice) => (
            <article key={practice.id} id={practice.id} className={styles.practice} data-zoom>
              <MediaFrame media={practice.media} ratio="landscape" decorative sizes="(max-width: 767px) 100vw, 50vw" />
              <p className={styles.group}>
                <Icon name={practice.icon} size={24} />
                {practice.group}
              </p>
              <h3>{practice.title}</h3>
              <p>{practice.body}</p>
            </article>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
