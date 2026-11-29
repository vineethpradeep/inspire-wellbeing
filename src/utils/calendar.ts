import type { BookingSession, SessionQuery } from '@/types/booking.types';
import { addDays, dateKey, daysInMonth, startOfWeek } from './date';

/** Shared by the server-rendered timetable and the browser calendar. */
export function groupByDay(sessions: BookingSession[]): Record<string, BookingSession[]> {
  return sessions.reduce<Record<string, BookingSession[]>>((days, session) => {
    const key = dateKey(session.startsAt);
    (days[key] ??= []).push(session);
    return days;
  }, {});
}

export function monthRange(month: string): SessionQuery {
  const days = daysInMonth(month);
  return { from: days[0]!, to: days.at(-1)! };
}

export function weekRange(day: string): SessionQuery {
  const from = startOfWeek(day);
  return { from, to: addDays(from, 6) };
}
