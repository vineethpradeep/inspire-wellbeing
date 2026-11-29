'use client';

import detail from '@/components/business/DetailLayout.module.css';
import { InfoTable } from '@/components/common/InfoTable';
import { MediaFrame } from '@/components/common/MediaFrame';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useAvailability } from '@/hooks/useAvailability';
import type { BookingResult, BookingSession } from '@/types/booking.types';
import { durationMinutes, formatDay, formatTime } from '@/utils/date';
import { AvailabilityBadge } from './AvailabilityBadge';
import { BookingButton } from './BookingButton';
import { BookingError } from './BookingError';
import { BookingSkeleton } from './BookingSkeleton';
import { DemoNotice } from './DemoNotice';
import { sessionMedia } from './session-media';
import styles from './SessionDetails.module.css';

export function SessionDetails({ id, initial }: { id: string; initial: BookingResult<BookingSession> }) {
  const { state, retry } = useAvailability(id, initial);

  if (state.status === 'loading') {
    return (
      <Container className={detail.detail}>
        <BookingSkeleton count={2} label="Loading the session" />
      </Container>
    );
  }
  if (state.status === 'error') {
    return (
      <Container className={detail.detail}>
        <BookingError level={1} message={state.message} fallbackUrl={state.fallbackUrl} onRetry={retry} />
      </Container>
    );
  }

  const session = state.data;
  return (
    <article className={detail.detail}>
      <Container>
        <header className={detail.head}>
          {session.category && <p className={detail.index}>{`// ${session.category}`}</p>}
          <h1>{session.title}</h1>
          <p>{formatDay(session.startsAt)}</p>
        </header>
        <MediaFrame media={sessionMedia(session).main} ratio="wide" eager decorative sizes="100vw" className={detail.picture} />
        <div className={detail.grid}>
          <div className={detail.side}>
            <h2 className="sr-only">Booking summary</h2>
            <InfoTable
              rows={[
                ['Date :', formatDay(session.startsAt)],
                ['Time :', `${formatTime(session.startsAt)} to ${formatTime(session.endsAt)} (UK time)`],
                ['Length :', `${durationMinutes(session.startsAt, session.endsAt)} minutes`],
                ['Location :', session.venue ?? 'Shown on TeamUp'],
                ['Price :', state.demo ? 'Not shown in the demonstration' : 'Shown on TeamUp before you confirm'],
              ]}
            />
            <div aria-live="polite">
              <AvailabilityBadge availability={session.availability} />
            </div>
            <BookingButton action={session.action} subject={session.title} block />
            <p className={styles.note}>
              Sign-in, payment, confirmation and cancellations are handled by TeamUp. You do not need a separate account for
              this website.
            </p>
          </div>
          <div className={detail.main}>
            {state.demo && <DemoNotice />}
            <h2>Session overview</h2>
            {session.description && <p>{session.description}</p>}
            {session.instructors.length > 0 && (
              <div className={detail.block}>
                <h3>Facilitator</h3>
                <ul role="list">
                  {session.instructors.map((person) => (
                    <li key={person.id} className={styles.person}>
                      <h4>{person.name}</h4>
                      {person.bio && <p>{person.bio}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className={styles.actions}>
              <Button href={ROUTES.timetable} variant="outline">
                Back to the calendar
              </Button>
              <Button variant="outline" onClick={retry}>
                Check availability again
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
