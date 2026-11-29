'use client';

import { useState, type ReactNode } from 'react';
import { CircleButton } from '@/components/ui/CircleButton';
import { Icon } from '@/components/ui/Icon';
import styles from './Marquee.module.css';

/**
 * Continuous horizontal strip. The moving copy is decorative; a pause control is
 * provided because it runs for longer than five seconds (WCAG 2.2.2).
 */
export function Marquee({ children, label }: { children: ReactNode; label: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.root} data-paused={paused}>
      <p className={styles.label}>
        <Icon name="star" size={14} />
        {label}
      </p>
      <div className={styles.viewport} aria-hidden="true">
        <div className={styles.track}>
          <div className={styles.set}>{children}</div>
          <div className={styles.set}>{children}</div>
        </div>
      </div>
      <CircleButton
        className={styles.toggle}
        icon={paused ? 'play' : 'pause'}
        label="Pause the moving strip"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      />
    </div>
  );
}
