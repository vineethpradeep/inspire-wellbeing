'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/States';
import type { WidgetConfig } from '@/types/booking.types';
import { BookingError } from './BookingError';
import { BookingSkeleton } from './BookingSkeleton';
import { useWidgetConsent } from './useWidgetConsent';
import styles from './BookingWidget.module.css';

export const WIDGET_TIMEOUT_MS = 15000;

/**
 * Official TeamUp Customer Site in an iframe, using the embed format from TeamUp's
 * help centre. A cross-origin frame cannot report what it displayed, so a direct
 * link is always offered alongside it.
 */
export function BookingWidget({ widget }: { widget: WidgetConfig }) {
  const [consent, setConsent] = useWidgetConsent();
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!consent || status !== 'loading') return;
    const timer = window.setTimeout(() => setStatus('failed'), WIDGET_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [consent, status, attempt]);

  if (!consent) {
    return (
      <EmptyState
        level={2}
        title="Load the TeamUp booking system"
        body="Booking is provided by TeamUp, an independent service that may set its own cookies. Choose whether to load it here or open it in a new tab."
        actions={
          <>
            <Button onClick={() => setConsent(true)}>Load booking here</Button>
            <Button href={widget.src} external variant="outline">
              Open booking on TeamUp
            </Button>
          </>
        }
      />
    );
  }

  return (
    <div className={styles.root}>
      <p className={styles.fallback}>
        <a href={widget.src} target="_blank" rel="noopener noreferrer">
          Trouble using the panel below? Open booking on TeamUp (new tab)
        </a>
      </p>
      {status === 'failed' ? (
        <BookingError
          message="The booking panel is taking too long to load."
          fallbackUrl={widget.src}
          onRetry={() => {
            setStatus('loading');
            setAttempt((value) => value + 1);
          }}
        />
      ) : (
        <div className={styles.frame}>
          {status === 'loading' && (
            <div className={styles.loading}>
              <BookingSkeleton count={3} label="Loading TeamUp booking" />
            </div>
          )}
          <iframe
            key={attempt}
            className={styles.iframe}
            data-ready={status === 'ready'}
            src={widget.src}
            title={widget.title}
            allow="payment"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setStatus('ready')}
          />
        </div>
      )}
    </div>
  );
}
