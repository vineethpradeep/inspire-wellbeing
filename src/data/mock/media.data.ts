import type { MediaAsset } from '@/types/content.types';

/**
 * Pictures and footage. Photographs and video are third-party stock under the Pexels and
 * Mixkit licences; they do not show Inspire Wellbeing people or premises. Drawings were
 * made for this project. Sources are recorded in docs/ASSET_ATTRIBUTION.md.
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

/** Muted looping footage with its first frame as the poster. */
const footage = (folder: string, name: string, alt: string): MediaAsset => ({
  ...photo(`posters/${name}`, alt, 1280, 720),
  video: { mp4: `/assets/videos/${folder}/${name}.mp4`, webm: `/assets/videos/${folder}/${name}.webm` },
});

const soundBath = photo('sound-healing/sound-bath', 'People lying on mats during a sound bath with gongs and singing bowls');
const sittingCircle = photo('community/circle', 'A group sitting in a circle on the floor of a sunlit room', 2000, 1336);

/** One entry per place an image is used, so each can be replaced on its own. */
export const media = {
  hero: footage('hero', 'sunrise-silhouette', 'Silhouette of a person with hands together against a rising sun'),
  band: footage('wellbeing', 'yoga-practice', 'Three people stretching on mats in a bright studio'),
  stretch: photo('posters/yoga-practice', 'Three people stretching on mats in a bright studio', 1280, 720),
  sound: soundBath,
  stillness: art('stillness', 'Abstract artwork of balanced stones'),
  circle: sittingCircle,
  growth: art('growth', 'Abstract artwork of leaves unfolding from a stem'),
  weave: art('weave', 'Abstract artwork of woven arches'),
  yoga: photo('yoga/studio-class', 'People sitting cross-legged on mats in a studio with large windows'),
  wingChun: art('wing-chun', 'Illustration of a Wing Chun wooden training dummy'),
  handpan: photo('sound-healing/handpan-hands', 'Hands resting on a handpan over a patterned rug', 1400, 2100),
  didgeridoo: photo('sound-healing/didgeridoo', 'A person sitting in a meadow holding a didgeridoo'),
  about: art('stillness', 'Abstract artwork of balanced stones'),
  corporate: photo('corporate/team-meditation', 'Colleagues meditating, seated along a white brick wall'),
  community: sittingCircle,
  future: photo('nature/llyn-padarn', 'A lone tree standing in Llyn Padarn, a lake in north Wales', 2000, 1330),
  process: photo('nature/pen-y-fan-sunrise', 'Sunrise seen from rocky ground on Pen y Fan in south Wales', 2000, 1500),
  footer: art('night', 'Illustration of hills under an evening sky', 1600, 900),
} as const;
