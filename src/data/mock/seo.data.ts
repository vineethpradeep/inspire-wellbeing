import { ROUTES } from '@/constants/routes';
import type { SeoMeta } from '@/types/content.types';
import { aboutSeo } from './about.data';
import { communitySeo } from './community.data';
import { contactSeo } from './contact.data';
import { gallerySeo } from './gallery.data';
import { homeSeo } from './home.data';
import { servicesSeo } from './services.data';
import { workshopsSeo } from './workshops.data';

export const timetablePage = {
  eyebrow: 'Booking calendar',
  title: 'Choose a',
  titleAccent: 'session',
  body: 'Pick a day, check availability and continue to booking.',
};

export const membershipsPage = {
  eyebrow: 'Memberships',
  title: 'Memberships and',
  titleAccent: 'passes',
  body: 'Plans are bought and managed through TeamUp, our booking provider.',
};

export const accountPage = {
  eyebrow: 'Your account',
  title: 'Manage your',
  titleAccent: 'bookings',
  body: 'Your account lives on TeamUp. Existing customers keep the same sign-in.',
};

export const pageSeo = {
  home: homeSeo,
  about: aboutSeo,
  services: servicesSeo,
  workshops: workshopsSeo,
  community: communitySeo,
  contact: contactSeo,
  gallery: gallerySeo,
  timetable: { title: 'Booking calendar', description: 'Calendar of Inspire Wellbeing classes and workshops, with availability and booking.', path: ROUTES.timetable },
  memberships: { title: 'Memberships and passes', description: 'Memberships, passes and plans for Inspire Wellbeing sessions.', path: ROUTES.memberships },
  account: { title: 'Your booking account', description: 'Sign in and manage Inspire Wellbeing bookings and memberships on TeamUp.', path: ROUTES.account },
} satisfies Record<string, SeoMeta>;
