'use client';

import { useEffect } from 'react';

/** Registers the offline fallback in production builds only. */
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* The site works normally without it. */
    });
  }, []);
  return null;
}
