import type { Metadata } from 'next';
import { LegalView } from '@/features/legal/LegalView';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata((await content.getLegalDocument('terms')).seo);
}

export default async function TermsPage() {
  return <LegalView document={await content.getLegalDocument('terms')} />;
}
