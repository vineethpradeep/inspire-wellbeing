import { CheckList } from '@/components/common/CheckList';
import { Reveal } from '@/components/motion/Reveal';
import styles from './Community.module.css';

export function MembershipPoints({ points, note }: { points: string[]; note: string }) {
  return (
    <Reveal>
      <CheckList items={points} />
      <p className={styles.note}>{note}</p>
    </Reveal>
  );
}
