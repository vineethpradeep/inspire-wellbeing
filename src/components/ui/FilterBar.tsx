'use client';

import styles from './FilterBar.module.css';

/** The template's "All // Beginner // Advanced" filter, as a group of toggle buttons. */
export function FilterBar({ label, options, value, onValueChange }: {
  label: string;
  options: Array<{ value: string; label: string }>;
  value: string;
  onValueChange: (value: string) => void;
}) {
  return (
    <div className={styles.bar} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={styles.filter}
          aria-pressed={value === option.value}
          onClick={() => onValueChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
