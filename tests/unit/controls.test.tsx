// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import '../support/dom';
import { CalendarGrid } from '@/components/ui/CalendarGrid';
import { Select } from '@/components/ui/Select';

const OPTIONS = [
  { value: 'yoga', label: 'Yoga' },
  { value: 'handpan', label: 'Handpan' },
];

function SelectHarness() {
  const [value, setValue] = useState('');
  return <Select label="Practice" name="practice" options={OPTIONS} value={value} onValueChange={setValue} />;
}

function CalendarHarness() {
  const [month, setMonth] = useState('2026-03');
  const [day, setDay] = useState<string | null>('2026-03-10');
  return <CalendarGrid month={month} onMonthChange={setMonth} selected={day} onSelect={setDay} min="2026-03-01" max="2026-05-28" />;
}

const day = (key: string) => document.querySelector<HTMLElement>(`[data-day="${key}"]`)!;

describe('custom select', () => {
  it('chooses an option with the keyboard and submits its value', () => {
    render(<SelectHarness />);
    const box = screen.getByRole('combobox', { name: /practice/i });
    fireEvent.keyDown(box, { key: 'ArrowDown' });
    expect(box.getAttribute('aria-expanded')).toBe('true');
    fireEvent.keyDown(box, { key: 'ArrowDown' });
    fireEvent.keyDown(box, { key: 'Enter' });
    expect(box.textContent).toContain('Handpan');
    expect(document.querySelector<HTMLInputElement>('input[name="practice"]')!.value).toBe('handpan');
  });

  it('closes on Escape without changing the value', () => {
    render(<SelectHarness />);
    const box = screen.getByRole('combobox', { name: /practice/i });
    fireEvent.keyDown(box, { key: 'ArrowDown' });
    fireEvent.keyDown(box, { key: 'Escape' });
    expect(box.getAttribute('aria-expanded')).toBe('false');
    expect(document.querySelector<HTMLInputElement>('input[name="practice"]')!.value).toBe('');
  });
});

describe('calendar grid', () => {
  it('keeps a single day in the tab order', () => {
    render(<CalendarHarness />);
    expect(document.querySelectorAll('[data-day][tabindex="0"]')).toHaveLength(1);
    expect(day('2026-03-10').getAttribute('tabindex')).toBe('0');
  });

  it('moves to the next month with the button', () => {
    render(<CalendarHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.getByRole('heading', { name: 'April 2026' })).toBeDefined();
  });
});
