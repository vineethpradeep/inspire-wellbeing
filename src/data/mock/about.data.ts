import { ROUTES } from '@/constants/routes';
import type { AccordionItem, Cta, Feature, MediaAsset, SectionCopy, SeoMeta } from '@/types/content.types';
import { media } from './media.data';

export const aboutSeo: SeoMeta = {
  title: 'About us',
  description: 'The mission, philosophy, approach and community focus of Inspire Wellbeing.',
  path: ROUTES.about,
};

export const aboutPage: SectionCopy & { images: MediaAsset[] } = {
  eyebrow: 'About Inspire Wellbeing',
  title: 'Your destination for',
  titleAccent: 'holistic wellbeing',
  body: 'Wellbeing insights and holistic practices for practitioners, individuals and organisations.',
  images: [media.stillness, media.circle, media.growth],
};

export const mission = {
  title: 'Our mission',
  body: 'To connect wellbeing practitioners with organisations, creating enriching experiences that foster improved health and happiness for all.',
};

export const vision = {
  title: 'Our vision',
  body: 'A vision statement has not been published yet. It will appear here once Inspire Wellbeing confirms it.',
  pending: true,
};

export const philosophy: SectionCopy & { media: MediaAsset } = {
  eyebrow: 'Wellbeing philosophy',
  title: 'Skills you can',
  titleAccent: 'carry with you',
  body: 'We provide tailored Inspire Wellbeing workshops that equip participants with real-life skills and practices to uplift, maintain and sustain their overall wellness and wellbeing.',
  media: media.yogaLunge,
};

export const valuesCopy: SectionCopy = {
  eyebrow: 'Approach and values',
  title: 'What guides',
  titleAccent: 'our work',
};

export const values: Feature[] = [
  { id: 'holistic', title: 'Holistic approach', body: 'Movement, sound and everyday practice considered together.', icon: 'leaf' },
  { id: 'guidance', title: 'Guided sessions', body: 'Facilitators who support participants throughout.', icon: 'compass' },
  { id: 'custom', title: 'Customisable programmes', body: 'Experiences shaped around people and organisations.', icon: 'spark' },
  { id: 'community', title: 'Community focus', body: 'Wellbeing that grows through connection.', icon: 'people' },
];

export const impact: SectionCopy & { items: AccordionItem[] } = {
  eyebrow: 'Community impact',
  title: 'Sharing wellbeing',
  titleAccent: 'further',
  body: 'We work to spread wellbeing practices and knowledge to diverse groups, in person and online. Impact figures will be published once they have been verified.',
  items: [
    { id: 'outreach', title: 'Community outreach', body: 'Community engagement designed to spread wellness practices and knowledge to diverse populations.' },
    { id: 'online', title: 'Online community', body: 'A growing community on Skool where members support one another on their wellbeing journey.' },
    { id: 'organisations', title: 'Organisations', body: 'Workshops that help organisations contribute towards the goals of the Well-being of Future Generations (Wales) Act 2015.' },
  ],
};

/** Wording taken from Gerwyn Steele's own website; the profile link opens that site. */
export const facilitator: SectionCopy & { details: string[]; aspects: AccordionItem[]; media: MediaAsset; profile: Cta['primary'] } = {
  eyebrow: 'Multi-instrumentalist, sound healer and yoga instructor',
  title: 'Gerwyn',
  titleAccent: 'Steele',
  body: 'Gerwyn Steele is a multi-instrumentalist, sound healer, and yoga instructor based in South Wales.',
  details: [
    'He specialises in playing the handpan and didgeridoo, which he uses to create ambient, rhythmic, and meditative soundscapes.',
    'Based in the Swansea area of South Wales, where he leads many of his sessions and retreats.',
  ],
  aspects: [
    { id: 'music', title: 'Music', body: 'He performs live and records music, found on all streaming platforms. Often inspired by natural settings in the Welsh countryside, such as the coast, woodland and mountains, he uses music as a medium for meditation, self expression and growth.' },
    { id: 'sound-healing', title: 'Sound healing', body: 'Gerwyn uses sound therapy, with a focus on the healing vibrations of the didgeridoo and soothing sounds of the handpan, to help clear energetic and emotional stagnation.' },
    { id: 'yoga-retreats', title: 'Yoga and retreats', body: 'He offers yoga classes, workshops and 1-2-1s, including Hatha and Vinyasa style yoga, as well as retreats that combine yoga, handpan music and nature.' },
    { id: 'nature', title: 'Spirituality and nature', body: 'Much of his work is centred on themes of nature, mindfulness and breathwork, promoting reconnecting with oneself and nature through his music and practices.' },
  ],
  media: media.gerwyn,
  profile: { label: 'View Gerwyn’s profile', href: 'https://gerwynsteele.vercel.app/', external: true },
};

/** Factual summary of the Act. Source: Welsh Government. */
export const futureGenerationsAct = {
  title: 'The seven well-being goals',
  intro: 'The Well-being of Future Generations (Wales) Act 2015 sets seven national well-being goals.',
  goals: [
    'A prosperous Wales',
    'A resilient Wales',
    'A healthier Wales',
    'A more equal Wales',
    'A Wales of cohesive communities',
    'A Wales of vibrant culture and thriving Welsh language',
    'A globally responsible Wales',
  ],
  source: { label: 'Read about the Act on GOV.WALES', href: 'https://www.gov.wales/well-being-future-generations-wales', external: true },
};
