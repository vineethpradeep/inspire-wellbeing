import { ROUTES } from '@/constants/routes';
import type { Cta, Feature, HeroContent, MediaAsset, ProcessStep, SectionCopy, SeoMeta } from '@/types/content.types';
import { media } from './media.data';
import { siteConfig } from './site-config.data';

export const homeSeo: SeoMeta = {
  title: 'Movement and sound-based wellbeing workshops',
  description: siteConfig.description,
  path: ROUTES.home,
};

export const hero: HeroContent = {
  eyebrow: siteConfig.tagline,
  title: 'Movement and',
  titleAccent: 'sound',
  titleEnd: 'for wellbeing',
  body: 'We empower individuals, wellbeing practitioners and organisations through transformative movement and sound-based wellbeing workshops.',
  media: media.hero,
  primary: { label: 'Join a workshop', href: ROUTES.timetable },
};

/** Footage for the widening picture band. */
export const band: MediaAsset = media.band;

export const introduction: SectionCopy & { link: { label: string; href: string } } = {
  eyebrow: 'About us',
  title: 'Healthier people,',
  titleAccent: 'stronger communities',
  body: 'Our workshops support healthier people and stronger communities, and help organisations contribute towards the goals of the Well-being of Future Generations (Wales) Act 2015.',
  link: { label: 'More about us', href: ROUTES.about },
};

export const marquee = {
  label: 'Our practices',
  items: ['Yoga', 'Wing Chun', 'Handpan', 'Didgeridoo', 'Sound healing', 'Wellness coaching', 'Community outreach'],
};

export const servicesOverview: SectionCopy = {
  eyebrow: 'Wellbeing services',
  title: 'Find the support that',
  titleAccent: 'fits you',
  body: 'Workshops, sound sessions, coaching and programmes for individuals and organisations.',
};

export const futureGenerations: SectionCopy & { features: Feature[]; media: MediaAsset; tag: string } = {
  eyebrow: 'Future Generations Act 2015',
  title: 'Wellbeing with the',
  titleAccent: 'future in mind',
  body: 'Inspire Wellbeing states that its workshops are designed to satisfy the criteria set out by the Future Generations Act.',
  features: [
    { id: 'people', title: 'Healthier people', body: 'Practical principles of wellbeing that participants can use.', icon: 'leaf' },
    { id: 'communities', title: 'Stronger communities', body: 'Engaging, supportive sessions that bring people together.', icon: 'people' },
    { id: 'organisations', title: 'Organisational goals', body: 'Helping organisations contribute towards the goals of the Act.', icon: 'compass' },
  ],
  media: media.future,
  tag: 'Designed with Wales in mind',
};

export const corporate: Cta & { points: string[]; pointMedia: MediaAsset[] } = {
  eyebrow: 'For organisations',
  title: 'Corporate wellbeing',
  titleAccent: 'programmes',
  body: 'Workplace wellness initiatives that support employee wellbeing and productivity through interactive workshops.',
  points: ['Consultation about your needs and goals', 'A programme designed around your objectives', 'Feedback, evaluation and ongoing support'],
  primary: { label: 'Enquire for your organisation', href: `${ROUTES.contact}?audience=organisation#enquiry` },
  secondary: { label: 'About the programmes', href: ROUTES.service('corporate-wellness-programmes') },
  media: media.corporate,
  pointMedia: [media.corporate, media.process, media.circle],
};

export const processCopy: SectionCopy & { images: MediaAsset[] } = {
  eyebrow: 'How we work',
  title: 'From first conversation to',
  titleAccent: 'follow-up',
  body: 'How we approach workshop planning.',
  images: [media.process, media.community],
};

export const processSteps: ProcessStep[] = [
  { id: 'consultation', title: 'Initial consultation', body: 'We begin with a consultation to understand your organisation’s specific needs and goals regarding wellbeing.' },
  { id: 'design', title: 'Programme design', body: 'Our team designs a customised programme that aligns with your objectives and engages participants effectively.' },
  { id: 'delivery', title: 'Implementation', body: 'We deliver the workshop, ensuring an interactive and supportive environment for all participants.' },
  { id: 'feedback', title: 'Feedback, evaluation and ongoing support', body: 'Participants share their experiences, and we assess the programme’s effectiveness, making adjustments as necessary.' },
];

export const testimonialsCopy: SectionCopy = {
  eyebrow: 'Testimonials',
  title: 'Stories from our',
  titleAccent: 'community',
};

export const membershipCta: Cta = {
  eyebrow: 'Community membership',
  title: 'Keep the practice',
  titleAccent: 'going',
  body: 'Our online community on Skool supports members on their wellbeing journey, with access at any time.',
  primary: { label: 'Join on Skool', href: siteConfig.communityUrl, external: true },
  secondary: { label: 'Memberships and passes', href: ROUTES.memberships },
  media: media.community,
};

export const scheduleCopy: SectionCopy = {
  eyebrow: 'Workshops and experiences',
  title: 'Coming up on the',
  titleAccent: 'schedule',
  body: 'Choose a session to see its details, or open the booking calendar.',
};
