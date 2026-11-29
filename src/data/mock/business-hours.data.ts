import type { OpeningHours } from '@/types/content.types';

/**
 * The existing site shows two different weekday times ("9 AM - 5 PM" on the home
 * page and "7.00 - 8.00" in the header). The home page value is used until the owner confirms.
 */
export const openingHours: OpeningHours[] = [
  {
    id: 'in-person',
    label: 'In person',
    rows: [{ days: 'Monday to Friday', hours: '9:00 to 17:00' }],
    note: 'Please confirm times before travelling.',
  },
  {
    id: 'online',
    label: 'Online community (Skool)',
    rows: [{ days: 'Monday to Sunday', hours: '24-hour access' }],
  },
];
