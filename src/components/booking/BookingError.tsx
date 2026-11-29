import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/States';
import { ROUTES } from '@/constants/routes';

export function BookingError({ message, fallbackUrl, onRetry, level = 2 }: {
  message: string;
  fallbackUrl: string | null;
  onRetry?: () => void;
  level?: 1 | 2 | 3;
}) {
  return (
    <ErrorState
      level={level}
      title="Booking information is unavailable"
      body={message}
      actions={
        <>
          {onRetry && <Button onClick={onRetry}>Try again</Button>}
          {fallbackUrl ? (
            <Button href={fallbackUrl} external variant="outline">
              Open booking on TeamUp
            </Button>
          ) : (
            <Button href={`${ROUTES.contact}#enquiry`} variant="outline">
              Contact us
            </Button>
          )}
        </>
      }
    />
  );
}
