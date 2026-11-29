import type { ReactNode } from 'react';
import styles from './InfoTable.module.css';

/** The template's detail table: serif term, value to the right, dashed rules. */
export function InfoTable({ rows }: { rows: Array<[string, ReactNode]> }) {
  return (
    <dl className={styles.table}>
      {rows.map(([term, value]) => (
        <div key={term} className={styles.row}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
