/** Where a piece of content came from and whether the owner still needs to confirm it. */
export type VerificationStatus = 'existing-site' | 'third-party-source' | 'needs-verification' | 'placeholder';

export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export interface MediaAsset {
  /** Optional footage shown over the picture, which then serves as its poster. */
  video?: { mp4: string; webm?: string };
  /** CSS object position that keeps the subject visible when the picture is cropped. */
  position?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

/** A menu link that may open further levels. */
export interface NavItem extends Link {
  description?: string;
  children?: NavItem[];
}

export interface NavFeature {
  title: string;
  media: MediaAsset;
  meta: string[];
  href: string;
}

/** Top-level menu entry. Entries with a menu open a panel. */
export interface NavEntry extends Link {
  menu?: { title: string; items: NavItem[]; feature: NavFeature };
}

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
}

export interface SectionCopy {
  eyebrow?: string;
  title: string;
  /** Words of the title set in italic accent, as in the template. */
  titleAccent?: string;
  /** Words that follow the accent. */
  titleEnd?: string;
  body?: string;
}

export interface Cta extends SectionCopy {
  primary: Link;
  secondary?: Link;
  media?: MediaAsset;
}

export interface HeroContent extends SectionCopy {
  media: MediaAsset;
  primary: Link;
}

export interface Practice {
  id: string;
  title: string;
  group: 'Movement' | 'Sound';
  body: string;
  icon: IconName;
  media: MediaAsset;
  status: VerificationStatus;
}

export interface Feature {
  id: string;
  title: string;
  body: string;
  icon: IconName;
}

export type IconName =
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-down'
  | 'arrow-up-right'
  | 'chevron-down'
  | 'plus'
  | 'minus'
  | 'check'
  | 'star'
  | 'play'
  | 'pause'
  | 'lock'
  | 'lotus'
  | 'wave'
  | 'leaf'
  | 'people'
  | 'spark'
  | 'compass'
  | 'screen'
  | 'briefcase'
  | 'calendar'
  | 'clock'
  | 'pin'
  | 'mail'
  | 'phone'
  | 'close'
  | 'menu'
  | 'external';

export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  highlights: string[];
  audience: Array<'individuals' | 'organisations'>;
  icon: IconName;
  media: MediaAsset;
  status: VerificationStatus;
}

export interface Workshop {
  id: string;
  title: string;
  summary: string;
  modalities: string[];
  serviceSlug: string;
  media: MediaAsset;
  status: VerificationStatus;
}

export interface ProcessStep {
  id: string;
  title: string;
  body: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role?: string;
  /** Only testimonials with recorded consent are ever rendered. */
  consentConfirmed: boolean;
}

export interface CommunityItem {
  id: string;
  title: string;
  body: string;
  link?: Link;
  media: MediaAsset;
}

export interface OpeningHours {
  id: string;
  label: string;
  rows: Array<{ days: string; hours: string }>;
  note?: string;
}

export interface ContactDetail {
  id: string;
  label: string;
  /** null means the owner has not supplied a real value yet. */
  value: string | null;
  href?: string;
  icon: IconName;
}

export interface FooterColumn {
  title: string;
  links: Link[];
}

export interface SiteConfig {
  name: string;
  legalName: string | null;
  tagline: string;
  description: string;
  locale: string;
  region: string;
  communityUrl: string;
  existingSiteUrl: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  slug: 'privacy' | 'terms' | 'cookies';
  title: string;
  notice: string;
  sections: LegalSection[];
  seo: SeoMeta;
}

export interface GalleryItem {
  id: string;
  caption: string;
  media: MediaAsset;
}

export interface AccordionItem {
  id: string;
  title: string;
  body: string;
}

export type EnquiryAudience = 'individual' | 'organisation';

export interface EnquiryTopic {
  value: string;
  label: string;
}
