import Image from 'next/image';
import type { MediaAsset } from '@/types/content.types';
import { cn } from '@/utils/cn';
import styles from './MediaFrame.module.css';

interface MediaFrameProps {
  media: MediaAsset;
  ratio?: 'portrait' | 'landscape' | 'square' | 'wide' | 'card' | 'fill';
  /** Template silhouettes: 8px corners, 16px corners, capsule or circle. */
  shape?: 'soft' | 'rounded' | 'capsule' | 'circle';
  /** Use for the first large image on a page. */
  eager?: boolean;
  /** Hide from assistive technology when the image repeats adjacent text. */
  decorative?: boolean;
  sizes?: string;
  className?: string;
}

/** Fixed aspect ratio prevents layout shift. The silhouette is independent of the picture. */
export function MediaFrame({ media, ratio = 'portrait', shape = 'soft', eager, decorative, sizes = '(max-width: 767px) 100vw, 33vw', className }: MediaFrameProps) {
  return (
    <div className={cn(styles.frame, styles[shape], styles[ratio], className)}>
      <Image
        className={styles.image}
        src={media.src}
        alt={decorative ? '' : media.alt}
        fill
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        style={media.position ? { objectPosition: media.position } : undefined}
        // Vector artwork needs no resizing; photographs are optimised by Next.js.
        unoptimized={media.src.endsWith('.svg')}
      />
    </div>
  );
}
