'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import { addMonths, dateKey, formatDateLong, monthKey } from '@/utils/date';
import { CalendarGrid } from './CalendarGrid';
import { Field, type FieldProps } from './Field';
import { Icon } from './Icon';
import styles from './DatePicker.module.css';

type Props = FieldProps & {
  /** YYYY-MM-DD, or empty. */
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
  monthsAhead?: number;
};

/** Date field that opens the shared month grid. Past dates cannot be chosen. */
export function DatePicker({ label, hint, error, required, value, onValueChange, name, monthsAhead = 12 }: Props) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const close = (restore = true) => {
    setOpen(false);
    if (restore) trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    const frame = requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('[data-day][tabindex="0"]')?.focus());
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      cancelAnimationFrame(frame);
    };
  }, [open]);

  // Read the clock only after interaction, so server and client markup match.
  const today = open ? dateKey(new Date()) : '';

  return (
    <div
      ref={root}
      className={styles.root}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.stopPropagation();
          close();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Field label={label} hint={hint} error={error} required={required} filled={open || Boolean(value)}>
        {({ required: isRequired, className, ...control }) => (
          <>
            <button
              {...control}
              data-required={isRequired || undefined}
              ref={trigger}
              type="button"
              className={cn(className, styles.trigger)}
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => {
                if (open) return close(false);
                setMonth(monthKey(value || dateKey(new Date())));
                setOpen(true);
              }}
            >
              <span>{value ? formatDateLong(value) : ''}</span>
              <Icon name="calendar" size={20} />
            </button>
            {name && <input type="hidden" name={name} value={value} />}
          </>
        )}
      </Field>
      {open && (
        <div className={styles.popover} role="dialog" aria-label={`Choose ${label.toLowerCase()}`}>
          <CalendarGrid
            compact
            month={month}
            onMonthChange={setMonth}
            selected={value || null}
            today={today}
            min={today}
            max={`${addMonths(monthKey(today), monthsAhead)}-28`}
            onSelect={(day) => {
              onValueChange(day);
              close();
            }}
          />
          {value && (
            <button
              type="button"
              className={styles.clear}
              onClick={() => {
                onValueChange('');
                close();
              }}
            >
              Clear date
            </button>
          )}
        </div>
      )}
    </div>
  );
}
