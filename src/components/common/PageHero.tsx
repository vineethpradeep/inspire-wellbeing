import Image from 'next/image';
import type { ReactNode } from 'react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/motion/Reveal';
import { SectionHeading, TitleText } from '@/components/ui/SectionHeading';
import type { MediaAsset, SectionCopy } from '@/types/content.types';
import styles from './PageHero.module.css';

interface PageHeroProps {
  copy: SectionCopy;
  /**
   * "plain": heading on the page colour. "banner": centred over a dark picture.
   * "lead": left aligned over a full-height picture. "giant": oversized italic page title.
   */
  variant?: 'plain' | 'banner' | 'lead' | 'giant';
  media?: MediaAsset;
  align?: 'start' | 'center' | 'split';
  actions?: ReactNode;
}

/** Opening block of an inner page, in the template's four styles. */
export function PageHero({ copy, variant = 'plain', media, align = 'center', actions }: PageHeroProps) {
  if (variant === 'plain') {
    return (
      <section className={styles.plain}>
        <Container>
          <SectionHeading copy={copy} align={align} level={1} actions={actions} />
        </Container>
      </section>
    );
  }

  if (variant === 'giant') {
    return (
      <section className={styles.giant}>
        <Container>
          <Reveal>
            <h1 className={styles.giantTitle}>
              <TitleText copy={copy} />
            </h1>
          </Reveal>
        </Container>
      </section>
    );
  }

  return (
    <section className={styles.banner} data-variant={variant} data-tone="dark">
      {media && (
        <Image
          className={styles.media}
          src={media.src}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          style={media.position ? { objectPosition: media.position } : undefined}
          unoptimized={media.src.endsWith('.svg')}
        />
      )}
      <div className={styles.shade} />
      <div className={styles.lines} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Container className={styles.content}>
        {copy.eyebrow && <p className={styles.eyebrow}>{copy.eyebrow}</p>}
        <h1 className={styles.title}>
          <TitleText copy={copy} />
        </h1>
        {copy.body && <p className={styles.body}>{copy.body}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </Container>
    </section>
  );
}
