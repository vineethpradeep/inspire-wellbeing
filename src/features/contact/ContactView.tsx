import { EnquiryForm } from '@/components/business/EnquiryForm';
import { InfoTable } from '@/components/common/InfoTable';
import { MediaFrame } from '@/components/common/MediaFrame';
import { Notice } from '@/components/common/Notice';
import { NavLinkItem } from '@/components/layout/NavLinkItem';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { media } from '@/data/mock/media.data';
import type { ContactContent } from '@/services/content/content.service';
import type { EnquiryAudience } from '@/types/content.types';
import styles from './Contact.module.css';

/** Template contact page: details in two columns, a wide picture, then the underlined form. */
export function ContactView({ content, audience, topic }: {
  content: ContactContent;
  audience: EnquiryAudience;
  topic: string;
}) {
  return (
    <>
      <Container>
        <div className={styles.intro}>
          <div className={styles.column}>
            <h2 className={styles.heading}>Let’s connect</h2>
            <InfoTable
              rows={content.details.map((detail) => [
                detail.label,
                detail.value === null ? 'To be confirmed' : detail.href ? <a key={detail.id} href={detail.href}>{detail.value}</a> : detail.value,
              ])}
            />
          </div>
          <div className={styles.column}>
            <ul role="list" className={styles.links}>
              {content.links.map((link) => (
                <li key={link.href}>
                  <NavLinkItem link={link} className={styles.link}>
                    {link.label}
                  </NavLinkItem>
                </li>
              ))}
            </ul>
            <p>{content.page.body}</p>
            <Notice title="Contact details awaiting confirmation" icon="mail">
              <p>Verified email, telephone and address details have not been supplied yet. Until then, reach the community on Skool.</p>
            </Notice>
          </div>
        </div>
        <Reveal variant="image">
          <MediaFrame media={media.process} ratio="wide" decorative sizes="100vw" className={styles.picture} />
        </Reveal>
      </Container>

      <Section id="enquiry">
        <Container>
          <EnquiryForm
            key={`${audience}-${topic}`}
            topics={content.topics}
            copy={content.form}
            defaultAudience={audience}
            defaultTopic={content.topics.some((item) => item.value === topic) ? topic : ''}
          />
        </Container>
      </Section>

      <Section tone="cream">
        <Container width="narrow">
          <h2 className={styles.hoursTitle}>Opening hours</h2>
          {content.hours.map((group) => (
            <div key={group.id} className={styles.hours}>
              <h3>{group.label}</h3>
              <InfoTable rows={group.rows.map((row) => [row.days, row.hours])} />
              {group.note && <p className={styles.note}>{group.note}</p>}
            </div>
          ))}
        </Container>
      </Section>
    </>
  );
}
