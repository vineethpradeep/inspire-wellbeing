import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { RiseGroup } from '@/components/motion/RiseGroup';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ROUTES } from '@/constants/routes';
import type { Practice, SectionCopy } from '@/types/content.types';
import styles from './Home.module.css';

/** Template "programs": four columns under dashed rules. The second is active until another is hovered or focused. */
export function PracticesSection({ copy, practices }: { copy: SectionCopy; practices: Practice[] }) {
  return (
    <Section>
      <Container>
        <SectionHeading copy={copy} align="center" />
        <RiseGroup className={styles.practices}>
          {practices.map((practice) => (
            <article key={practice.id} className={styles.practice}>
              <Icon name={practice.icon} size={44} className={styles.practiceIcon} />
              <p className={styles.practiceGroup}>{practice.group}</p>
              <h3>
                <Link href={`${ROUTES.workshops}#${practice.id}`} className={styles.cover}>
                  {practice.title}
                </Link>
              </h3>
              <p>{practice.body}</p>
            </article>
          ))}
        </RiseGroup>
      </Container>
    </Section>
  );
}
