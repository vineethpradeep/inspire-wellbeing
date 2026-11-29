import { ROUTES } from '@/constants/routes';
import type { SectionCopy, SeoMeta, Service } from '@/types/content.types';
import { media } from './media.data';

export const servicesSeo: SeoMeta = {
  title: 'Wellbeing services',
  description: 'Workshops, sound healing sessions, wellness coaching, corporate programmes, community outreach and online resources from Inspire Wellbeing.',
  path: ROUTES.services,
};

export const servicesPage: SectionCopy = {
  eyebrow: 'Services',
  title: 'Ways to work',
  titleAccent: 'with us',
  body: 'Six ways to bring movement, sound and practical wellbeing into your life or your organisation.',
};

export const services: Service[] = [
  {
    slug: 'inspire-wellbeing-workshops',
    title: 'Inspire Wellbeing workshops',
    summary: 'Tailored workshops combining movement and sound, designed with the Future Generations Act in mind.',
    description: [
      'Our tailored workshops incorporate both movement and sound modalities to equip practitioners with the skills to maintain their wellbeing.',
      'The organisation states that the workshops meet the criteria set out by the Well-being of Future Generations (Wales) Act 2015.',
    ],
    highlights: ['Movement and sound modalities', 'Tailored to the group', 'For practitioners, individuals and organisations'],
    audience: ['individuals', 'organisations'],
    icon: 'spark',
    media: media.workshop,
    status: 'needs-verification',
  },
  {
    slug: 'sound-healing-sessions',
    title: 'Sound healing sessions',
    summary: 'Curated soundscapes intended to support relaxation and mental clarity.',
    description: [
      'Experience specially curated soundscapes, intended to support relaxation and mental clarity.',
      'Sound sessions draw on instruments including handpan and didgeridoo.',
    ],
    highlights: ['Curated soundscapes', 'Handpan and didgeridoo', 'Time to slow down'],
    audience: ['individuals', 'organisations'],
    icon: 'wave',
    media: media.sound,
    status: 'needs-verification',
  },
  {
    slug: 'wellness-coaching',
    title: 'Wellness coaching',
    summary: 'Personalised guidance with a holistic approach to your wellbeing journey.',
    description: [
      'Receive personalised guidance from our wellness coaches, who focus on holistic approaches to support your wellbeing journey.',
    ],
    highlights: ['Personalised guidance', 'Holistic approach'],
    audience: ['individuals'],
    icon: 'compass',
    media: media.stillness,
    status: 'needs-verification',
  },
  {
    slug: 'corporate-wellness-programmes',
    title: 'Corporate wellness programmes',
    summary: 'Workplace wellbeing initiatives delivered through interactive workshops.',
    description: [
      'Implement workplace wellness initiatives that support employee wellbeing and productivity through interactive workshops.',
      'Each programme starts with a consultation about your organisation’s needs and goals.',
    ],
    highlights: ['Consultation first', 'Customised programme design', 'Feedback and evaluation'],
    audience: ['organisations'],
    icon: 'briefcase',
    media: media.corporate,
    status: 'existing-site',
  },
  {
    slug: 'community-outreach',
    title: 'Community outreach',
    summary: 'Community engagement that shares wellbeing practices with diverse groups.',
    description: [
      'Take part in our community engagement work, designed to spread wellness practices and knowledge to diverse groups.',
    ],
    highlights: ['Community engagement', 'Open to diverse groups'],
    audience: ['individuals', 'organisations'],
    icon: 'people',
    media: media.circle,
    status: 'existing-site',
  },
  {
    slug: 'online-resources-and-webinars',
    title: 'Online resources and webinars',
    summary: 'Resources and webinars to help you bring wellbeing practices into daily life.',
    description: [
      'Access our library of online resources, including webinars that guide you in integrating wellness practices into your daily life.',
    ],
    highlights: ['Online library', 'Webinars', 'Learn at your own pace'],
    audience: ['individuals', 'organisations'],
    icon: 'screen',
    media: media.growth,
    status: 'needs-verification',
  },
];
