import type { ReactNode } from 'react';
import { Notice } from '@/components/common/Notice';
import { PageHero } from '@/components/common/PageHero';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import type { LegalDocument } from '@/types/content.types';
import styles from './LegalView.module.css';

export function LegalView({ document, children }: { document: LegalDocument; children?: ReactNode }) {
  return (
    <>
      <PageHero copy={{ title: document.title }} />
      <Section>
        <Container width="narrow" className={styles.body}>
          <Notice title="Awaiting owner and legal review">
            <p>{document.notice}</p>
          </Notice>
          {document.sections.map((section) => (
            <div key={section.heading} className={styles.block}>
              <h2 className={styles.heading}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
          {children && <div className={styles.controls}>{children}</div>}
        </Container>
      </Section>
    </>
  );
}
