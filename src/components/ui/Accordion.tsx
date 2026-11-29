import type { AccordionItem } from '@/types/content.types';
import styles from './Accordion.module.css';

/** Built on details/summary, so it works with a keyboard and without JavaScript. */
export function Accordion({ items, name }: { items: AccordionItem[]; name?: string }) {
  return (
    <div className={styles.root}>
      {items.map((item) => (
        <details key={item.id} className={styles.item} name={name}>
          <summary className={styles.summary}>
            <span>{item.title}</span>
            <span className={styles.marker} aria-hidden="true" />
          </summary>
          <p className={styles.body}>{item.body}</p>
        </details>
      ))}
    </div>
  );
}
