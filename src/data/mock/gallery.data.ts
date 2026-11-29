import { ROUTES } from '@/constants/routes';
import type { GalleryItem, SectionCopy, SeoMeta } from '@/types/content.types';
import { media } from './media.data';

export const gallerySeo: SeoMeta = {
  title: 'Gallery',
  description: 'A visual space for Inspire Wellbeing workshops and community moments.',
  path: ROUTES.gallery,
};

export const galleryPage: SectionCopy = {
  eyebrow: 'Gallery',
  title: 'Moments of',
  titleAccent: 'calm',
  body: 'Photographs of Gerwyn Steele and his workshops, shown with stock pictures and drawings. Stock pictures do not show our workshops or participants.',
};

export const galleryItems: GalleryItem[] = [
  { id: 'yoga', caption: 'Yoga', media: media.yoga },
  { id: 'yoga-lunge', caption: 'Yoga posture', media: media.yogaLunge },
  { id: 'kneeling', caption: 'Stillness', media: media.about },
  { id: 'wing-chun', caption: 'Wing Chun', media: media.wingChun },
  { id: 'handpan', caption: 'Handpan', media: media.handpan },
  { id: 'didgeridoo', caption: 'Didgeridoo', media: media.didgeridoo },
  { id: 'instruments', caption: 'Healing instruments', media: media.sound },
  { id: 'community', caption: 'Community', media: media.community },
  { id: 'corporate', caption: 'Corporate sessions', media: media.corporate },
  { id: 'process', caption: 'Your journey', media: media.process },
  { id: 'workshop', caption: 'Workshops', media: media.workshop },
  { id: 'nature', caption: 'Nature in Wales', media: media.future },
];
