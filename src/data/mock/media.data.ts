import type { MediaAsset } from '@/types/content.types';

/**
 * Pictures and footage, from three sources: photographs of Gerwyn Steele (his property,
 * from gerwynsteele.vercel.app), third-party stock under the Pexels and Mixkit licences,
 * and drawings made for this project. Stock pictures do not show Inspire Wellbeing people
 * or premises. Sources are recorded in docs/ASSET_ATTRIBUTION.md.
 */
const art = (name: string, alt: string, width = 1600, height = 1100): MediaAsset => ({
  src: `/assets/images/${name}.svg`,
  alt,
  width,
  height,
});

const photo = (path: string, alt: string, width = 2000, height = 1334): MediaAsset => ({
  src: `/assets/images/${path}.jpg`,
  alt,
  width,
  height,
});

/** Gerwyn Steele's own photographs. `position` keeps the subject in cropped frames. */
const own = (name: string, alt: string, width: number, height: number, position?: string): MediaAsset => ({
  ...photo(`gerwyn/${name}`, alt, width, height),
  position,
});

/** Muted looping footage with its first frame as the poster. */
const footage = (folder: string, name: string, alt: string): MediaAsset => ({
  ...photo(`posters/${name}`, alt, 1280, 720),
  video: { mp4: `/assets/videos/${folder}/${name}.mp4`, webm: `/assets/videos/${folder}/${name}.webm` },
});

const instruments = own('didgeridoos', 'Didgeridoos resting beside a mandala cloth, ready for a sound session', 1600, 900, '60% 50%');
const sittingCircle = photo('community/circle', 'A group sitting in a circle on the floor of a sunlit room', 2000, 1336);

/** One entry per place an image is used, so each can be replaced on its own. */
export const media = {
  hero: footage('hero', 'sunrise-silhouette', 'Silhouette of a person with hands together against a rising sun'),
  band: footage('wellbeing', 'yoga-practice', 'Three people stretching on mats in a bright studio'),
  sound: instruments,
  stillness: art('stillness', 'Abstract artwork of balanced stones'),
  circle: sittingCircle,
  growth: art('growth', 'Abstract artwork of leaves unfolding from a stem'),
  weave: art('weave', 'Abstract artwork of woven arches'),
  yoga: own('yoga-low-lunge', 'Gerwyn Steele in a deep low lunge on a yoga mat', 1600, 1067, '35% 50%'),
  yogaLunge: own('yoga-lunge', 'Gerwyn Steele holding a twisting lunge on a yoga mat', 1600, 1067, '30% 50%'),
  wingChun: own('wing-chun', 'Gerwyn Steele practising Wing Chun hand techniques with a student', 1065, 1400, '50% 30%'),
  handpan: own('handpan-and-didgeridoo', 'Gerwyn Steele playing handpan and didgeridoo together', 640, 424, '60% 50%'),
  didgeridoo: own('didgeridoo-stage', 'Gerwyn Steele seated on stage playing a didgeridoo', 1152, 1152, '40% 40%'),
  about: own('yoga-kneeling', 'Gerwyn Steele kneeling in a calm seated posture on a yoga mat', 1600, 1067, '65% 50%'),
  gerwyn: own('portrait', 'Gerwyn Steele on the seafront with his dog', 1050, 1400, '50% 40%'),
  workshop: own('group-workshop', 'Participants resting on mats during an Inspire Wellbeing workshop', 480, 848, '50% 70%'),
  corporate: photo('corporate/team-meditation', 'Colleagues meditating, seated along a white brick wall'),
  community: sittingCircle,
  future: photo('nature/llyn-padarn', 'A lone tree standing in Llyn Padarn, a lake in north Wales', 2000, 1330),
  process: photo('nature/pen-y-fan-sunrise', 'Sunrise seen from rocky ground on Pen y Fan in south Wales', 2000, 1500),
  footer: art('night', 'Illustration of hills under an evening sky', 1600, 900),
} as const;
