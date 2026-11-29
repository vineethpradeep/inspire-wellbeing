'use client';

import type { TextareaHTMLAttributes } from 'react';
import { Field, type FieldProps } from './Field';

type Props = FieldProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className' | 'required' | 'placeholder'>;

export function Textarea({ label, hint, error, required, ...textarea }: Props) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(control) => <textarea {...textarea} {...control} placeholder=" " />}
    </Field>
  );
}
