import type { Metadata } from 'next';
import { CookiePreferences } from '@/features/booking/CookiePreferences';
import { LegalView } from '@/features/legal/LegalView';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata((await content.getLegalDocument('cookies')).seo);
}

export default async function CookiesPage() {
  return (
    <LegalView document={await content.getLegalDocument('cookies')}>
      <CookiePreferences />
    </LegalView>
  );
}
