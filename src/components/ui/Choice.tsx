'use client';

import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import styles from './Choice.module.css';

type NativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className' | 'children'>;

/** Styled native checkbox, so keyboard and screen reader behaviour come from the browser. */
export function Checkbox({ children, error, ...input }: NativeProps & { children: ReactNode; error?: string }) {
  const errorId = useId();
  return (
    <div>
      <label className={styles.choice}>
        <input
          {...input}
          type="checkbox"
          className={styles.checkbox}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id={errorId} className={styles.error}>
          Error: {error}
        </p>
      )}
    </div>
  );
}

export function RadioGroup<T extends string>({ legend, name, value, options, onValueChange }: {
  legend: string;
  name: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onValueChange: (value: T) => void;
}) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.value} className={styles.card}>
            <input
              type="radio"
              className={styles.radio}
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onValueChange(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
