import type { CSSProperties } from 'react';
import { cn } from '@/utils/cn';
import styles from './Artwork.module.css';

const RADII = [28, 52, 78, 104, 130];

/**
 * Original concentric rings suggesting a struck instrument. They breathe once when
 * shown and rest still for visitors who prefer reduced motion.
 */
export function SoundRings({ className, breathe = true }: { className?: string; breathe?: boolean }) {
  return (
    <svg className={cn(styles.art, breathe && styles.breathe, className)} viewBox="0 0 264 264" fill="none" aria-hidden="true" focusable="false">
      {RADII.map((radius, index) => (
        <circle key={radius} cx="132" cy="132" r={radius} stroke="currentColor" strokeWidth="1" style={{ '--ring': index } as CSSProperties} />
      ))}
    </svg>
  );
}
