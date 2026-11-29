import { CommunityCard } from '@/components/business/CommunityCard';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { ScrollScene } from '@/components/motion/ScrollScene';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { CommunityItem, SectionCopy } from '@/types/content.types';
import styles from './Home.module.css';

/** Template staggered columns: alternate cards drift in opposite directions. */
export function CommunitySection({ copy, items }: { copy: SectionCopy; items: CommunityItem[] }) {
  return (
    <Section tone="cream">
      <Container>
        <SectionHeading copy={copy} align="center" />
        <ScrollScene mode="enter" as="div">
          <ul role="list" className={styles.staggered}>
            {items.map((item) => (
              <li key={item.id}>
                <CommunityCard item={item} />
              </li>
            ))}
          </ul>
        </ScrollScene>
      </Container>
    </Section>
  );
}
