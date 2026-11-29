import type { ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Container.module.css';

/** Content wrapper that applies the shared width and gutters. */
export function Container({ children, as: Tag = 'div', width = 'wide', className }: {
  children: ReactNode;
  as?: ElementType;
  width?: 'wide' | 'narrow';
  className?: string;
}) {
  return <Tag className={cn(styles.container, width === 'narrow' && styles.narrow, className)}>{children}</Tag>;
}
