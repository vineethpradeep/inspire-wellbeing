import type { Metadata } from 'next';
import { PageHero } from '@/components/common/PageHero';
import { BookingJourney } from '@/features/booking/BookingJourney';
import { TimetableView } from '@/features/timetable/TimetableView';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('timetable'));
}

export default async function TimetablePage() {
  const page = await content.getBookingPage('timetable');
  return (
    <>
      <PageHero copy={page} align="split" />
      <TimetableView />
      <BookingJourney />
    </>
  );
}
