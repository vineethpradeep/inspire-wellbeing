'use client';

import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { staggerDelay } from '@/utils/motion';
import { useInView } from './useInView';

/**
 * "up" and "fade": rise from a blur (reverses on desktop). "image": picture fade up.
 * "flip": card turns into place. "zoom": schedule row grows while its pictures wipe in.
 */
export type RevealVariant = 'up' | 'fade' | 'image' | 'flip' | 'zoom';

export interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  variant?: RevealVariant;
  /** Position within a group; each step adds a stagger delay. */
  index?: number;
  className?: string;
}

export function Reveal({ children, as: Tag = 'div', variant = 'up', index = 0, className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, variant === 'up' || variant === 'fade');
  const style = index ? ({ '--reveal-delay': `${staggerDelay(index)}ms` } as CSSProperties) : undefined;

  return (
    <Tag ref={ref} className={className} data-reveal={variant} data-visible={visible} style={style}>
      {children}
    </Tag>
  );
}
