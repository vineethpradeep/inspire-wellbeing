import { InfoTable } from '@/components/common/InfoTable';
import { MediaFrame } from '@/components/common/MediaFrame';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import type { Workshop } from '@/types/content.types';
import styles from './Workshops.module.css';

/** The template's event rows: picture, numbered title, summary and fact table. */
export function WorkshopList({ items }: { items: Workshop[] }) {
  return (
    <Section>
      <Container>
        <ul role="list" className={styles.events}>
          {items.map((workshop, index) => (
            <Reveal as="li" key={workshop.id}>
              <article className={styles.event}>
                <div className={styles.picture} data-zoom>
                  <MediaFrame media={workshop.media} ratio="square" eager={index === 0} decorative sizes="(max-width: 991px) 100vw, 50vw" />
                </div>
                <div className={styles.text}>
                  <p className={styles.index}>{`// Workshop ${String(index + 1).padStart(2, '0')}`}</p>
                  <h2>{workshop.title}</h2>
                  <p>{workshop.summary}</p>
                  <InfoTable
                    rows={[
                      ['Practices :', workshop.modalities.join(', ')],
                      ['Dates :', 'Shown in the booking calendar'],
                      ['Price :', 'On request'],
                    ]}
                  />
                  <div className={styles.actions}>
                    <Button href={ROUTES.timetable}>
                      Find dates<span className="sr-only">: {workshop.title}</span>
                    </Button>
                    <Button href={ROUTES.service(workshop.serviceSlug)} variant="outline">
                      Learn more<span className="sr-only">: {workshop.title}</span>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
