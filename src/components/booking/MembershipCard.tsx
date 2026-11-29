import { Badge } from '@/components/ui/Badge';
import type { MembershipPlan } from '@/types/booking.types';
import { BookingButton } from './BookingButton';
import styles from './MembershipCard.module.css';

const TYPES = { pack: 'Session pack', recurring_plan: 'Recurring plan', prepaid_plan: 'Prepaid plan' } as const;

/** The template's pricing card: cream panel split by dashed rules. */
export function MembershipCard({ plan }: { plan: MembershipPlan }) {
  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <Badge>{TYPES[plan.type]}</Badge>
        <h2 className={styles.name}>{plan.name}</h2>
      </div>
      <div className={styles.body}>
        <p className={styles.label}>About this plan</p>
        <p>{plan.description || 'Details are shown on TeamUp.'}</p>
      </div>
      <div className={styles.foot}>
        <p className={styles.price} data-pending={plan.price ? undefined : true}>
          {plan.price ?? 'Price to be confirmed'}
        </p>
        <BookingButton action={plan.action} subject={plan.name} block />
      </div>
    </article>
  );
}
