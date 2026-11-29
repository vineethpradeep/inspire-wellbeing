import type { EnquiryAudience } from '@/types/content.types';

export interface EnquiryInput {
  audience: EnquiryAudience;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  topic: string;
  /** Optional YYYY-MM-DD the enquirer would like. */
  preferredDate?: string;
  message: string;
  consent: boolean;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

/** `delivered` must only be true when a real backend has accepted the enquiry. */
export interface EnquiryReceipt {
  delivered: boolean;
  demo: boolean;
}

export interface EnquiryService {
  submit(input: EnquiryInput): Promise<EnquiryReceipt>;
}

export const ENQUIRY_LIMITS = { name: 100, email: 254, phone: 30, organisation: 150, message: 2000 } as const;

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!input.name.trim()) errors.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) errors.email = 'Enter an email address, such as name@example.com.';
  if (input.phone.trim() && !/^\+?[0-9 ()-]{7,}$/.test(input.phone.trim())) errors.phone = 'Enter a phone number using digits, spaces, brackets or +.';
  if (input.audience === 'organisation' && !input.organisation.trim()) errors.organisation = 'Enter your organisation’s name.';
  if (!input.topic) errors.topic = 'Choose what your enquiry is about.';
  if (input.message.trim().length < 10) errors.message = 'Enter a message of at least 10 characters.';
  if (!input.consent) errors.consent = 'Confirm that you understand this is a demonstration.';
  return errors;
}

/** Demonstration only: deliberately performs no network request and keeps nothing. */
export const mockEnquiryService: EnquiryService = {
  async submit() {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { delivered: false, demo: true };
  },
};

export const enquiryService: EnquiryService = mockEnquiryService;
