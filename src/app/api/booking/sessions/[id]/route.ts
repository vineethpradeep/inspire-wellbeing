import { NextResponse } from 'next/server';
import { TeamUpError } from '@/integrations/teamup/teamup.errors';
import { queryBooking } from '@/services/booking/booking.queries';
import { statusFor } from '../../status';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await queryBooking(async (provider) => {
    const session = await provider.getSession(id);
    if (!session) throw new TeamUpError('not_found', 'Unknown session');
    return session;
  });
  return NextResponse.json(result, { status: statusFor(result), headers: { 'Cache-Control': 'no-store' } });
}
