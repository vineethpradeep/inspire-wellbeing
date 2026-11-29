import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Section.module.css';

interface SectionProps {
  children: ReactNode;
  tone?: 'page' | 'cream' | 'white' | 'dark';
  /** Remove vertical padding on one side when adjoining a related section. */
  flush?: 'top' | 'bottom';
  id?: string;
  labelledBy?: string;
  className?: string;
}

export function Section({ children, tone = 'page', flush, id, labelledBy, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone}
      className={cn(styles.section, flush && styles[flush], className)}
    >
      {children}
    </section>
  );
}
