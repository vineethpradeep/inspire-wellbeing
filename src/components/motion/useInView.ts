'use client';

import { useEffect, useState, type RefObject } from 'react';
import { MOTION } from '@/constants/motion';

/**
 * true once the element enters the viewport. With "reversible", on desktop it becomes
 * false again when the visitor scrolls back up past it.
 */
export function useInView(ref: RefObject<Element | null>, reversible = false): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        // Also reveal content that was skipped past, for example after an anchor jump.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setInView(true);
          if (!reversible || !window.matchMedia?.(MOTION.desktopQuery).matches) observer.disconnect();
        } else if (reversible) {
          setInView(false);
        }
      },
      { threshold: MOTION.revealThreshold, rootMargin: MOTION.revealRootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, reversible]);

  return inView;
}
