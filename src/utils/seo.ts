import type { Metadata } from 'next';
import type { SeoMeta } from '@/types/content.types';

export function buildMetadata({ title, description, path }: SeoMeta, options: { absoluteTitle?: string } = {}): Metadata {
  const fullTitle = options.absoluteTitle ?? `${title} | Inspire Wellbeing`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: 'Inspire Wellbeing',
      locale: 'en_GB',
      type: 'website',
      images: ['/opengraph-image'],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: ['/opengraph-image'] },
  };
}
