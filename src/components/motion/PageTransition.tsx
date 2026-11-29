import type { ReactNode } from 'react';
import styles from './PageTransition.module.css';

/** Soft blur-in on every route change (rendered from app/template.tsx). */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className={styles.page}>{children}</div>;
}
