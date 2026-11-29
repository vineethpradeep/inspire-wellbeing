import type { ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import type { SectionCopy } from '@/types/content.types';
import { cn } from '@/utils/cn';
import { Heading } from './Heading';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  copy: SectionCopy;
  align?: 'start' | 'center' | 'split';
  level?: 1 | 2;
  size?: 'xl' | 'lg';
  id?: string;
  /** Buttons or links shown with the introduction. */
  actions?: ReactNode;
}

/** Title text with its italic accent, shared by every large heading. */
export function TitleText({ copy }: { copy: SectionCopy }) {
  return (
    <>
      {copy.title}
      {copy.titleAccent && (
        <>
          {' '}
          <em>{copy.titleAccent}</em>
        </>
      )}
      {copy.titleEnd && ` ${copy.titleEnd}`}
    </>
  );
}

export function SectionHeading({ copy, align = 'start', level = 2, size = 'xl', id, actions }: SectionHeadingProps) {
  return (
    <div className={cn(styles.root, styles[align])}>
      <Reveal className={styles.titles}>
        {copy.eyebrow && <p className={styles.eyebrow}>{copy.eyebrow}</p>}
        <Heading level={level} size={size} id={id}>
          <TitleText copy={copy} />
        </Heading>
      </Reveal>
      {(copy.body || actions) && (
        <Reveal className={styles.aside} index={1}>
          {copy.body && <p className={styles.body}>{copy.body}</p>}
          {actions && <div className={styles.actions}>{actions}</div>}
        </Reveal>
      )}
    </div>
  );
}
