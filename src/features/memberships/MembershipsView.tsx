import { BookingError } from '@/components/booking/BookingError';
import { BookingWidget } from '@/components/booking/BookingWidget';
import { MembershipCard } from '@/components/booking/MembershipCard';
import { Notice } from '@/components/common/Notice';
import { Container } from '@/components/layout/Container';
import { RevealGroup } from '@/components/motion/RevealGroup';
import { EmptyState } from '@/components/ui/States';
import styles from '@/features/booking/Booking.module.css';
import { queryBooking } from '@/services/booking/booking.queries';

export async function MembershipsView() {
  const result = await queryBooking(async (provider) => ({
    widget: provider.capabilities.memberships === 'widget' ? provider.getWidget() : null,
    plans: await provider.getMemberships(),
  }));

  return (
    <Container className={styles.page}>
      {!result.ok ? (
        <BookingError message={result.error.message} fallbackUrl={result.error.fallbackUrl} />
      ) : result.data.widget ? (
        <BookingWidget widget={result.data.widget} />
      ) : result.data.plans.length === 0 ? (
        <EmptyState level={2} title="No plans to show" body="There are no memberships or passes available online at the moment." />
      ) : (
        <>
          {result.demo && (
            <Notice title="Sample plans">
              <p>These are layout examples, not real offers. Prices and terms will come from TeamUp.</p>
            </Notice>
          )}
          <RevealGroup as="ul" itemAs="li" role="list" className={styles.grid}>
            {result.data.plans.map((plan) => (
              <MembershipCard key={plan.id} plan={plan} />
            ))}
          </RevealGroup>
        </>
      )}
    </Container>
  );
}
