'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CalendarGrid } from '@/components/ui/CalendarGrid';
import { Checkbox, RadioGroup } from '@/components/ui/Choice';
import { DatePicker } from '@/components/ui/DatePicker';
import { FilterBar } from '@/components/ui/FilterBar';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { addDays, monthKey } from '@/utils/date';
import styles from './StyleGuide.module.css';

const OPTIONS = [
  { value: 'yoga', label: 'Yoga' },
  { value: 'wing-chun', label: 'Wing Chun' },
  { value: 'handpan', label: 'Handpan' },
  { value: 'didgeridoo', label: 'Didgeridoo' },
];

/** Live examples of every form control. Nothing typed here is sent or stored. */
export function ControlsDemo({ today }: { today: string }) {
  const [choice, setChoice] = useState('');
  const [date, setDate] = useState('');
  const [radio, setRadio] = useState<'month' | 'week'>('month');
  const [filter, setFilter] = useState('all');
  const [month, setMonth] = useState(() => monthKey(today));
  const [day, setDay] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.controls}>
      <div className={styles.fields}>
        <Input label="Text input" name="demo-text" hint="Hint text sits under the line." />
        <Input label="Required input" name="demo-required" required error="Please fill in this field." />
        <Input label="Disabled input" name="demo-disabled" disabled />
        <Select label="Select" name="demo-select" options={OPTIONS} value={choice} onValueChange={setChoice} />
        <DatePicker label="Date picker" name="demo-date" value={date} onValueChange={setDate} />
        <Select label="Disabled select" options={OPTIONS} value="" onValueChange={setChoice} disabled />
      </div>
      <Textarea label="Message" name="demo-message" />
      <RadioGroup
        legend="Radio group"
        name="demo-radio"
        value={radio}
        onValueChange={setRadio}
        options={[
          { value: 'month', label: 'Month' },
          { value: 'week', label: 'Week' },
        ]}
      />
      <Checkbox name="demo-check">Checkbox</Checkbox>
      <Checkbox name="demo-check-disabled" disabled>
        Disabled checkbox
      </Checkbox>
      <FilterBar label="Example filter" value={filter} onValueChange={setFilter} options={[{ value: 'all', label: 'All' }, ...OPTIONS.slice(0, 2)]} />
      <div className={styles.calendar}>
        <CalendarGrid
          month={month}
          onMonthChange={setMonth}
          selected={day}
          onSelect={setDay}
          today={today}
          marks={{ [addDays(today, 1)]: 1, [addDays(today, 3)]: 3, [today]: 2 }}
        />
      </div>
      <div className={styles.row}>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open dialog
        </Button>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Example dialog">
        <p>Dialogs trap focus, close with Escape and return focus to the button that opened them.</p>
        <Button onClick={() => setOpen(false)}>Close dialog</Button>
      </Modal>
    </div>
  );
}
