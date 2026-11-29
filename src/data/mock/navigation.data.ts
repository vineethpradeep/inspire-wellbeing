import { ROUTES } from '@/constants/routes';
import type { Link, NavEntry, NavItem } from '@/types/content.types';
import { media } from './media.data';
import { practiceHref, practices } from './practices.data';
import { services } from './services.data';
import { siteConfig } from './site-config.data';

const enquiry = (audience: 'individual' | 'organisation') => `${ROUTES.contact}?audience=${audience}#enquiry`;

/** Movement and Sound, each with its practices: the deepest level of the menu. */
const practiceTree: NavItem[] = (['Movement', 'Sound'] as const).map((group) => ({
  label: group,
  href: practiceHref(practices.find((practice) => practice.group === group)!.id),
  children: practices.filter((practice) => practice.group === group).map((practice) => ({ label: practice.title, href: practiceHref(practice.id) })),
}));

const serviceChildren: Record<string, NavItem[]> = {
  'inspire-wellbeing-workshops': practiceTree,
  'sound-healing-sessions': [
    { label: 'Handpan', href: practiceHref('handpan') },
    { label: 'Didgeridoo', href: practiceHref('didgeridoo') },
    { label: 'Booking calendar', href: ROUTES.timetable },
  ],
  'wellness-coaching': [{ label: 'Enquire about coaching', href: enquiry('individual') }],
  'corporate-wellness-programmes': [
    { label: 'How we deliver a workshop', href: `${ROUTES.home}#process` },
    { label: 'Enquire for your organisation', href: enquiry('organisation') },
  ],
  'online-resources-and-webinars': [{ label: 'Community on Skool', href: siteConfig.communityUrl, external: true }],
};

export const primaryNavigation: NavEntry[] = [
  { label: 'Home', href: ROUTES.home },
  {
    label: 'About us',
    href: ROUTES.about,
    menu: {
      title: 'About Inspire',
      items: [
        { label: 'Our story', href: ROUTES.about, description: 'Who we are and the people we work with.' },
        {
          label: 'Purpose',
          href: `${ROUTES.about}#mission`,
          description: 'What we are working towards.',
          children: [
            { label: 'Mission and vision', href: `${ROUTES.about}#mission` },
            { label: 'Wellbeing philosophy', href: `${ROUTES.about}#philosophy` },
            { label: 'Approach and values', href: `${ROUTES.about}#values` },
          ],
        },
        { label: 'Community impact', href: `${ROUTES.about}#impact`, description: 'How we share wellbeing further.' },
        { label: 'Future Generations Act', href: `${ROUTES.about}#future-generations`, description: 'The seven national well-being goals for Wales.' },
      ],
      feature: { title: 'Healthier people, stronger communities', media: media.about, meta: ['Movement', 'Sound'], href: ROUTES.about },
    },
  },
  {
    label: 'Services',
    href: ROUTES.services,
    menu: {
      title: 'Wellbeing services',
      items: [
        { label: 'All services', href: ROUTES.services, description: 'Everything we offer, in one place.' },
        ...services.map((service) => ({
          label: service.title,
          href: ROUTES.service(service.slug),
          description: service.summary,
          children: serviceChildren[service.slug],
        })),
      ],
      feature: { title: 'Wellbeing programmes for your workplace', media: media.corporate, meta: ['Consultation', 'Tailored design'], href: enquiry('organisation') },
    },
  },
  {
    label: 'Booking',
    href: ROUTES.timetable,
    menu: {
      title: 'Book with us',
      items: [
        { label: 'Booking calendar', href: ROUTES.timetable, description: 'Choose a day to see its sessions.' },
        { label: 'Workshops and experiences', href: ROUTES.workshops, description: 'Movement and sound-based workshops.', children: practiceTree },
        { label: 'Memberships and passes', href: ROUTES.memberships, description: 'Ways to attend regularly.' },
        { label: 'My bookings and account', href: ROUTES.account, description: 'Manage your bookings on TeamUp.' },
      ],
      feature: { title: 'Make time for your wellbeing', media: media.sound, meta: ['Workshops', 'Sound sessions'], href: ROUTES.timetable },
    },
  },
  {
    label: 'Community',
    href: ROUTES.community,
    menu: {
      title: 'Stay connected',
      items: [
        { label: 'Our community', href: ROUTES.community, description: 'Outreach, workshops and membership.' },
        { label: 'Gallery', href: ROUTES.gallery, description: 'Moments of movement, sound and community.' },
        { label: 'Online community on Skool', href: siteConfig.communityUrl, external: true, description: 'Members support one another online.' },
      ],
      feature: { title: 'Keep the practice going together', media: media.community, meta: ['Online', 'Peer support'], href: ROUTES.community },
    },
  },
  { label: 'Contact', href: ROUTES.contact },
];

export const headerCta: Link = { label: 'Book a session', href: ROUTES.timetable };
