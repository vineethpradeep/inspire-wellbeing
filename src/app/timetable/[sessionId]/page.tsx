import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { SessionDetails } from '@/components/booking/SessionDetails';
import { TeamUpError } from '@/integrations/teamup/teamup.errors';
import { BookingJourney } from '@/features/booking/BookingJourney';
import { queryBooking } from '@/services/booking/booking.queries';

type Props = { params: Promise<{ sessionId: string }> };

export const dynamic = 'force-dynamic';

const loadSession = cache((id: string) =>
  queryBooking(async (provider) => {
    const session = await provider.getSession(id);
    if (!session) throw new TeamUpError('not_found', `Unknown session ${id}`);
    return session;
  }),
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await loadSession(decodeURIComponent((await params).sessionId));
  return {
    title: result.ok ? result.data.title : 'Session',
    description: 'Session details and booking for Inspire Wellbeing.',
    robots: { index: false, follow: true },
  };
}

export default async function SessionPage({ params }: Props) {
  const id = decodeURIComponent((await params).sessionId);
  const result = await loadSession(id);
  if (!result.ok && result.error.code === 'not_found') notFound();

  return (
    <>
      <SessionDetails id={id} initial={result} />
      <BookingJourney />
    </>
  );
}
