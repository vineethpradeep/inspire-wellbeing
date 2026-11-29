import { ROUTES } from '@/constants/routes';
import type { Cta, FooterColumn, Link } from '@/types/content.types';
import { media } from './media.data';
import { siteConfig } from './site-config.data';

export const footerCta: Cta = {
  title: 'Your journey to',
  titleAccent: 'wellbeing',
  titleEnd: 'starts here',
  primary: { label: 'Make an enquiry', href: `${ROUTES.contact}#enquiry` },
  media: media.footer,
};

export const footerIntro = 'We are dedicated to promoting holistic wellbeing through workshops and community engagement.';

export const footerColumns: FooterColumn[] = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: ROUTES.home },
      { label: 'About us', href: ROUTES.about },
      { label: 'Services', href: ROUTES.services },
      { label: 'Workshops', href: ROUTES.workshops },
      { label: 'Community', href: ROUTES.community },
      { label: 'Gallery', href: ROUTES.gallery },
    ],
  },
  {
    title: 'Booking',
    links: [
      { label: 'Booking calendar', href: ROUTES.timetable },
      { label: 'Memberships', href: ROUTES.memberships },
      { label: 'Your account', href: ROUTES.account },
      { label: 'Contact', href: ROUTES.contact },
    ],
  },
];

export const legalLinks: Link[] = [
  { label: 'Privacy policy', href: ROUTES.privacy },
  { label: 'Terms and conditions', href: ROUTES.terms },
  { label: 'Cookie preferences', href: ROUTES.cookies },
];

/** Only profiles that are known to belong to the organisation. */
export const socialLinks: Link[] = [{ label: 'Skool', href: siteConfig.communityUrl, external: true }];

export const copyrightNotice =
  'All rights reserved by the respective copyright holders. Photographs of Gerwyn Steele are his own. Stock photographs and video do not show Inspire Wellbeing participants or premises.';
