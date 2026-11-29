import { ROUTES } from '@/constants/routes';
import type { CommunityItem, SectionCopy, SeoMeta } from '@/types/content.types';
import { media } from './media.data';
import { siteConfig } from './site-config.data';

export const communitySeo: SeoMeta = {
  title: 'Community',
  description: 'Join the Inspire Wellbeing community: outreach, accessible workshops and an online community on Skool.',
  path: ROUTES.community,
};

export const communityPage: SectionCopy = {
  eyebrow: 'Community',
  title: 'Wellbeing is better',
  titleAccent: 'together',
  body: 'Workshops for individuals and organisations, with an online community to support one another.',
};

export const communityItems: CommunityItem[] = [
  {
    id: 'skool',
    title: 'Online community',
    body: 'Support and assist one another on the wellbeing journey in our community on Skool.',
    link: { label: 'Visit on Skool', href: siteConfig.communityUrl, external: true },
    media: media.circle,
  },
  {
    id: 'outreach',
    title: 'Community outreach',
    body: 'Engagement designed to spread wellness practices and knowledge to diverse groups.',
    link: { label: 'About outreach', href: ROUTES.service('community-outreach') },
    media: media.growth,
  },
  {
    id: 'accessible',
    title: 'Accessible workshops',
    body: 'We offer our workshops to individuals and organisations.',
    link: { label: 'See workshops', href: ROUTES.workshops },
    media: media.workshop,
  },
];

export const communityMembership: SectionCopy & { points: string[]; note: string } = {
  eyebrow: 'Membership',
  title: 'Member',
  titleAccent: 'access',
  body: 'The community is a private group on Skool. Joining, payment and account management all happen on Skool.',
  points: ['Online access at any time', 'Movement and sound resources', 'Peer support'],
  note: 'Current price and any trial period are shown on Skool before you join.',
};
