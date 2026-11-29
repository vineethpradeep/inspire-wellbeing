import type { Metadata } from 'next';
import { PageHero } from '@/components/common/PageHero';
import { ContactView } from '@/features/contact/ContactView';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

type Props = { searchParams: Promise<{ audience?: string | string[]; topic?: string | string[] }> };

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('contact'));
}

export default async function ContactPage({ searchParams }: Props) {
  const [contact, query] = await Promise.all([content.getContact(), searchParams]);
  return (
    <>
      <PageHero copy={{ title: 'Contact' }} variant="giant" />
      <ContactView
        content={contact}
        audience={query.audience === 'organisation' ? 'organisation' : 'individual'}
        topic={typeof query.topic === 'string' ? query.topic : ''}
      />
    </>
  );
}
