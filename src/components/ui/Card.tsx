import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  as?: ElementType;
  variant?: 'panel' | 'framed' | 'outline';
  interactive?: boolean;
  className?: string;
}

/** Base container. "framed" is the template's photo-print card. */
export function Card({ children, as: Tag = 'div', variant = 'panel', interactive, className }: CardProps) {
  return (
    <Tag data-panel={variant !== 'outline' || undefined} className={cn(styles.card, styles[variant], interactive && styles.interactive, className)}>
      {children}
    </Tag>
  );
}
