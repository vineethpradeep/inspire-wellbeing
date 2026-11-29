import { ROUTES } from '@/constants/routes';
import type { LegalDocument } from '@/types/content.types';

const draftNotice =
  'Draft template. This text has not been reviewed by Inspire Wellbeing or a legal adviser and is not a statement of legal compliance.';

export const legalDocuments: Record<LegalDocument['slug'], LegalDocument> = {
  privacy: {
    slug: 'privacy',
    title: 'Privacy policy',
    notice: draftNotice,
    seo: { title: 'Privacy policy', description: 'Draft privacy information for the Inspire Wellbeing website.', path: ROUTES.privacy },
    sections: [
      { heading: 'Who we are', paragraphs: ['[Owner to confirm: legal name, address, contact email and data protection registration details of the data controller.]'] },
      { heading: 'This website', paragraphs: ['In its current demonstration build, the website has no analytics and the enquiry form does not send or store anything.'] },
      { heading: 'Bookings and payments', paragraphs: ['When live booking is enabled, bookings, accounts, memberships and payments are handled by TeamUp (GoTeamUp), an independent third-party platform with its own privacy policy. This website does not collect your TeamUp password or payment card details.'] },
      { heading: 'Online community', paragraphs: ['The community is hosted by Skool, an independent third party with its own terms and privacy policy.'] },
      { heading: 'Your rights', paragraphs: ['[To be completed with legal advice, including lawful bases, retention periods, international transfers, your rights under UK GDPR and how to complain to the Information Commissioner’s Office.]'] },
    ],
  },
  terms: {
    slug: 'terms',
    title: 'Terms and conditions',
    notice: draftNotice,
    seo: { title: 'Terms and conditions', description: 'Draft terms for the Inspire Wellbeing website.', path: ROUTES.terms },
    sections: [
      { heading: 'About these terms', paragraphs: ['[Owner to confirm: legal entity, governing law and contact details.]'] },
      { heading: 'Bookings, cancellations and refunds', paragraphs: ['[Owner to supply the booking, cancellation, late-cancellation and refund rules configured in TeamUp.]'] },
      { heading: 'Health and participation', paragraphs: ['[Owner to supply participation, health screening and liability wording reviewed by a qualified adviser.]'] },
      { heading: 'Content', paragraphs: ['Website content remains the property of its respective rights holders.'] },
    ],
  },
  cookies: {
    slug: 'cookies',
    title: 'Cookie preferences',
    notice: draftNotice,
    seo: { title: 'Cookie preferences', description: 'Cookie and storage information for the Inspire Wellbeing website.', path: ROUTES.cookies },
    sections: [
      { heading: 'What this website stores', paragraphs: ['This build sets no analytics or advertising cookies. A service worker may keep copies of public pages and artwork on your device so that an offline page can be shown. It does not store account, booking or payment information.'] },
      { heading: 'Embedded booking', paragraphs: ['When the TeamUp booking widget is enabled, content loaded from goteamup.com may set its own cookies. The widget is loaded only after you choose to load it.'] },
      { heading: 'Changing your choice', paragraphs: ['Use the control below to allow or withdraw loading of the embedded booking widget on this device.'] },
    ],
  },
};
