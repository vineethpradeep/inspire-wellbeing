// @vitest-environment jsdom
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import '../support/dom';
import { EnquiryForm } from '@/components/business/EnquiryForm';
import { TestimonialsSection } from '@/components/business/TestimonialsSection';
import { AvailabilityBadge } from '@/components/booking/AvailabilityBadge';
import { BookingButton } from '@/components/booking/BookingButton';
import { BookingWidget, WIDGET_TIMEOUT_MS } from '@/components/booking/BookingWidget';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { contactPage, enquiryFormCopy, enquiryTopics, testimonialsCopy, testimonialsEmptyState } from '@/data/mock';

describe('UI components', () => {
  it('disables a loading button and marks it busy', () => {
    render(<Button loading>Send</Button>);
    const button = screen.getByRole('button', { name: /please wait/i });
    expect(button).toHaveProperty('disabled', true);
    expect(button.getAttribute('aria-busy')).toBe('true');
  });

  it('opens external links safely', () => {
    render(<Button href="https://goteamup.com/p/1/" external>Book</Button>);
    expect(screen.getByRole('link').getAttribute('rel')).toContain('noopener');
  });

  it('connects an error to its field', () => {
    render(<Input label="Email" error="Enter an email address." />);
    const field = screen.getByLabelText(/email/i);
    expect(field.getAttribute('aria-invalid')).toBe('true');
    const described = field.getAttribute('aria-describedby')!.split(' ').map((id) => document.getElementById(id)?.textContent);
    expect(described.join(' ')).toContain('Enter an email address.');
  });

  it('renders accordion items as native disclosures', () => {
    const { container } = render(<Accordion items={[{ id: 'a', title: 'Question', body: 'Answer' }]} />);
    expect(container.querySelector('details summary')?.textContent).toContain('Question');
  });
});

describe('enquiry form', () => {
  const setup = () => render(<EnquiryForm topics={enquiryTopics} copy={enquiryFormCopy} />);

  it('says it is a demonstration before anything is typed', () => {
    setup();
    expect(screen.getByText(enquiryFormCopy.demoNotice)).toBeDefined();
    expect(contactPage.title.length).toBeGreaterThan(0);
  });

  it('shows errors and moves focus to the first one', async () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: /test the enquiry form/i }));
    expect(screen.getByRole('alert').textContent).toMatch(/fields need attention/);
    await waitFor(() => expect(document.activeElement?.getAttribute('name')).toBe('name'));
  });

  it('completes without claiming the enquiry was sent', async () => {
    setup();
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Test Person' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'test@example.com' } });
    fireEvent.click(screen.getByRole('combobox', { name: /subject/i }));
    fireEvent.click(screen.getByRole('option', { name: enquiryTopics[0]!.label }));
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'A long enough message.' } });
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /test the enquiry form/i }));
    const result = await screen.findByRole('status', undefined, { timeout: 3000 });
    expect(result.textContent).toContain(enquiryFormCopy.successTitle);
    expect(result.textContent).toMatch(/not|nothing/i);
  });

  it('asks organisations for their name', () => {
    setup();
    expect(screen.queryByLabelText(/organisation name/i)).toBeNull();
    fireEvent.click(screen.getByLabelText('An organisation'));
    expect(screen.getByLabelText(/organisation name/i)).toBeDefined();
  });
});

describe('testimonials', () => {
  it('shows an honest empty state rather than invented quotes', () => {
    render(<TestimonialsSection copy={testimonialsCopy} items={[]} empty={testimonialsEmptyState} />);
    expect(screen.getByText(testimonialsEmptyState.title)).toBeDefined();
    expect(document.querySelector('blockquote')).toBeNull();
  });
});

describe('booking components', () => {
  it('states availability in words', () => {
    render(<AvailabilityBadge availability={{ status: 'limited', spacesLeft: 1 }} />);
    expect(screen.getByText('Last space')).toBeDefined();
  });

  it('explains that a demonstration booking was not made', () => {
    render(<BookingButton action={{ type: 'demo', label: 'Preview booking' }} subject="Test session" />);
    fireEvent.click(screen.getByRole('button', { name: /preview booking/i }));
    expect(screen.getByRole('dialog').textContent).toContain('No booking or payment has been made');
    expect(screen.getByRole('dialog').textContent).not.toMatch(/confirmed|successful/i);
  });

  it('disables unavailable sessions', () => {
    render(<BookingButton action={{ type: 'unavailable', label: 'Fully booked' }} subject="Test session" />);
    expect(screen.getByRole('button')).toHaveProperty('disabled', true);
  });

  const widget = { src: 'https://goteamup.com/p/12345-example/', title: 'Booking' };

  it('loads nothing from TeamUp until the visitor agrees', () => {
    window.localStorage.clear();
    render(<BookingWidget widget={widget} />);
    expect(document.querySelector('iframe')).toBeNull();
    expect(screen.getByRole('link', { name: /open booking on teamup/i }).getAttribute('href')).toBe(widget.src);
    fireEvent.click(screen.getByRole('button', { name: /load booking here/i }));
    expect(document.querySelector('iframe')?.getAttribute('src')).toBe(widget.src);
  });

  it('offers a direct link and retry when the widget does not load', () => {
    vi.useFakeTimers();
    window.localStorage.clear();
    try {
      render(<BookingWidget widget={widget} />);
      fireEvent.click(screen.getByRole('button', { name: /load booking here/i }));
      act(() => void vi.advanceTimersByTime(WIDGET_TIMEOUT_MS + 1));
      expect(screen.getByText(/taking too long/i)).toBeDefined();
      expect(screen.getAllByRole('link').some((link) => link.getAttribute('href') === widget.src)).toBe(true);
      fireEvent.click(screen.getByRole('button', { name: /try again/i }));
      expect(document.querySelector('iframe')).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});
