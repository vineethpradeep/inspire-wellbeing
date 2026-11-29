import Image from 'next/image';
import { SoundRings } from '@/components/artwork/SoundRings';
import { Container } from '@/components/layout/Container';
import { ScrollScene } from '@/components/motion/ScrollScene';
import { Reveal } from '@/components/motion/Reveal';
import { CircleButton } from '@/components/ui/CircleButton';
import { TitleText } from '@/components/ui/SectionHeading';
import type { MediaAsset, ProcessStep } from '@/types/content.types';
import type { HomeContent } from '@/services/content/content.service';
import styles from './Home.module.css';

const Picture = ({ media }: { media: MediaAsset }) => (
  <div className={styles.processPicture}>
    <Image src={media.src} alt={media.alt} fill sizes="(max-width: 991px) 100vw, 30vw" unoptimized={media.src.endsWith('.svg')} />
  </div>
);

/** Template dark section: a large headline, a round scroll button and three rising columns. */
export function ProcessSection({ copy, steps }: { copy: HomeContent['processCopy']; steps: ProcessStep[] }) {
  const [first, second] = copy.images;
  return (
    <section id="process" className={styles.process} data-tone="dark" aria-labelledby="process-title">
      <div className={styles.rings}>
        <Reveal variant="fade">
          <SoundRings />
        </Reveal>
      </div>
      <Container>
        <Reveal className={styles.processHead}>
          <p className={styles.processEyebrow}>{copy.eyebrow}</p>
          <h2 id="process-title" className={styles.processTitle}>
            <TitleText copy={copy} />
          </h2>
          <p>{copy.body}</p>
          <CircleButton href="#process-steps" icon="arrow-down" label="Go to the steps" size="lg" className={styles.down} />
        </Reveal>
        <ScrollScene mode="enter" as="div" className={styles.processColumns}>
          {first && <Picture media={first} />}
          <ol id="process-steps" role="list" className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.id} className={styles.step} data-panel>
                <span className={styles.stepNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          {second && <Picture media={second} />}
        </ScrollScene>
      </Container>
    </section>
  );
}
