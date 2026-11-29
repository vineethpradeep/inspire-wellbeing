import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { StatusPage } from '@/features/legal/StatusPage';

export const metadata: Metadata = {
  title: 'You are offline',
  description: 'This page is shown when Inspire Wellbeing cannot be reached without a connection.',
  robots: { index: false },
};

export default function OfflinePage() {
  return (
    <StatusPage
      title="You are offline"
      body="Booking, availability and payments need an internet connection. Pages you have visited recently may still open."
      actions={<Button href={ROUTES.home}>Try the home page</Button>}
    />
  );
}
