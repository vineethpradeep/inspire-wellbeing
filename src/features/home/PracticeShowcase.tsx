'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { MediaAsset } from '@/types/content.types';
import { cn } from '@/utils/cn';
import styles from './Home.module.css';

/**
 * Template practice list: pointing at or focusing a row slides its picture in from the
 * direction of travel. Returns the picture and the list as two grid columns.
 */
export function PracticeShowcase({ points, pictures, children }: {
  points: string[];
  pictures: MediaAsset[];
  children: React.ReactNode;
}) {
  const [state, setState] = useState<{ active: number; previous: number | null }>({ active: 0, previous: null });
  const show = (index: number) => setState((s) => (s.active === index ? s : { active: index, previous: s.active }));
  const picture = (index: number) => pictures[index % pictures.length];
  const current = picture(state.active);
  const previous = state.previous === null ? undefined : picture(state.previous);
  const down = state.previous !== null && state.active > state.previous;

  const frame = (media: MediaAsset) => (
    <Image src={media.src} alt={media.alt} fill sizes="(max-width: 991px) 100vw, 50vw" unoptimized={media.src.endsWith('.svg')} />
  );

  return (
    <>
      <div className={styles.showcase}>
        {previous && <div aria-hidden="true">{frame(previous)}</div>}
        {current && (
          <div key={state.active} className={cn(state.previous !== null && (down ? styles.slideDown : styles.slideUp))}>
            {frame(current)}
          </div>
        )}
      </div>
      <div className={styles.checkColumn}>
        <ul role="list">
          {points.map((point, index) => (
            <li key={point}>
              <button
                type="button"
                className={styles.check}
                aria-pressed={index === state.active}
                onPointerEnter={() => show(index)}
                onFocus={() => show(index)}
                onClick={() => show(index)}
              >
                <Icon name="check" size={20} />
                {point}
              </button>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </>
  );
}
