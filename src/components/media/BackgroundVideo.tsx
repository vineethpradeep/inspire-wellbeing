'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { MediaAsset } from '@/types/content.types';
import { cn } from '@/utils/cn';
import styles from './BackgroundVideo.module.css';

const REDUCED = '(prefers-reduced-motion: reduce)';

const subscribe = (notify: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
};

/** Video is skipped for reduced motion and when the visitor asks to save data. */
const videoAllowed = () =>
  !window.matchMedia(REDUCED).matches && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

/**
 * Fills its parent with a picture and, when the asset has footage, a muted looping
 * video over it. The picture is the poster and the fallback. Footage is fetched and
 * played only while it is near the screen.
 */
export function BackgroundVideo({ media, paused = false, priority, sizes = '100vw', alt = '' }: {
  media: MediaAsset;
  paused?: boolean;
  priority?: boolean;
  sizes?: string;
  /** Leave empty when the picture is purely decorative. */
  alt?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const allowed = useSyncExternalStore(subscribe, videoAllowed, () => false);
  const footage = allowed ? media.video : undefined;
  const [near, setNear] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setNear(Boolean(entry?.isIntersecting)), { rootMargin: '200px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [footage]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (paused || !near) element.pause();
    // A browser may refuse to autoplay; the poster then stays in view.
    else void element.play()?.catch(() => undefined);
  }, [paused, near, footage]);

  return (
    <>
      <Image
        className={styles.fill}
        src={media.src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        unoptimized={media.src.endsWith('.svg')}
      />
      {footage && (
        <video
          ref={video}
          className={cn(styles.fill, styles.video)}
          data-started={started}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setStarted(true)}
        >
          {footage.webm && <source src={footage.webm} type="video/webm" />}
          <source src={footage.mp4} type="video/mp4" />
        </video>
      )}
    </>
  );
}
