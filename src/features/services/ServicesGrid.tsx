'use client';

import { useState } from 'react';
import { ServiceCard } from '@/components/business/ServiceCard';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { RevealGroup } from '@/components/motion/RevealGroup';
import { FilterBar } from '@/components/ui/FilterBar';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { SectionCopy, Service } from '@/types/content.types';
import styles from './ServicesGrid.module.css';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'individuals', label: 'Individuals' },
  { value: 'organisations', label: 'Organisations' },
];

/** Service cards with the template's audience filter. */
export function ServicesGrid({ copy, services }: { copy: SectionCopy; services: Service[] }) {
  const [filter, setFilter] = useState('all');
  const visible = services.filter((service) => filter === 'all' || service.audience.includes(filter as Service['audience'][number]));

  return (
    <Section>
      <Container>
        <SectionHeading copy={copy} />
        <div className={styles.filters}>
          <FilterBar label="Show services for" options={FILTERS} value={filter} onValueChange={setFilter} />
          <p className="sr-only" role="status">
            {visible.length} services shown
          </p>
        </div>
        {/* Remounted per filter so the cards animate in again. */}
        <RevealGroup key={filter} as="ul" itemAs="li" role="list" className={styles.grid}>
          {visible.map((service, index) => (
            <ServiceCard key={service.slug} service={service} level={3} eager={index < 3} />
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
