import { NextResponse, type NextRequest } from 'next/server';
import { queryBooking } from '@/services/booking/booking.queries';
import { addDays, isDateKey } from '@/utils/date';
import { statusFor } from '../status';

const MAX_RANGE_DAYS = 31;

export async function GET(request: NextRequest) {
  const from = request.nextUrl.searchParams.get('from');
  const to = request.nextUrl.searchParams.get('to');
  if (!isDateKey(from) || !isDateKey(to) || to < from || to > addDays(from, MAX_RANGE_DAYS)) {
    return NextResponse.json(
      { ok: false, error: { code: 'validation', message: 'Choose a date range of up to 31 days.', fallbackUrl: null } },
      { status: 400 },
    );
  }
  const result = await queryBooking((provider) => provider.getSessions({ from, to }));
  return NextResponse.json(result, { status: statusFor(result), headers: { 'Cache-Control': 'no-store' } });
}
