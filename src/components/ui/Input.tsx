'use client';

import type { InputHTMLAttributes } from 'react';
import { Field, type FieldProps } from './Field';

type Props = FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className' | 'required' | 'placeholder'>;

export function Input({ label, hint, error, required, ...input }: Props) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(control) => <input {...input} {...control} placeholder=" " />}
    </Field>
  );
}
