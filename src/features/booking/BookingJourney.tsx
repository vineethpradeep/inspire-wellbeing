import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import styles from './Booking.module.css';

const STEPS = [
  'Choose a session from the timetable.',
  'Check the date, time and availability.',
  'Sign in or register with TeamUp.',
  'Confirm and pay where required.',
  'Manage your booking on TeamUp.',
];

export function BookingJourney() {
  return (
    <Section tone="cream">
      <Container>
        <SectionHeading copy={{ eyebrow: 'Booking', title: 'How booking', titleAccent: 'works' }} />
        <ol className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
