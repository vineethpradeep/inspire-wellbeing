'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CalendarGrid } from '@/components/ui/CalendarGrid';
import { FilterBar } from '@/components/ui/FilterBar';
import { EmptyState } from '@/components/ui/States';
import { useSchedule } from '@/hooks/useSchedule';
import type { BookingResult, BookingSession } from '@/types/booking.types';
import { groupByDay, monthRange, weekRange } from '@/utils/calendar';
import { addDays, addMonths, formatDateLong, formatDay, monthKey } from '@/utils/date';
import { AgendaItem } from './AgendaItem';
import { BookingError } from './BookingError';
import { BookingSkeleton } from './BookingSkeleton';
import { DemoNotice } from './DemoNotice';
import styles from './BookingCalendar.module.css';

/** How far ahead the calendar can be browsed. */
const MONTHS_AHEAD = 3;

export type CalendarView = 'month' | 'week';

/**
 * Booking calendar: a month grid with the chosen day's sessions beside it, or a
 * week listed day by day. Data comes from the booking provider through this site's API.
 */
export function BookingCalendar({ today, month: initialMonth, initial }: {
  today: string;
  month: string;
  initial: BookingResult<BookingSession[]>;
}) {
  const [view, setView] = useState<CalendarView>('month');
  const [month, setMonth] = useState(initialMonth);
  const [picked, setPicked] = useState<string | null>(null);
  const [category, setCategory] = useState('');

  const lastMonth = addMonths(monthKey(today), MONTHS_AHEAD);
  const lastDay = monthRange(lastMonth).to;
  const firstOfMonth = month === monthKey(today) ? today : `${month}-01`;
  const weekDay = picked ?? firstOfMonth;
  const range = view === 'month' ? monthRange(month) : weekRange(weekDay);
  const { state, retry } = useSchedule(range, { range: monthRange(initialMonth), result: initial });

  const sessions = state.status === 'ready' ? state.data : [];
  const categories = [...new Set(sessions.map((s) => s.category).filter((c): c is string => Boolean(c)))].sort();
  const active = categories.includes(category) ? category : '';
  const visible = active ? sessions.filter((s) => s.category === active) : sessions;
  // Days that have already passed cannot be booked, so they are never listed or marked.
  const grouped = Object.fromEntries(Object.entries(groupByDay(visible)).filter(([day]) => day >= today));
  const marks = Object.fromEntries(Object.entries(grouped).map(([day, list]) => [day, list.length]));

  // Without a choice, show the first day from today that has something on.
  const selected = picked ?? Object.keys(grouped).sort()[0] ?? null;
  const agenda = selected ? (grouped[selected] ?? []) : [];

  const week = weekRange(weekDay);
  const weekDays = Array.from({ length: 7 }, (_, index) => addDays(week.from, index)).filter((day) => grouped[day]);

  const moveWeek = (direction: 1 | -1) => {
    const next = addDays(week.from, 7 * direction);
    const day = next < today ? today : next;
    setPicked(day);
    setMonth(monthKey(day));
  };

  const problem =
    state.status === 'loading' ? (
      <BookingSkeleton count={3} label="Loading the calendar" />
    ) : state.status === 'error' ? (
      <BookingError message={state.message} fallbackUrl={state.fallbackUrl} onRetry={retry} level={3} />
    ) : null;

  return (
    <div className={styles.calendar}>
      {state.status === 'ready' && state.demo && <DemoNotice />}
      <div className={styles.toolbar}>
        <FilterBar
          label="Calendar view"
          value={view}
          onValueChange={(value) => {
            // The week view opens on the week of the day being looked at.
            if (value === 'week' && selected) setPicked(selected);
            setView(value as CalendarView);
          }}
          options={[
            { value: 'month', label: 'Month' },
            { value: 'week', label: 'Week' },
          ]}
        />
        {categories.length > 1 && (
          <FilterBar
            label="Type of session"
            value={active}
            onValueChange={setCategory}
            options={[{ value: '', label: 'All' }, ...categories.map((c) => ({ value: c, label: c }))]}
          />
        )}
      </div>

      {view === 'month' ? (
        <div className={styles.month}>
          <div className={styles.grid} data-panel>
            <h2 className="sr-only">Calendar</h2>
            <CalendarGrid
              month={month}
              onMonthChange={(next) => {
                setMonth(next);
                setPicked(null);
              }}
              selected={selected && monthKey(selected) === month ? selected : null}
              onSelect={setPicked}
              today={today}
              min={today}
              max={lastDay}
              marks={marks}
            />
            <p className={styles.key}>Dots show the number of sessions. Times are UK time.</p>
          </div>
          <div className={styles.agenda}>
            <h2 className={styles.agendaTitle} aria-live="polite">
              {selected ? formatDateLong(selected) : 'Choose a day'}
            </h2>
            {problem}
            {state.status === 'ready' &&
              (agenda.length > 0 ? (
                <ul role="list" className={styles.items}>
                  {agenda.map((session) => (
                    <li key={session.id}>
                      <AgendaItem session={session} level={3} />
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  title={selected ? 'No sessions on this day' : 'No upcoming sessions this month'}
                  body="Choose a day marked with a dot, try another month, or contact us about a workshop for your group."
                />
              ))}
          </div>
        </div>
      ) : (
        <div className={styles.weekView}>
          <div className={styles.weekBar}>
            <h2 className={styles.agendaTitle} aria-live="polite">
              {formatDay(`${week.from}T12:00:00Z`)} to {formatDay(`${week.to}T12:00:00Z`)}
            </h2>
            <div className={styles.weekButtons}>
              <Button variant="outline" disabled={week.from <= today} onClick={() => moveWeek(-1)}>
                Previous week
              </Button>
              <Button variant="outline" disabled={addDays(week.from, 7) > lastDay} onClick={() => moveWeek(1)}>
                Next week
              </Button>
            </div>
          </div>
          {problem}
          {state.status === 'ready' &&
            (weekDays.length > 0 ? (
              <ol role="list">
                {weekDays.map((day) => (
                  <li key={day} className={styles.day}>
                    <h3 className={styles.dayTitle}>{formatDay(`${day}T12:00:00Z`)}</h3>
                    <ul role="list" className={styles.items}>
                      {grouped[day]!.map((session) => (
                        <li key={session.id}>
                          <AgendaItem session={session} />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            ) : (
              <EmptyState title="No sessions this week" body="Try another week, or contact us about a workshop for your group." />
            ))}
        </div>
      )}
    </div>
  );
}
