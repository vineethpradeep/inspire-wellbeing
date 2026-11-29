import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import styles from './Heading.module.css';

interface HeadingProps {
  level: 1 | 2 | 3 | 4;
  /** Visual size, independent of the semantic level. */
  size?: 'xl' | 'lg' | 'md';
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Heading({ level, size = 'md', children, className, id }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} className={cn(styles[size], className)}>
      {children}
    </Tag>
  );
}
