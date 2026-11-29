import { ROUTES } from '@/constants/routes';
import type { ContactDetail, EnquiryTopic, Link, SectionCopy, SeoMeta } from '@/types/content.types';
import { siteConfig } from './site-config.data';

export const contactSeo: SeoMeta = {
  title: 'Contact and enquiries',
  description: 'Contact Inspire Wellbeing about workshops, sound sessions, coaching or organisational wellbeing programmes.',
  path: ROUTES.contact,
};

export const contactPage: SectionCopy = {
  eyebrow: 'Contact',
  title: 'Get in',
  titleAccent: 'touch',
  body: 'Tell us whether you are enquiring for yourself or for an organisation.',
};

/** The existing site only publishes template placeholders, so no values are shown. */
export const contactDetails: ContactDetail[] = [
  { id: 'email', label: 'Email', value: null, icon: 'mail' },
  { id: 'phone', label: 'Phone', value: null, icon: 'phone' },
  { id: 'address', label: 'Address', value: null, icon: 'pin' },
];

export const externalLinks: Link[] = [
  { label: 'Inspire Wellbeing community on Skool', href: siteConfig.communityUrl, external: true },
  { label: 'Well-being of Future Generations Act', href: 'https://www.gov.wales/well-being-future-generations-wales', external: true },
];

export const enquiryTopics: EnquiryTopic[] = [
  { value: 'workshop', label: 'Workshops' },
  { value: 'sound', label: 'Sound healing sessions' },
  { value: 'coaching', label: 'Wellness coaching' },
  { value: 'corporate', label: 'Corporate wellness programmes' },
  { value: 'community', label: 'Community outreach' },
  { value: 'testimonial', label: 'Share a testimonial' },
  { value: 'other', label: 'Something else' },
];

export const enquiryFormCopy = {
  title: 'Send an enquiry',
  demoNotice: 'Demonstration form: nothing is sent or stored. Inspire Wellbeing will not receive this message.',
  successTitle: 'Demonstration complete. Nothing was sent.',
  successBody: 'Your details passed the form checks and were then discarded. To contact the organisation today, use the community on Skool.',
};
