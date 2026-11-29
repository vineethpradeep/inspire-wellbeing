import { describe, expect, it, vi } from 'vitest';
import { mockEnquiryService, validateEnquiry, type EnquiryInput } from '@/services/enquiry/enquiry.service';

const valid: EnquiryInput = {
  audience: 'individual',
  name: 'Test Person',
  email: 'test@example.com',
  phone: '',
  organisation: '',
  topic: 'general',
  message: 'A message that is long enough.',
  consent: true,
};

describe('enquiry form', () => {
  it('accepts a complete enquiry', () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  it('reports every missing field', () => {
    const errors = validateEnquiry({ ...valid, name: ' ', email: 'nope', topic: '', message: 'short', consent: false });
    expect(Object.keys(errors).sort()).toEqual(['consent', 'email', 'message', 'name', 'topic']);
  });

  it('requires an organisation name for organisations only', () => {
    expect(validateEnquiry({ ...valid, audience: 'organisation' }).organisation).toBeDefined();
  });

  it('checks an optional phone number', () => {
    expect(validateEnquiry({ ...valid, phone: 'abc' }).phone).toBeDefined();
    expect(validateEnquiry({ ...valid, phone: '+44 (0)29 2000 0000' }).phone).toBeUndefined();
  });

  it('is a demonstration: nothing is sent and nothing claims delivery', async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    await expect(mockEnquiryService.submit(valid)).resolves.toEqual({ delivered: false, demo: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
