'use client';

import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { StatusPage } from '@/features/legal/StatusPage';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <StatusPage
      title="Something went wrong"
      body="This page could not be shown. Please try again."
      actions={
        <>
          <Button onClick={reset}>Try again</Button>
          <Button href={ROUTES.home} variant="light">
            Go to the home page
          </Button>
        </>
      }
    />
  );
}
