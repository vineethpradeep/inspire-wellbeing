import { describe, expect, it } from 'vitest';
import { addDays, dateKey, durationMinutes, formatTime, isDateKey, londonToIso, startOfWeek } from '@/utils/date';

describe('date utilities (Europe/London)', () => {
  it('converts wall-clock time in winter and summer time', () => {
    expect(londonToIso('2026-01-15', '09:30')).toBe('2026-01-15T09:30:00.000Z');
    expect(londonToIso('2026-07-15', '09:30')).toBe('2026-07-15T08:30:00.000Z');
    expect(formatTime('2026-07-15T08:30:00.000Z')).toBe('09:30');
  });

  it('uses the venue calendar date, not UTC', () => {
    expect(dateKey('2026-07-14T23:30:00Z')).toBe('2026-07-15');
  });

  it('finds Monday and adds days across month and year ends', () => {
    expect(startOfWeek('2026-11-29')).toBe('2026-11-23');
    expect(startOfWeek('2026-11-30')).toBe('2026-11-30');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });

  it('validates date keys', () => {
    expect(isDateKey('2026-02-28')).toBe(true);
    for (const value of ['2026-02-30', '2026-13-01', '26-01-01', '', null]) expect(isDateKey(value)).toBe(false);
  });

  it('never reports a negative duration', () => {
    expect(durationMinutes('2026-01-01T10:00:00Z', '2026-01-01T11:15:00Z')).toBe(75);
    expect(durationMinutes('2026-01-01T11:00:00Z', '2026-01-01T10:00:00Z')).toBe(0);
  });
});
