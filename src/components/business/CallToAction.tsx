import { MediaFrame } from '@/components/common/MediaFrame';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Cta } from '@/types/content.types';
import styles from './CallToAction.module.css';

/** Cream panel with copy and actions, beside a picture when one is supplied. */
export function CallToAction({ cta }: { cta: Cta }) {
  return (
    <Section>
      <Container>
        <div className={styles.panel} data-media={Boolean(cta.media)}>
          <div className={styles.copy}>
            <SectionHeading
              copy={cta}
              align={cta.media ? 'start' : 'center'}
              actions={
                <>
                  <Button href={cta.primary.href} external={cta.primary.external}>
                    {cta.primary.label}
                  </Button>
                  {cta.secondary && (
                    <Button href={cta.secondary.href} external={cta.secondary.external} variant="outline">
                      {cta.secondary.label}
                    </Button>
                  )}
                </>
              }
            />
          </div>
          {cta.media && (
            <Reveal variant="image" className={styles.media}>
              <MediaFrame media={cta.media} ratio="fill" decorative sizes="(max-width: 991px) 100vw, 45vw" className={styles.frame} />
            </Reveal>
          )}
        </div>
      </Container>
    </Section>
  );
}
