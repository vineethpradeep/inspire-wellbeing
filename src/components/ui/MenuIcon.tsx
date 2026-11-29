import { cn } from '@/utils/cn';
import styles from './MenuIcon.module.css';

/** Template menu glyph: three bars, the last one short, turning into a cross. */
export function MenuIcon({ open = false, closing = false }: { open?: boolean; closing?: boolean }) {
  return (
    <span className={cn(styles.icon, open && styles.open, closing && styles.closing)} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}
