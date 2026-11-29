/**
 * Data-access abstraction for site content. Pages depend on this interface only,
 * so an API or CMS implementation can replace the mock without changing components.
 */
import * as mock from '@/data/mock';
import type { SectionCopy, SeoMeta, Service, Testimonial } from '@/types/content.types';

export type SeoPage = 'home' | 'about' | 'services' | 'workshops' | 'community' | 'contact' | 'gallery' | 'timetable' | 'memberships' | 'account';

export interface ContentService {
  getSiteConfig(): Promise<typeof mock.siteConfig>;
  getSeo(page: SeoPage): Promise<SeoMeta>;
  getChrome(): Promise<ChromeContent>;
  getHome(): Promise<HomeContent>;
  getAbout(): Promise<AboutContent>;
  getServices(): Promise<Service[]>;
  getService(slug: string): Promise<Service | null>;
  getServicesPage(): Promise<typeof mock.servicesPage>;
  getWorkshops(): Promise<{ page: typeof mock.workshopsPage; items: typeof mock.workshops; practices: typeof mock.practices }>;
  getCommunity(): Promise<CommunityContent>;
  getContact(): Promise<ContactContent>;
  getTestimonials(): Promise<Testimonial[]>;
  getGallery(): Promise<{ page: typeof mock.galleryPage; items: typeof mock.galleryItems }>;
  getBookingPage(page: 'timetable' | 'memberships' | 'account'): Promise<SectionCopy>;
  getLegalDocument(slug: keyof typeof mock.legalDocuments): Promise<(typeof mock.legalDocuments)['privacy']>;
}

export interface ChromeContent {
  site: typeof mock.siteConfig;
  navigation: typeof mock.primaryNavigation;
  headerCta: typeof mock.headerCta;
  footer: {
    cta: typeof mock.footerCta;
    intro: string;
    columns: typeof mock.footerColumns;
    hours: typeof mock.openingHours;
    social: typeof mock.socialLinks;
    legal: typeof mock.legalLinks;
    notice: string;
    poweredBy: typeof mock.poweredBy;
  };
}

export interface HomeContent {
  hero: typeof mock.hero;
  band: typeof mock.band;
  introduction: typeof mock.introduction;
  practicesCopy: typeof mock.practicesCopy;
  practices: typeof mock.practices;
  marquee: typeof mock.marquee;
  servicesOverview: typeof mock.servicesOverview;
  futureGenerations: typeof mock.futureGenerations;
  corporate: typeof mock.corporate;
  community: typeof mock.communityPage;
  communityItems: typeof mock.communityItems;
  processCopy: typeof mock.processCopy;
  processSteps: typeof mock.processSteps;
  testimonialsCopy: typeof mock.testimonialsCopy;
  testimonialsEmptyState: typeof mock.testimonialsEmptyState;
  membershipCta: typeof mock.membershipCta;
  scheduleCopy: typeof mock.scheduleCopy;
}

export interface AboutContent {
  page: typeof mock.aboutPage;
  mission: typeof mock.mission;
  vision: typeof mock.vision;
  philosophy: typeof mock.philosophy;
  valuesCopy: typeof mock.valuesCopy;
  values: typeof mock.values;
  impact: typeof mock.impact;
  facilitator: typeof mock.facilitator;
  act: typeof mock.futureGenerationsAct;
}

export interface CommunityContent {
  page: typeof mock.communityPage;
  items: typeof mock.communityItems;
  membership: typeof mock.communityMembership;
  cta: typeof mock.membershipCta;
}

export interface ContactContent {
  page: typeof mock.contactPage;
  details: typeof mock.contactDetails;
  hours: typeof mock.openingHours;
  links: typeof mock.externalLinks;
  topics: typeof mock.enquiryTopics;
  form: typeof mock.enquiryFormCopy;
}

/** Testimonials without recorded consent are never published. */
const publishable = (items: Testimonial[]) => items.filter((item) => item.consentConfirmed);

export const mockContentService: ContentService = {
  getSiteConfig: async () => mock.siteConfig,
  getSeo: async (page) => mock.pageSeo[page],
  getChrome: async () => ({
    site: mock.siteConfig,
    navigation: mock.primaryNavigation,
    headerCta: mock.headerCta,
    footer: {
      cta: mock.footerCta,
      intro: mock.footerIntro,
      columns: mock.footerColumns,
      hours: mock.openingHours,
      social: mock.socialLinks,
      legal: mock.legalLinks,
      notice: mock.copyrightNotice,
      poweredBy: mock.poweredBy,
    },
  }),
  getHome: async () => ({
    hero: mock.hero,
    band: mock.band,
    introduction: mock.introduction,
    practicesCopy: mock.practicesCopy,
    practices: mock.practices,
    marquee: mock.marquee,
    servicesOverview: mock.servicesOverview,
    futureGenerations: mock.futureGenerations,
    corporate: mock.corporate,
    community: mock.communityPage,
    communityItems: mock.communityItems,
    processCopy: mock.processCopy,
    processSteps: mock.processSteps,
    testimonialsCopy: mock.testimonialsCopy,
    testimonialsEmptyState: mock.testimonialsEmptyState,
    membershipCta: mock.membershipCta,
    scheduleCopy: mock.scheduleCopy,
  }),
  getAbout: async () => ({
    page: mock.aboutPage,
    mission: mock.mission,
    vision: mock.vision,
    philosophy: mock.philosophy,
    valuesCopy: mock.valuesCopy,
    values: mock.values,
    impact: mock.impact,
    facilitator: mock.facilitator,
    act: mock.futureGenerationsAct,
  }),
  getServices: async () => mock.services,
  getService: async (slug) => mock.services.find((service) => service.slug === slug) ?? null,
  getServicesPage: async () => mock.servicesPage,
  getWorkshops: async () => ({ page: mock.workshopsPage, items: mock.workshops, practices: mock.practices }),
  getCommunity: async () => ({
    page: mock.communityPage,
    items: mock.communityItems,
    membership: mock.communityMembership,
    cta: mock.membershipCta,
  }),
  getContact: async () => ({
    page: mock.contactPage,
    details: mock.contactDetails,
    hours: mock.openingHours,
    links: mock.externalLinks,
    topics: mock.enquiryTopics,
    form: mock.enquiryFormCopy,
  }),
  getTestimonials: async () => publishable(mock.testimonials),
  getGallery: async () => ({ page: mock.galleryPage, items: mock.galleryItems }),
  getBookingPage: async (page) =>
    ({ timetable: mock.timetablePage, memberships: mock.membershipsPage, account: mock.accountPage })[page],
  getLegalDocument: async (slug) => mock.legalDocuments[slug],
};

export const content: ContentService = mockContentService;
