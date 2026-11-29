import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import type { BookingSession } from '@/types/booking.types';
import { durationMinutes, formatDay, formatTime } from '@/utils/date';
import { AvailabilityBadge } from './AvailabilityBadge';
import styles from './BookingCalendar.module.css';

/** One session in the calendar's agenda: large time, details and a link onward. */
export function AgendaItem({ session, level = 4 }: { session: BookingSession; level?: 3 | 4 }) {
  const Title = `h${level}` as const;
  return (
    <article className={styles.item} data-status={session.availability.status}>
      <p className={styles.time}>
        <time dateTime={session.startsAt}>{formatTime(session.startsAt)}</time>
        <span className={styles.until}>
          to <time dateTime={session.endsAt}>{formatTime(session.endsAt)}</time>
        </span>
      </p>
      <div className={styles.details}>
        <Title className={styles.itemTitle}>{session.title}</Title>
        <ul role="list" className={styles.chips}>
          <li>
            <Icon name="clock" size={16} />
            {durationMinutes(session.startsAt, session.endsAt)} minutes
          </li>
          {session.venue && (
            <li>
              <Icon name="pin" size={16} />
              {session.venue}
            </li>
          )}
          {session.category && (
            <li>
              <Icon name="lotus" size={16} />
              {session.category}
            </li>
          )}
        </ul>
        <AvailabilityBadge availability={session.availability} />
      </div>
      <div className={styles.itemAction}>
        <Button href={ROUTES.session(session.id)}>
          View session
          <span className="sr-only">
            : {session.title}, {formatDay(session.startsAt)} at {formatTime(session.startsAt)}
          </span>
        </Button>
      </div>
    </article>
  );
}
