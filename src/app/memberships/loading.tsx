import { Container } from '@/components/layout/Container';
import { LoadingState } from '@/components/ui/States';
import styles from '@/features/booking/Booking.module.css';

export default function Loading() {
  return (
    <Container className={styles.loading}>
      <LoadingState label="Loading booking information" />
    </Container>
  );
}
