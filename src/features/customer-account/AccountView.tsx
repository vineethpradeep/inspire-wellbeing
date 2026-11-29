import Image from 'next/image';
import { Notice } from '@/components/common/Notice';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { TitleText } from '@/components/ui/SectionHeading';
import { readIntegrationsConfig } from '@/config/integrations.config';
import { ROUTES } from '@/constants/routes';
import { media } from '@/data/mock/media.data';
import type { SectionCopy } from '@/types/content.types';
import styles from './Account.module.css';

const AREAS = [
  { title: 'Sign in or register', body: 'Use your existing TeamUp account. New customers register on TeamUp.' },
  { title: 'Your bookings', body: 'See upcoming sessions and booking history, and cancel where the rules allow.' },
  { title: 'Memberships and passes', body: 'View your plans and payment details, held securely by TeamUp.' },
];

/**
 * Account navigation in the template's sign-in style. This website holds no customer
 * accounts of its own and has no password field.
 */
export function AccountView({ copy }: { copy: SectionCopy }) {
  const site = readIntegrationsConfig().teamup.customerSiteUrl;

  return (
    <section className={styles.page} data-tone="dark">
      <Image className={styles.media} src={media.footer.src} alt="" fill sizes="100vw" loading="eager" unoptimized={media.footer.src.endsWith('.svg')} />
      <div className={styles.shade} />
      <Container className={styles.content}>
        <Icon name="lock" size={64} />
        <h1>
          <TitleText copy={copy} />
        </h1>
        <p className={styles.lead}>{copy.body}</p>
        {!site && (
          <Notice title="Account links are not connected yet" icon="people">
            <p>The TeamUp Customer Site address has not been configured, so these links are switched off.</p>
          </Notice>
        )}
        <ul role="list" className={styles.areas}>
          {AREAS.map((area) => (
            <li key={area.title} className={styles.area} data-panel>
              <h2 className={styles.title}>{area.title}</h2>
              <p>{area.body}</p>
              {site ? (
                <Button href={site} external>
                  Open TeamUp<span className="sr-only">: {area.title}</span>
                </Button>
              ) : (
                <Button disabled>
                  Not connected<span className="sr-only">: {area.title}</span>
                </Button>
              )}
            </li>
          ))}
        </ul>
        <Button href={ROUTES.timetable} variant="light">
          Go to the booking calendar
        </Button>
      </Container>
    </section>
  );
}
