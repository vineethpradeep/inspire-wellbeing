import type { MetadataRoute } from 'next';
import { siteUrl } from '@/config/site.config';
import { ROUTES } from '@/constants/routes';
import { content } from '@/services/content/content.service';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = await content.getServices();
  const paths = [
    ROUTES.home,
    ROUTES.about,
    ROUTES.services,
    ...services.map((service) => ROUTES.service(service.slug)),
    ROUTES.workshops,
    ROUTES.timetable,
    ROUTES.memberships,
    ROUTES.community,
    ROUTES.gallery,
    ROUTES.contact,
    ROUTES.privacy,
    ROUTES.terms,
    ROUTES.cookies,
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path === '/' ? '' : path}` }));
}
