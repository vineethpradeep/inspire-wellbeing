import { ROUTES } from '@/constants/routes';
import type { Practice, SectionCopy } from '@/types/content.types';
import { media } from './media.data';

export const practicesCopy: SectionCopy = {
  eyebrow: 'Movement and sound',
  title: 'Find a',
  titleAccent: 'practice',
  titleEnd: 'that suits the way you want to feel',
  body: 'Our workshops bring movement and sound together.',
};

/** Practices named on the existing site. Descriptions await owner confirmation. */
export const practices: Practice[] = [
  { id: 'yoga', title: 'Yoga', group: 'Movement', body: 'Movement and breath within our workshops, at the pace of the group.', icon: 'lotus', media: media.yoga, status: 'needs-verification' },
  { id: 'wing-chun', title: 'Wing Chun', group: 'Movement', body: 'The movement principles of Wing Chun Kung Fu, introduced step by step.', icon: 'compass', media: media.wingChun, status: 'needs-verification' },
  { id: 'handpan', title: 'Handpan', group: 'Sound', body: 'Resonant handpan playing as part of our sound sessions.', icon: 'wave', media: media.handpan, status: 'needs-verification' },
  { id: 'didgeridoo', title: 'Didgeridoo', group: 'Sound', body: 'The low, continuous tones of the didgeridoo in our sound sessions.', icon: 'spark', media: media.didgeridoo, status: 'needs-verification' },
];

export const practiceHref = (id: string) => `${ROUTES.workshops}#${id}`;
