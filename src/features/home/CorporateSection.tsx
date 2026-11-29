import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { HomeContent } from '@/services/content/content.service';
import styles from './Home.module.css';
import { PracticeShowcase } from './PracticeShowcase';

export function CorporateSection({ content }: { content: HomeContent['corporate'] }) {
  return (
    <Section>
      <Container>
        <SectionHeading copy={content} />
        <div className={styles.split}>
          <PracticeShowcase points={content.points} pictures={content.pointMedia}>
            <div className={styles.actions}>
              <Button href={content.primary.href}>{content.primary.label}</Button>
              {content.secondary && (
                <Button href={content.secondary.href} variant="outline">
                  {content.secondary.label}
                </Button>
              )}
            </div>
          </PracticeShowcase>
        </div>
      </Container>
    </Section>
  );
}
