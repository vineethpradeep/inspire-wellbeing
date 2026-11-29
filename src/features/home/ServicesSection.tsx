import { ServiceCard } from '@/components/business/ServiceCard';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { RevealGroup } from '@/components/motion/RevealGroup';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { SectionCopy, Service } from '@/types/content.types';
import type { ReactNode } from 'react';
import styles from './Home.module.css';

export function ServicesSection({ copy, services, children }: { copy: SectionCopy; services: Service[]; children?: ReactNode }) {
  return (
    <Section>
      <Container>
        <SectionHeading copy={copy} align="split" />
        <RevealGroup as="ul" itemAs="li" role="list" variant="flip" className={styles.services}>
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} variant="overlay" />
          ))}
        </RevealGroup>
        {children}
      </Container>
    </Section>
  );
}
