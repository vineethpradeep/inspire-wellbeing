'use client';

import { useEffect, useRef, type CSSProperties, type FocusEventHandler, type ReactNode } from 'react';
import { MOTION } from '@/constants/motion';
import { approach } from '@/utils/motion';

/**
 * "pin": progress runs while a tall section scrolls past a sticky child.
 * "pass": progress runs while the element crosses the viewport (parallax).
 * "enter": runs while the element's top travels from 90% to 40% of the viewport.
 * "rise": runs while the element's top travels from 90% to 60% of the viewport.
 * "expand": runs while the element's top travels from 82% to 27% of the viewport.
 * "page": progress through the whole page (hero parallax).
 */
export type SceneMode = 'pin' | 'pass' | 'enter' | 'rise' | 'expand' | 'page';

interface ScrollSceneProps {
  children: ReactNode;
  className?: string;
  mode?: SceneMode;
  labelledBy?: string;
  as?: 'section' | 'div';
  tone?: 'page' | 'cream' | 'dark';
  style?: CSSProperties;
  onFocus?: FocusEventHandler<HTMLElement>;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function sceneProgress(mode: SceneMode, top: number, height: number, viewport: number): number {
  if (mode === 'pass') return clamp((viewport - top) / (viewport + height));
  if (mode === 'enter') return clamp((viewport * 0.9 - top) / (viewport * 0.5));
  if (mode === 'rise') return clamp((viewport * 0.9 - top) / (viewport * 0.3));
  if (mode === 'expand') return clamp((viewport * 0.82 - top) / (viewport * 0.55));
  const distance = height - viewport;
  return distance > 0 ? clamp(-top / distance) : 0;
}

/**
 * Writes scroll progress (0 to 1) to the --progress custom property without
 * re-rendering. Like the template's "scrub: 1", the written value eases towards the
 * scroll position, in both directions. Does nothing for visitors who prefer reduced motion, so CSS must
 * present a complete static layout unless [data-animated] is set.
 */
export function ScrollScene({ children, className, mode = 'pin', labelledBy, as: Tag = 'section', tone, style, onFocus }: ScrollSceneProps) {
  const ref = useRef<HTMLElement & HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let active = false;
    let current = -1;
    let target = 0;
    let last = 0;

    const measure = () => {
      if (mode === 'page') {
        const distance = document.documentElement.scrollHeight - window.innerHeight;
        return distance > 0 ? clamp(window.scrollY / distance) : 0;
      }
      const rect = element.getBoundingClientRect();
      return sceneProgress(mode, rect.top, rect.height, window.innerHeight);
    };
    const tick = (time: number) => {
      // The first reading is applied at once, so nothing animates on load.
      current = current < 0 ? target : approach(current, target, last ? time - last : 16, MOTION.scrubTimeConstantMs);
      element.style.setProperty('--progress', current.toFixed(4));
      last = time;
      frame = current === target ? 0 : requestAnimationFrame(tick);
      if (!frame) last = 0;
    };
    const schedule = () => {
      target = measure();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (!active) return;
      active = false;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      delete element.dataset.animated;
      element.style.removeProperty('--progress');
    };
    const start = () => {
      if (active) return;
      active = true;
      element.dataset.animated = 'true';
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      current = -1;
      schedule();
    };
    const sync = () => (reduced.matches ? stop() : start());

    sync();
    reduced.addEventListener('change', sync);
    return () => {
      reduced.removeEventListener('change', sync);
      stop();
    };
  }, [mode]);

  return (
    <Tag ref={ref} className={className} aria-labelledby={labelledBy} data-tone={tone} style={style} onFocus={onFocus}>
      {children}
    </Tag>
  );
}
