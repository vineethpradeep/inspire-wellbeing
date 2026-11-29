'use client';

import { useWidgetConsent } from '@/components/booking/useWidgetConsent';
import { Button } from '@/components/ui/Button';

export function CookiePreferences() {
  const [granted, setGranted] = useWidgetConsent();
  return (
    <>
      <p role="status">
        Embedded TeamUp booking is currently <strong>{granted ? 'allowed' : 'not loaded automatically'}</strong> on this device.
      </p>
      <Button variant={granted ? 'outline' : 'fill'} onClick={() => setGranted(!granted)}>
        {granted ? 'Withdraw permission' : 'Allow embedded booking'}
      </Button>
    </>
  );
}
