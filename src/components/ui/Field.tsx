'use client';

import { useId, type ReactNode } from 'react';
import styles from './Field.module.css';

export interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

export interface ControlProps {
  id: string;
  'aria-invalid': boolean | undefined;
  'aria-describedby': string | undefined;
  required: boolean | undefined;
  className: string;
}

/**
 * Shared label, hint and error wiring for every form control. The label rests inside
 * the underlined field, as in the template, and moves up on focus or when filled.
 * It is a real <label>, so it never disappears the way a placeholder does.
 */
export function Field({ label, hint, error, required, filled, children }: FieldProps & {
  /** Set by controls whose value CSS cannot detect, such as the custom select. */
  filled?: boolean;
  children: (control: ControlProps) => ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={styles.field} data-filled={filled || undefined} data-invalid={error ? true : undefined}>
      <div className={styles.box}>
        {children({
          id,
          required,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
          className: styles.control ?? '',
        })}
        <label htmlFor={id} className={styles.label}>
          {label}
          {required ? (
            <span aria-hidden="true">*</span>
          ) : (
            <span className={styles.optional}> (optional)</span>
          )}
        </label>
      </div>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          <span aria-hidden="true">! </span>Error: {error}
        </p>
      )}
    </div>
  );
}
