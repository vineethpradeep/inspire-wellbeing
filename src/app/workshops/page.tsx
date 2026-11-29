import type { Metadata } from 'next';
import { PageHero } from '@/components/common/PageHero';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { media } from '@/data/mock/media.data';
import { ProcessSection } from '@/features/home/ProcessSection';
import { PracticeShowcase } from '@/features/workshops/PracticeShowcase';
import { WorkshopList } from '@/features/workshops/WorkshopList';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('workshops'));
}

export default async function WorkshopsPage() {
  const [{ page, items, practices }, home] = await Promise.all([content.getWorkshops(), content.getHome()]);
  return (
    <>
      <PageHero copy={page} variant="banner" media={media.sound} actions={<Button href={ROUTES.timetable}>Booking calendar</Button>} />
      <WorkshopList items={items} />
      <PracticeShowcase copy={home.practicesCopy} practices={practices} />
      <ProcessSection copy={home.processCopy} steps={home.processSteps} />
    </>
  );
}
