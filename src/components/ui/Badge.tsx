import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Badge.module.css';

export function Badge({ children, variant = 'soft' }: { children: ReactNode; variant?: 'soft' | 'solid' | 'outline' }) {
  return <span className={cn(styles.badge, styles[variant])}>{children}</span>;
}
