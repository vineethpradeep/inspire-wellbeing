import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { IconName } from '@/types/content.types';
import styles from './Notice.module.css';

/** Plain-language flag for demonstration data, drafts and details awaiting confirmation. */
export function Notice({ title, children, icon = 'spark' }: { title: string; children: ReactNode; icon?: IconName }) {
  return (
    <aside className={styles.notice} data-panel>
      <Icon name={icon} className={styles.icon} />
      <div>
        <p className={styles.title}>{title}</p>
        <div className={styles.body}>{children}</div>
      </div>
    </aside>
  );
}
