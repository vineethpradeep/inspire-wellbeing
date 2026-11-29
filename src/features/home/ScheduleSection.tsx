import { BookingError } from '@/components/booking/BookingError';
import { ScheduleRow } from '@/components/booking/ScheduleRow';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EmptyState } from '@/components/ui/States';
import { ROUTES } from '@/constants/routes';
import type { BookingResult, BookingSession } from '@/types/booking.types';
import type { SectionCopy } from '@/types/content.types';
import styles from './Home.module.css';

/** Upcoming sessions from whichever booking provider is configured. */
export function ScheduleSection({ copy, result }: { copy: SectionCopy; result: BookingResult<BookingSession[]> }) {
  const demo = result.ok && result.demo;
  const body = demo ? 'The sessions below are demonstration data, not real availability.' : copy.body;

  return (
    <Section>
      <Container>
        <SectionHeading
          copy={{ ...copy, body }}
          align="split"
          actions={
            <>
              <Button href={ROUTES.timetable}>Booking calendar</Button>
              <Button href={ROUTES.workshops} variant="outline">
                About our workshops
              </Button>
            </>
          }
        />
        {!result.ok ? (
          <BookingError message={result.error.message} fallbackUrl={result.error.fallbackUrl} level={3} />
        ) : result.data.length === 0 ? (
          <EmptyState
            title="See the calendar for dates"
            body="Open the booking calendar to view and book upcoming sessions."
            actions={<Button href={ROUTES.timetable}>Open the calendar</Button>}
          />
        ) : (
          <ul role="list" className={styles.schedule}>
            {result.data.map((session) => (
              <Reveal as="li" key={session.id} variant="zoom">
                <ScheduleRow session={session} demo={result.demo} />
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}
