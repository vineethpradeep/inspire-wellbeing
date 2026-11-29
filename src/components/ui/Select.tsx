'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@/utils/cn';
import { Field, type FieldProps } from './Field';
import { Icon } from './Icon';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

type Props = FieldProps & {
  options: SelectOption[];
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
};

const TYPEAHEAD_RESET_MS = 600;

/**
 * Custom select following the ARIA "select-only combobox" pattern: focus stays on the
 * button and aria-activedescendant tracks the highlighted option.
 */
export function Select({ label, hint, error, required, options, value, onValueChange, name, disabled }: Props) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const selected = options.findIndex((option) => option.value === value);

  const show = (index = selected) => {
    setActive(Math.max(0, index));
    setOpen(true);
  };
  const choose = (index: number) => {
    const option = options[index];
    if (option) onValueChange(option.value);
    setOpen(false);
  };

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const findByText = (character: string) => {
    const now = Date.now();
    const fresh = now - typed.current.at > TYPEAHEAD_RESET_MS;
    typed.current = { text: (fresh ? '' : typed.current.text) + character.toLowerCase(), at: now };
    return options.findIndex((option) => option.label.toLowerCase().startsWith(typed.current.text));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const { key } = event;
    const last = options.length - 1;
    if (!open) {
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ') {
        event.preventDefault();
        show();
      } else if (key === 'Home' || key === 'End') {
        event.preventDefault();
        show(key === 'Home' ? 0 : last);
      } else if (key.length === 1 && !event.metaKey && !event.ctrlKey) {
        const match = findByText(key);
        if (match >= 0) show(match);
      }
      return;
    }
    if (key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      choose(active);
    } else if (key === 'Tab') {
      choose(active);
    } else if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
      event.preventDefault();
      setActive((current) => {
        if (key === 'Home') return 0;
        if (key === 'End') return last;
        return Math.min(last, Math.max(0, current + (key === 'ArrowDown' ? 1 : -1)));
      });
    } else if (key.length === 1 && !event.metaKey && !event.ctrlKey) {
      const match = findByText(key);
      if (match >= 0) setActive(match);
    }
  };

  return (
    <Field label={label} hint={hint} error={error} required={required} filled={open || selected >= 0}>
      {({ required: isRequired, className, ...control }) => (
        <>
          <button
            {...control}
            type="button"
            role="combobox"
            className={cn(className, styles.trigger)}
            aria-required={isRequired || undefined}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open ? `${listId}-${active}` : undefined}
            disabled={disabled}
            onClick={() => (open ? setOpen(false) : show())}
            onKeyDown={onKeyDown}
            onBlur={() => setOpen(false)}
          >
            <span className={styles.value}>{options[selected]?.label ?? ''}</span>
            <Icon name="chevron-down" size={20} className={styles.chevron} />
          </button>
          {name && <input type="hidden" name={name} value={value} />}
          <ul
            ref={list}
            id={listId}
            role="listbox"
            aria-label={label}
            className={styles.list}
            hidden={!open}
            // Keeps focus on the button while the list is clicked or scrolled.
            onPointerDown={(event) => event.preventDefault()}
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === selected}
                data-active={index === active}
                className={styles.option}
                onPointerMove={() => setActive(index)}
                onClick={() => choose(index)}
              >
                <span>{option.label}</span>
                {index === selected && <Icon name="check" size={18} />}
              </li>
            ))}
          </ul>
        </>
      )}
    </Field>
  );
}
