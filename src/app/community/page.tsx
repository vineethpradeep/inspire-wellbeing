import type { Metadata } from 'next';
import { CallToAction } from '@/components/business/CallToAction';
import { PageHero } from '@/components/common/PageHero';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { media } from '@/data/mock/media.data';
import { MembershipPoints } from '@/features/community/MembershipPoints';
import { CommunitySection } from '@/features/home/CommunitySection';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('community'));
}

export default async function CommunityPage() {
  const { page, items, membership, cta } = await content.getCommunity();
  return (
    <>
      <PageHero copy={page} variant="banner" media={media.yogaLunge} />
      <CommunitySection copy={{ eyebrow: 'Ways to connect', title: 'Find your', titleAccent: 'people' }} items={items} />
      <Section>
        <Container width="narrow">
          <SectionHeading copy={membership} align="center" />
          <MembershipPoints points={membership.points} note={membership.note} />
        </Container>
      </Section>
      <CallToAction cta={cta} />
    </>
  );
}
