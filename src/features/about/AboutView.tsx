import Image from 'next/image';
import { MediaFrame } from '@/components/common/MediaFrame';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/motion/Reveal';
import { RevealGroup } from '@/components/motion/RevealGroup';
import { ScrollScene } from '@/components/motion/ScrollScene';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { media } from '@/data/mock/media.data';
import type { AboutContent } from '@/services/content/content.service';
import styles from './About.module.css';

export function AboutView({ content }: { content: AboutContent }) {
  const { mission, vision, philosophy, valuesCopy, values, impact, facilitator, act } = content;
  const steps = [mission, vision, { title: 'Our philosophy', body: philosophy.body ?? '' }].map((item, index) => ({
    id: `purpose-${index}`,
    title: item.title,
    body: item.body,
  }));

  return (
    <>
      <Section tone="cream" id="mission">
        <Container className={styles.split}>
          <Reveal variant="image" className={styles.tagged}>
            <MediaFrame media={philosophy.media} sizes="(max-width: 991px) 100vw, 50vw" />
            <p className={styles.tag}>Movement and sound</p>
          </Reveal>
          <div id="philosophy" className={styles.column}>
            <SectionHeading copy={{ ...philosophy, body: undefined }} />
            <h3 className="sr-only">Mission, vision and philosophy</h3>
            <Accordion items={steps} name="purpose" />
          </div>
        </Container>
      </Section>

      <Section id="values">
        <Container>
          <SectionHeading copy={valuesCopy} align="center" />
          <RevealGroup className={styles.values}>
            {values.map((value) => (
              <article key={value.id} className={styles.value}>
                <Icon name={value.icon} size={56} />
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.body}</p>
                </div>
              </article>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section tone="cream" id="gerwyn-steele">
        <Container className={styles.split}>
          <Reveal variant="image" className={styles.portrait}>
            <MediaFrame media={facilitator.media} sizes="(max-width: 991px) 100vw, 40vw" />
          </Reveal>
          <div className={styles.profile}>
            <SectionHeading copy={facilitator} />
            {facilitator.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Accordion items={facilitator.aspects} name="gerwyn" />
            <Button href={facilitator.profile.href} external={facilitator.profile.external}>
              {facilitator.profile.label}
            </Button>
          </div>
        </Container>
      </Section>

      <ScrollScene mode="pass" className={styles.quote} tone="dark">
        <Image className={styles.quoteMedia} src={media.process.src} alt="" fill sizes="100vw" unoptimized={media.process.src.endsWith('.svg')} />
        <Container>
          <Reveal className={styles.quoteBody}>
            <Icon name="lotus" size={64} />
            <p>
              Healthier people and <em>stronger communities</em> through movement and sound
            </p>
          </Reveal>
        </Container>
      </ScrollScene>

      <Section id="impact">
        <Container className={styles.split}>
          <SectionHeading copy={impact} />
          <Reveal>
            <Accordion items={impact.items} name="impact" />
          </Reveal>
        </Container>
      </Section>

      <Section tone="cream" id="future-generations">
        <Container width="narrow">
          <SectionHeading copy={{ eyebrow: 'Future Generations Act 2015', title: act.title, body: act.intro }} align="center" />
          <Reveal>
            <ol role="list" className={styles.goals}>
              {act.goals.map((goal, index) => (
                <li key={goal}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {goal}
                </li>
              ))}
            </ol>
            <div className={styles.source}>
              <Button href={act.source.href} external>
                {act.source.label}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
