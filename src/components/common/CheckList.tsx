import { Icon } from '@/components/ui/Icon';
import styles from './CheckList.module.css';

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul role="list" className={styles.list}>
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={18} />
          {item}
        </li>
      ))}
    </ul>
  );
}
