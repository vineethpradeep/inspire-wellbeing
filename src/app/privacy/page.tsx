import type { Metadata } from 'next';
import { LegalView } from '@/features/legal/LegalView';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata((await content.getLegalDocument('privacy')).seo);
}

export default async function PrivacyPage() {
  return <LegalView document={await content.getLegalDocument('privacy')} />;
}
