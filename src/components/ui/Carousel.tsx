'use client';

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { MOTION } from '@/constants/motion';
import { Icon } from './Icon';
import styles from './Carousel.module.css';

/** Scroll-snap carousel: swipe on touch, buttons or arrow keys otherwise. Never auto-plays. */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const element = track.current;
    if (!element) return;
    setEdges({
      start: element.scrollLeft <= 1,
      end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', measure);
    };
  }, [measure]);

  const move = (direction: 1 | -1) => {
    const element = track.current;
    element?.scrollBy({ left: direction * element.clientWidth * MOTION.carouselScrollRatio });
  };

  return (
    <div className={styles.root} role="region" aria-roledescription="carousel" aria-label={label}>
      <ul ref={track} className={styles.track} role="list" tabIndex={0}>
        {Children.map(children, (child) => (
          <li className={styles.slide}>{child}</li>
        ))}
      </ul>
      {!(edges.start && edges.end) && (
        <div className={styles.controls}>
          <button type="button" className={styles.control} onClick={() => move(-1)} disabled={edges.start} aria-label="Previous">
            <Icon name="arrow-left" />
          </button>
          <button type="button" className={styles.control} onClick={() => move(1)} disabled={edges.end} aria-label="Next">
            <Icon name="arrow-right" />
          </button>
        </div>
      )}
    </div>
  );
}
