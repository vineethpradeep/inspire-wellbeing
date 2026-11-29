import type { Metadata } from 'next';
import { PageHero } from '@/components/common/PageHero';
import { GalleryGrid } from '@/features/gallery/GalleryGrid';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(await content.getSeo('gallery'));
}

export default async function GalleryPage() {
  const { page, items } = await content.getGallery();
  return (
    <>
      <PageHero copy={page} />
      <GalleryGrid items={items} />
    </>
  );
}
