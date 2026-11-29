import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceCard } from '@/components/business/ServiceCard';
import { ServiceDetail } from '@/components/business/ServiceDetail';
import { JsonLd } from '@/components/common/JsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { RevealGroup } from '@/components/motion/RevealGroup';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteUrl } from '@/config/site.config';
import { ROUTES } from '@/constants/routes';
import styles from '@/features/services/ServicesGrid.module.css';
import { content } from '@/services/content/content.service';
import { buildMetadata } from '@/utils/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const services = await content.getServices();
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await content.getService((await params).slug);
  if (!service) return {};
  return buildMetadata({ title: service.title, description: service.summary, path: ROUTES.service(service.slug) });
}

export default async function ServicePage({ params }: Props) {
  const service = await content.getService((await params).slug);
  if (!service) notFound();
  const services = await content.getServices();
  const number = services.findIndex((item) => item.slug === service.slug) + 1;
  const others = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <ServiceDetail service={service} number={number} />
      <Section tone="cream">
        <Container>
          <SectionHeading copy={{ title: 'Other', titleAccent: 'services' }} />
          <RevealGroup as="ul" itemAs="li" role="list" className={styles.grid}>
            {others.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </RevealGroup>
        </Container>
      </Section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          url: `${siteUrl}${ROUTES.service(service.slug)}`,
          provider: { '@type': 'Organization', name: 'Inspire Wellbeing', url: siteUrl },
        }}
      />
    </>
  );
}
