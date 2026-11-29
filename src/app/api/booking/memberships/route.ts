import { NextResponse } from 'next/server';
import { queryBooking } from '@/services/booking/booking.queries';
import { statusFor } from '../status';

export const dynamic = 'force-dynamic';

export async function GET() {
  const result = await queryBooking((provider) => provider.getMemberships());
  return NextResponse.json(result, { status: statusFor(result), headers: { 'Cache-Control': 'no-store' } });
}
