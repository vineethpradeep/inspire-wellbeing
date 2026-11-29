import type { Metadata } from 'next';
import { PageHero } from '@/components/common/PageHero';
import { BookingJourney } from '@/features/booking/BookingJourney';
import { MembershipsView } from '@/features/memberships/MembershipsView';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('memberships'));
}

export default async function MembershipsPage() {
  const page = await content.getBookingPage('memberships');
  return (
    <>
      <PageHero copy={page} />
      <MembershipsView />
      <BookingJourney />
    </>
  );
}
