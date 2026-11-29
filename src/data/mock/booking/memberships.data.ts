import type { MembershipPlan } from '@/types/booking.types';

/** Sample plans for layout only. Names and terms are not real offers. */
export const mockMemberships: MembershipPlan[] = [
  { id: 'sample-pack', name: 'Sample session pack', type: 'pack', price: null, description: 'Shows how a pack of sessions will appear.', action: { type: 'demo', label: 'Preview purchase' } },
  { id: 'sample-recurring', name: 'Sample monthly plan', type: 'recurring_plan', price: null, description: 'Shows how a recurring membership will appear.', action: { type: 'demo', label: 'Preview purchase' } },
  { id: 'sample-prepaid', name: 'Sample prepaid plan', type: 'prepaid_plan', price: null, description: 'Shows how a prepaid plan will appear.', action: { type: 'demo', label: 'Preview purchase' } },
];
