import type { ReactNode } from 'react';
import styles from './States.module.css';

export function LoadingState({ label = 'Loading' }: { label?: string }) {
  return (
    <div className={styles.state} role="status">
      <span className={styles.pulse} aria-hidden="true" />
      <p>{label}…</p>
    </div>
  );
}

interface MessageStateProps {
  title: string;
  body: string;
  actions?: ReactNode;
  /** Heading level to fit the surrounding page outline. */
  level?: 1 | 2 | 3;
}

export function EmptyState({ title, body, actions, level = 3 }: MessageStateProps) {
  const Tag = `h${level}` as const;
  return (
    <div className={styles.state}>
      <Tag className={styles.title}>{title}</Tag>
      <p className={styles.body}>{body}</p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}

export function ErrorState({ title, body, actions, level = 3 }: MessageStateProps) {
  const Tag = `h${level}` as const;
  return (
    <div className={styles.state} role="alert">
      <Tag className={styles.title}>{title}</Tag>
      <p className={styles.body}>{body}</p>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
