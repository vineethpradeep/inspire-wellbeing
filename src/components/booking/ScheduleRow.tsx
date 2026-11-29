import { MediaFrame } from '@/components/common/MediaFrame';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/constants/routes';
import type { BookingSession } from '@/types/booking.types';
import { durationMinutes, formatDay, formatTime } from '@/utils/date';
import { AvailabilityBadge } from './AvailabilityBadge';
import { sessionMedia } from './session-media';
import styles from './ScheduleRow.module.css';

/** The template's schedule row: large time, information chips, text and pictures. */
export function ScheduleRow({ session, demo }: { session: BookingSession; demo: boolean }) {
  const { main, detail } = sessionMedia(session);
  return (
    <article className={styles.row}>
      <div className={styles.text}>
        <p className={styles.time}>
          <time dateTime={session.startsAt}>{formatTime(session.startsAt)}</time>
        </p>
        <ul role="list" className={styles.chips}>
          <li>
            <Icon name="calendar" size={16} />
            {formatDay(session.startsAt)}
          </li>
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
        </ul>
        <h3 className={styles.title}>{session.title}</h3>
        <p>{session.description}</p>
        <div className={styles.actions}>
          <Button href={ROUTES.session(session.id)}>
            View session<span className="sr-only">: {session.title}, {formatDay(session.startsAt)}</span>
          </Button>
          <AvailabilityBadge availability={session.availability} />
          {demo && <span className={styles.demo}>Sample</span>}
        </div>
      </div>
      <div className={styles.pictures} aria-hidden="true" data-wipe>
        {/* Sizes allow for landscape photographs being cropped to these taller frames. */}
        {detail && <MediaFrame media={detail} ratio="fill" decorative sizes="(max-width: 991px) 100vw, 30vw" className={styles.narrow} />}
        <MediaFrame media={main} ratio="fill" decorative sizes="(max-width: 991px) 70vw, 35vw" className={styles.wide} />
      </div>
    </article>
  );
}
