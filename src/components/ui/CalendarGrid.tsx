'use client';

import { useId, useRef, type KeyboardEvent } from 'react';
import { cn } from '@/utils/cn';
import {
  addDays,
  addMonths,
  daysInMonth,
  formatDateLong,
  formatMonthYear,
  monthKey,
  sameDayInMonth,
  startOfWeek,
} from '@/utils/date';
import { Icon } from './Icon';
import styles from './CalendarGrid.module.css';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export interface CalendarGridProps {
  /** Month on show, as YYYY-MM. */
  month: string;
  onMonthChange: (month: string) => void;
  selected: string | null;
  onSelect: (day: string) => void;
  today?: string;
  /** Earliest and latest selectable days. */
  min?: string;
  max?: string;
  /** Number of items on each day, shown as dots. */
  marks?: Record<string, number>;
  /** What the marks count, in the singular. */
  markNoun?: string;
  compact?: boolean;
}

/** Month grid with the ARIA grid keyboard model: arrows, Home, End, Page Up and Page Down. */
export function CalendarGrid({ month, onMonthChange, selected, onSelect, today, min, max, marks, markNoun = 'session', compact }: CalendarGridProps) {
  const titleId = useId();
  const grid = useRef<HTMLTableElement>(null);
  const days = daysInMonth(month);
  const lead = Math.round((Date.parse(days[0]!) - Date.parse(startOfWeek(days[0]!))) / 86_400_000);
  const cells: Array<string | null> = [...Array<null>(lead).fill(null), ...days];
  while (cells.length % 7) cells.push(null);

  const within = (day: string) => (!min || day >= min) && (!max || day <= max);
  // One day is in the tab order: the selection, otherwise today, otherwise the first usable day.
  const focusDay =
    [selected, today].find((day) => day && monthKey(day) === month && within(day)) ?? days.find(within) ?? days[0];

  const canGoBack = !min || addMonths(month, -1) >= monthKey(min);
  const canGoOn = !max || addMonths(month, 1) <= monthKey(max);

  const focus = (day: string) => {
    if (monthKey(day) !== month) onMonthChange(monthKey(day));
    // Wait for the new month to render before moving focus.
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${day}"]`)?.focus());
  };

  const onKeyDown = (event: KeyboardEvent, day: string) => {
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(day, -1),
      ArrowRight: () => addDays(day, 1),
      ArrowUp: () => addDays(day, -7),
      ArrowDown: () => addDays(day, 7),
      Home: () => startOfWeek(day),
      End: () => addDays(startOfWeek(day), 6),
      PageUp: () => sameDayInMonth(day, addMonths(monthKey(day), -1)),
      PageDown: () => sameDayInMonth(day, addMonths(monthKey(day), 1)),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const next = move();
    if (within(next)) focus(next);
  };

  return (
    <div className={cn(styles.calendar, compact && styles.compact)}>
      <div className={styles.header}>
        <h3 id={titleId} className={styles.title} aria-live="polite">
          {formatMonthYear(month)}
        </h3>
        <div className={styles.buttons}>
          <button type="button" className={styles.nav} disabled={!canGoBack} onClick={() => onMonthChange(addMonths(month, -1))}>
            <Icon name="arrow-left" size={20} />
            <span className="sr-only">Previous month</span>
          </button>
          <button type="button" className={styles.nav} disabled={!canGoOn} onClick={() => onMonthChange(addMonths(month, 1))}>
            <Icon name="arrow-right" size={20} />
            <span className="sr-only">Next month</span>
          </button>
        </div>
      </div>
      <table ref={grid} className={styles.grid} role="grid" aria-labelledby={titleId}>
        <thead>
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th key={weekday} scope="col" abbr={weekday}>
                <span aria-hidden="true">{weekday.slice(0, compact ? 2 : 3)}</span>
                <span className="sr-only">{weekday}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: cells.length / 7 }, (_, week) => (
            <tr key={week}>
              {cells.slice(week * 7, week * 7 + 7).map((day, index) => {
                if (!day) return <td key={`blank-${index}`} />;
                const count = marks?.[day] ?? 0;
                const usable = within(day);
                return (
                  <td key={day} aria-selected={day === selected}>
                    <button
                      type="button"
                      className={styles.day}
                      data-day={day}
                      data-marked={count > 0 || undefined}
                      aria-current={day === today ? 'date' : undefined}
                      aria-pressed={day === selected}
                      aria-disabled={!usable || undefined}
                      tabIndex={day === focusDay ? 0 : -1}
                      onClick={() => usable && onSelect(day)}
                      onKeyDown={(event) => onKeyDown(event, day)}
                    >
                      <span aria-hidden="true">{Number(day.slice(8))}</span>
                      <span className="sr-only">
                        {formatDateLong(day)}
                        {count > 0 && `, ${count} ${markNoun}${count === 1 ? '' : 's'}`}
                      </span>
                      {marks && (
                        <span className={styles.dots} aria-hidden="true">
                          {Array.from({ length: Math.min(count, 3) }, (_, dot) => (
                            <span key={dot} className={styles.dot} />
                          ))}
                        </span>
                      )}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
