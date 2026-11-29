import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import styles from './Logo.module.css';

/** Temporary wordmark. Replace the mark with the official logo once supplied by the owner. */
export function Logo({ name }: { name: string }) {
  return (
    <Link href={ROUTES.home} className={styles.logo}>
      <Icon name="lotus" size={34} className={styles.mark} />
      <span className={styles.name}>{name}</span>
    </Link>
  );
}
