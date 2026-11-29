const TIME_ZONE = 'Europe/London';
const LOCALE = 'en-GB';

function format(iso: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(LOCALE, { timeZone: TIME_ZONE, ...options }).format(new Date(iso));
}

export const formatTime = (iso: string) => format(iso, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
export const formatDay = (iso: string) => format(iso, { weekday: 'long', day: 'numeric', month: 'long' });
export const formatWeekdayShort = (iso: string) => format(iso, { weekday: 'short' });
export const formatDayNumber = (iso: string) => format(iso, { day: 'numeric' });
export const formatMonthShort = (iso: string) => format(iso, { month: 'short' });
export const formatYear = (iso: string) => format(iso, { year: 'numeric' });

/** Calendar date (YYYY-MM-DD) in the venue time zone. */
export function dateKey(value: string | Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(typeof value === 'string' ? new Date(value) : value);
  return parts;
}

/** Pure calendar arithmetic on a YYYY-MM-DD key. */
export function addDays(key: string, days: number): string {
  const date = new Date(`${key}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** Monday of the week containing the given key. */
export function startOfWeek(key: string): string {
  const day = new Date(`${key}T12:00:00Z`).getUTCDay();
  return addDays(key, -((day + 6) % 7));
}

export function isDateKey(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function durationMinutes(startsAt: string, endsAt: string): number {
  return Math.max(0, Math.round((Date.parse(endsAt) - Date.parse(startsAt)) / 60000));
}

/** Converts a Europe/London wall-clock time to an ISO instant (handles BST). */
export function londonToIso(key: string, time: string): string {
  const asUtc = new Date(`${key}T${time}:00Z`);
  const wall = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(asUtc);
  const [h = 0, m = 0] = wall.split(':').map(Number);
  const offset = (h * 60 + m - (asUtc.getUTCHours() * 60 + asUtc.getUTCMinutes()) + 1440) % 1440;
  return new Date(asUtc.getTime() - offset * 60000).toISOString();
}

/** Calendar month (YYYY-MM) of a date key. */
export const monthKey = (key: string) => key.slice(0, 7);

export function addMonths(month: string, count: number): string {
  const date = new Date(`${month}-01T12:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + count);
  return date.toISOString().slice(0, 7);
}

/** Every date key in a month, in order. */
export function daysInMonth(month: string): string[] {
  const days: string[] = [];
  for (let day = `${month}-01`; day.startsWith(month); day = addDays(day, 1)) days.push(day);
  return days;
}

/** Same day number in another month, clamped to that month's length. */
export function sameDayInMonth(key: string, month: string): string {
  const days = daysInMonth(month);
  return days[Math.min(Number(key.slice(8)), days.length) - 1]!;
}

export const formatMonthYear = (month: string) => format(`${month}-01T12:00:00Z`, { month: 'long', year: 'numeric' });
export const formatDateLong = (key: string) =>
  format(`${key}T12:00:00Z`, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
