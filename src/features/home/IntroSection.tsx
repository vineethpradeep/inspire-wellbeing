import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import type { HomeContent } from '@/services/content/content.service';
import styles from './Home.module.css';

/** The template's centred statement with a glowing dot and an underlined link. */
export function IntroSection({ intro }: { intro: HomeContent['introduction'] }) {
  return (
    <Reveal className={styles.statement}>
      <span className={styles.glow} aria-hidden="true" />
      <h2 className={styles.statementTitle}>
        {intro.title} <em>{intro.titleAccent}</em>
      </h2>
      <p>
        {intro.body}{' '}
        <Link href={intro.link.href} className={styles.textLink}>
          {intro.link.label}
        </Link>
      </p>
    </Reveal>
  );
}
