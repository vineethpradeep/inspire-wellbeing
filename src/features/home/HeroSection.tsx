'use client';

import Link from 'next/link';
import { useState, useSyncExternalStore, type CSSProperties, type FocusEvent } from 'react';
import { Container } from '@/components/layout/Container';
import { BackgroundVideo } from '@/components/media/BackgroundVideo';
import { ScrollScene } from '@/components/motion/ScrollScene';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CircleButton } from '@/components/ui/CircleButton';
import { Icon } from '@/components/ui/Icon';
import { TitleText } from '@/components/ui/SectionHeading';
import type { HeroContent, MediaAsset } from '@/types/content.types';
import styles from './HeroSection.module.css';

/** The next session, formatted on the server so server and browser text match. */
export interface HeroSessionCard {
  href: string;
  day: string;
  title: string;
  time: string;
  duration: string;
  venue: string;
  demo: boolean;
  media: MediaAsset;
}

/** The hero stays pinned while the page slides over it, so focus must bring it back. */
function revealOnFocus(event: FocusEvent<HTMLElement>) {
  if (window.scrollY > 0 && event.target.matches(':focus-visible')) window.scrollTo({ top: 0 });
}

const onScroll = (notify: () => void) => {
  window.addEventListener('scroll', notify, { passive: true });
  return () => window.removeEventListener('scroll', notify);
};

/** Past its own height the hero is off screen, or hidden under the next section when pinned. */
const isCovered = () => {
  const frame = document.querySelector<HTMLElement>('[data-hero-media]');
  return frame !== null && window.scrollY >= frame.offsetHeight;
};

/**
 * Template hero. On load the picture settles from 1.2 scale, guide lines draw, text
 * rises from a blur and the card lifts into place. On scroll the hero stays put, the
 * picture drifts and the next section covers it.
 */
export function HeroSection({ hero, session }: { hero: HeroContent; session: HeroSessionCard | null }) {
  const [paused, setPaused] = useState(false);
  const covered = useSyncExternalStore(onScroll, isCovered, () => false);
  const picture = session?.media ?? hero.media;
  const moving = Boolean(hero.media.video || picture.video);
  const rise = (index: number) => ({ '--order': index }) as CSSProperties;

  return (
    <ScrollScene mode="page" className={styles.hero} tone="dark" onFocus={revealOnFocus}>
      <div className={styles.media} data-hero-media>
        <div className={styles.parallax}>
          <div className={styles.zoom}>
            <BackgroundVideo media={hero.media} paused={paused || covered} priority />
          </div>
        </div>
      </div>
      <div className={styles.shade} />
      <div className={styles.lines} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Container className={styles.content}>
        <div className={styles.copy}>
          {hero.eyebrow && (
            <p className={styles.eyebrow} style={rise(0)}>
              {hero.eyebrow}
            </p>
          )}
          <h1 style={rise(1)}>
            <TitleText copy={hero} />
          </h1>
          {hero.body && (
            <p className={styles.body} style={rise(2)}>
              {hero.body}
            </p>
          )}
          <div className={styles.actions} style={rise(3)}>
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
          </div>
        </div>

        <aside className={styles.card} data-panel aria-label={session ? 'Next session' : 'Featured picture'}>
          <div className={styles.cardMedia}>
            <BackgroundVideo media={picture} paused={paused || covered} priority sizes="(max-width: 767px) 100vw, 22rem" />
            {moving && (
              <CircleButton
                className={styles.pause}
                size="sm"
                tone="cream"
                icon={paused ? 'play' : 'pause'}
                label="Pause background motion"
                aria-pressed={paused}
                onClick={() => setPaused((value) => !value)}
              />
            )}
          </div>
          {session && (
            <div className={styles.cardBody}>
              <p className={styles.day}>{session.day}</p>
              <p className={styles.sessionTitle}>
                <Link href={session.href} className={styles.sessionLink}>
                  {session.title}
                </Link>
              </p>
              <ul role="list" className={styles.meta}>
                <li>
                  <Icon name="clock" size={16} />
                  {session.time}
                </li>
                <li>
                  <Icon name="calendar" size={16} />
                  {session.duration}
                </li>
                <li>
                  <Icon name="pin" size={16} />
                  {session.venue}
                </li>
              </ul>
              <Badge variant="soft">{session.demo ? 'Sample session' : 'Next session'}</Badge>
            </div>
          )}
        </aside>
      </Container>
    </ScrollScene>
  );
}
