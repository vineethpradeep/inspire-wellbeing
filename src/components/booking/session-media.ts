import { media } from '@/data/mock/media.data';
import type { BookingSession } from '@/types/booking.types';
import type { MediaAsset } from '@/types/content.types';

export interface SessionPictures {
  /** The picture used wherever a session shows only one. */
  main: MediaAsset;
  /** A second picture of the same kind of session, when a suitable one exists. */
  detail?: MediaAsset;
}

const movement: SessionPictures = { main: media.stretch, detail: media.yoga };
const sound: SessionPictures = { main: media.handpan, detail: media.sound };

/** Pictures that match a session's subject. Providers supply no imagery. */
export function sessionMedia(session: BookingSession): SessionPictures {
  const title = session.title.toLowerCase();
  // No photograph of Wing Chun is available, so its drawing stands alone.
  if (title.includes('wing chun')) return { main: media.wingChun };
  if (title.includes('yoga')) return movement;
  if (title.includes('didgeridoo')) return { main: media.didgeridoo, detail: media.sound };
  if (title.includes('handpan')) return sound;
  if (session.category === 'Movement') return movement;
  if (session.category === 'Sound') return sound;
  return { main: media.circle, detail: media.handpan };
}
