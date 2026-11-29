'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BackgroundVideo } from '@/components/media/BackgroundVideo';
import { ScrollScene } from '@/components/motion/ScrollScene';
import { CircleButton } from '@/components/ui/CircleButton';
import { Icon } from '@/components/ui/Icon';
import type { Link as BandLink, MediaAsset } from '@/types/content.types';
import styles from './Home.module.css';

/**
 * Template video band: the picture widens into a pill while its contents drift.
 * Footage plays when the asset has some; until then the link and picture stand alone.
 */
export function MediaBand({ media, link }: { media: MediaAsset; link: BandLink }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.bandSection}>
      <ScrollScene mode="expand" as="div" className={styles.band}>
        <div className={styles.bandFrame}>
          <div className={styles.bandMedia}>
            <BackgroundVideo media={media} alt={media.alt} paused={paused} />
          </div>
          {media.video && (
            <CircleButton
              className={styles.bandPause}
              tone="cream"
              icon={paused ? 'play' : 'pause'}
              label="Pause background motion"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            />
          )}
          <Link href={link.href} className={styles.bandLink}>
            <Icon name="arrow-up-right" size={18} />
            {link.label}
          </Link>
        </div>
      </ScrollScene>
    </div>
  );
}
