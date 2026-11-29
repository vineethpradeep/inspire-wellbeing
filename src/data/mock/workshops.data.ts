import { ROUTES } from '@/constants/routes';
import type { SectionCopy, SeoMeta, Workshop } from '@/types/content.types';
import { media } from './media.data';

export const workshopsSeo: SeoMeta = {
  title: 'Workshops and experiences',
  description: 'Movement and sound-based wellbeing workshops from Inspire Wellbeing for individuals, practitioners and organisations.',
  path: ROUTES.workshops,
};

export const workshopsPage: SectionCopy = {
  eyebrow: 'Workshops',
  title: 'Workshops and',
  titleAccent: 'experiences',
  body: 'Engaging workshops, tailored experiences and facilitators who guide each session.',
};

export const workshops: Workshop[] = [
  {
    id: 'inspire-method',
    title: 'Inspire Wellbeing workshop',
    summary: 'Movement and sound together, tailored to the group.',
    modalities: ['Movement', 'Sound'],
    serviceSlug: 'inspire-wellbeing-workshops',
    media: media.community,
    status: 'needs-verification',
  },
  {
    id: 'movement-series',
    title: 'Movement workshop series',
    summary: 'A series of movement-led workshops drawing on yoga and Wing Chun Kung Fu.',
    modalities: ['Yoga', 'Wing Chun'],
    serviceSlug: 'inspire-wellbeing-workshops',
    media: media.yogaLunge,
    status: 'needs-verification',
  },
  {
    id: 'sound-session',
    title: 'Sound healing session',
    summary: 'Soundscapes with handpan and didgeridoo.',
    modalities: ['Sound'],
    serviceSlug: 'sound-healing-sessions',
    media: media.handpan,
    status: 'needs-verification',
  },
];
