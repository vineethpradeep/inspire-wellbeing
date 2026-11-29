'use client';

import { useState } from 'react';
import { Button, type ButtonVariant } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import type { BookingAction } from '@/types/booking.types';

/** Renders the provider's booking action. No path in this component reports a booking as successful. */
export function BookingButton({ action, subject, variant = 'fill', block }: {
  action: BookingAction;
  /** Session or plan name, used to give the button a unique accessible name. */
  subject: string;
  variant?: ButtonVariant;
  block?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const context = <span className="sr-only">: {subject}</span>;

  if (action.type === 'external') {
    return (
      <Button href={action.href} external variant={variant} block={block}>
        {action.label}
        {context}
      </Button>
    );
  }

  if (action.type === 'unavailable') {
    return (
      <Button variant={variant} block={block} disabled>
        {action.label}
        {context}
      </Button>
    );
  }

  return (
    <>
      <Button variant={variant} block={block} onClick={() => setOpen(true)} aria-haspopup="dialog">
        {action.label}
        {context}
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Demonstration only">
        <p>
          <strong>No booking or payment has been made</strong> for {subject}. This is sample information.
        </p>
        <p>When live booking is connected, you will continue on TeamUp to:</p>
        <ol>
          <li>sign in or register with your existing TeamUp account</li>
          <li>confirm the booking and pay if required</li>
          <li>receive confirmation and manage the booking on TeamUp</li>
        </ol>
        <Button onClick={() => setOpen(false)}>Close preview</Button>
      </Modal>
    </>
  );
}
