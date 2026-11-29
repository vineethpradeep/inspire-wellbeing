import { BookingCalendar } from '@/components/booking/BookingCalendar';
import { BookingError } from '@/components/booking/BookingError';
import { BookingWidget } from '@/components/booking/BookingWidget';
import { Container } from '@/components/layout/Container';
import { queryBooking } from '@/services/booking/booking.queries';
import { monthRange } from '@/utils/calendar';
import { addMonths, dateKey, monthKey } from '@/utils/date';
import styles from '@/features/booking/Booking.module.css';

const loadMonth = (month: string) => queryBooking((provider) => provider.getSessions(monthRange(month)));

/** This month, or the next one once nothing is left to book in this one. */
async function openingMonth() {
  const now = new Date();
  const today = dateKey(now);
  const current = monthKey(today);
  const result = await loadMonth(current);
  const finished = result.ok && !result.data.some((session) => Date.parse(session.startsAt) > now.getTime());
  if (!finished) return { today, month: current, initial: result };
  const next = addMonths(current, 1);
  return { today, month: next, initial: await loadMonth(next) };
}

/** Shows the native calendar or the official widget, depending on the provider. */
export async function TimetableView() {
  const mode = await queryBooking(async (provider) => ({
    schedule: provider.capabilities.schedule,
    widget: provider.capabilities.schedule === 'widget' ? provider.getWidget() : null,
  }));

  if (!mode.ok) {
    return (
      <Container className={styles.page}>
        <BookingError message={mode.error.message} fallbackUrl={mode.error.fallbackUrl} />
      </Container>
    );
  }

  if (mode.data.widget) {
    return (
      <Container className={styles.page}>
        <BookingWidget widget={mode.data.widget} />
      </Container>
    );
  }

  return (
    <Container className={styles.page}>
      <BookingCalendar {...await openingMonth()} />
    </Container>
  );
}
