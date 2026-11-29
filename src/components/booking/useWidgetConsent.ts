'use client';

import { useCallback, useSyncExternalStore } from 'react';

export const WIDGET_CONSENT_KEY = 'iw-booking-widget-consent';
const EVENT = 'iw-consent-change';
/** Used when storage is blocked, so the choice still lasts for this visit. */
let memory = false;

function read(): boolean {
  try {
    return window.localStorage.getItem(WIDGET_CONSENT_KEY) === 'granted';
  } catch {
    return memory;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** The visitor's choice about loading third-party booking content. Defaults to not allowed. */
export function useWidgetConsent() {
  const granted = useSyncExternalStore(subscribe, read, () => false);
  const setGranted = useCallback((value: boolean) => {
    memory = value;
    try {
      if (value) window.localStorage.setItem(WIDGET_CONSENT_KEY, 'granted');
      else window.localStorage.removeItem(WIDGET_CONSENT_KEY);
    } catch {
      /* private mode: the in-memory value applies */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [granted, setGranted] as const;
}
