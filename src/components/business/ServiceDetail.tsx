import { CheckList } from '@/components/common/CheckList';
import { InfoTable } from '@/components/common/InfoTable';
import { MediaFrame } from '@/components/common/MediaFrame';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import type { Service } from '@/types/content.types';
import styles from './DetailLayout.module.css';

const AUDIENCE = { individuals: 'Individuals', organisations: 'Organisations' } as const;

/** Reusable service detail template: centred title, wide picture, facts and overview. */
export function ServiceDetail({ service, number }: { service: Service; number: number }) {
  const organisationOnly = !service.audience.includes('individuals');
  const enquiry = `${ROUTES.contact}?audience=${organisationOnly ? 'organisation' : 'individual'}#enquiry`;

  return (
    <article className={styles.detail}>
      <Container>
        <header className={styles.head}>
          <p className={styles.index}>{`// Service ${String(number).padStart(2, '0')}`}</p>
          <h1>{service.title}</h1>
          <p>{service.summary}</p>
        </header>
        <Reveal variant="image">
          <MediaFrame media={service.media} ratio="wide" eager sizes="100vw" className={styles.picture} />
        </Reveal>
        <div className={styles.grid}>
          <Reveal className={styles.side}>
            <InfoTable
              rows={[
                ['For :', service.audience.map((audience) => AUDIENCE[audience]).join(' and ')],
                ['Booking :', 'By enquiry or calendar'],
                ['Price :', 'On request'],
              ]}
            />
            <Button href={enquiry} block>
              Make an enquiry
            </Button>
            <Button href={ROUTES.timetable} variant="outline" block>
              Open the booking calendar
            </Button>
          </Reveal>
          <div className={styles.main}>
            <Reveal>
              <h2>Service overview</h2>
            </Reveal>
            {service.description.map((paragraph) => (
              <Reveal as="p" key={paragraph}>
                {paragraph}
              </Reveal>
            ))}
            <Reveal className={styles.block}>
              <h3>What is included</h3>
              <CheckList items={service.highlights} />
            </Reveal>
          </div>
        </div>
      </Container>
    </article>
  );
}
