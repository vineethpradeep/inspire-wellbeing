import type { Metadata } from 'next';
import { CallToAction } from '@/components/business/CallToAction';
import { PageHero } from '@/components/common/PageHero';
import { media } from '@/data/mock/media.data';
import { AboutView } from '@/features/about/AboutView';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('about'));
}

export default async function AboutPage() {
  const [about, home] = await Promise.all([content.getAbout(), content.getHome()]);
  return (
    <>
      <PageHero copy={about.page} variant="lead" media={media.about} />
      <AboutView content={about} />
      <CallToAction cta={home.membershipCta} />
    </>
  );
}
