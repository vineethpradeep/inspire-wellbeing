import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { StatusPage } from '@/features/legal/StatusPage';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="Page not found"
      body="The page may have moved or the session may have finished."
      actions={
        <>
          <Button href={ROUTES.home}>Go to the home page</Button>
          <Button href={ROUTES.timetable} variant="light">
            Booking calendar
          </Button>
        </>
      }
    />
  );
}
