import type { ReactNode } from 'react';
import { Container } from '@/components/layout/Container';
import styles from './StatusPage.module.css';

/** The template's full-screen status page, used for not found, error and offline. */
export function StatusPage({ code, title, body, actions }: { code?: string; title: string; body: string; actions: ReactNode }) {
  return (
    <section className={styles.page} data-tone="dark">
      <Container className={styles.body}>
        {code && (
          <p className={styles.code} aria-hidden="true">
            {code}
          </p>
        )}
        <h1 className={styles.title}>{title}</h1>
        <p>{body}</p>
        <div className={styles.actions}>{actions}</div>
      </Container>
    </section>
  );
}
