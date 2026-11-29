import type { Metadata } from 'next';
import { AccountView } from '@/features/customer-account/AccountView';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('account'));
}

export default async function AccountPage() {
  return <AccountView copy={await content.getBookingPage('account')} />;
}
