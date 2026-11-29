import type { ReactNode } from 'react';
import { Logo } from '@/components/common/Logo';
import { PageHero } from '@/components/common/PageHero';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Accordion } from '@/components/ui/Accordion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/States';
import { media } from '@/data/mock/media.data';
import { dateKey } from '@/utils/date';
import { ControlsDemo } from './ControlsDemo';
import styles from './StyleGuide.module.css';

const COLOURS = [
  { token: '--color-1', value: '#2A2B2F', role: 'Text primary' },
  { token: '--color-2', value: '#5E6068', role: 'Text secondary' },
  { token: '--color-3', value: '#99582A', role: 'Accent' },
  { token: '--color-4', value: '#D7D2C8', role: 'Border' },
  { token: '--color-5', value: '#DDDDDD', role: 'Surface' },
  { token: '--color-6', value: '#F5EDE1', role: 'Background' },
  { token: '--color-7', value: '#FFFFFF', role: 'Text light' },
  { token: '--color-page', value: '#FEF9EF', role: 'Page' },
  { token: '--color-ink', value: '#17181A', role: 'Dark sections' },
];

const TYPE = [
  { token: '--text-h1', name: 'Heading 1', face: 'heading' },
  { token: '--text-h2', name: 'Heading 2', face: 'heading' },
  { token: '--text-h3', name: 'Heading 3', face: 'heading' },
  { token: '--text-2xl', name: 'Accent italic', face: 'accent' },
  { token: '--text-lg', name: 'Subheading', face: 'body' },
  { token: '--text-base', name: 'Body text', face: 'body' },
  { token: '--text-sm', name: 'Label', face: 'body' },
  { token: '--text-xs', name: 'Caption', face: 'body' },
];

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Section id={id}>
      <Container>
        <div className={styles.block}>
          <h2 className={styles.title}>{title}</h2>
          <div className={styles.content}>{children}</div>
        </div>
      </Container>
    </Section>
  );
}

/** The template's style guide page, documenting the standard controls used across the site. */
export function StyleGuideView() {
  return (
    <>
      <PageHero variant="banner" media={media.weave} copy={{ title: 'Style', titleAccent: 'guide', body: 'The colours, type and controls used on every page.' }} />

      <Block id="colours" title="Colours">
        <ul role="list" className={styles.swatches}>
          {COLOURS.map((colour) => (
            <li key={colour.token} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${colour.token})` }} />
              <strong>{colour.role}</strong>
              <span>{colour.value}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="typography" title="Typography">
        <ul role="list" className={styles.type}>
          {TYPE.map((row) => (
            <li key={row.token} className={styles.typeRow}>
              <span className={styles.typeToken}>{row.token}</span>
              <span className={styles.sample} data-face={row.face} style={{ fontSize: `var(${row.token})` }}>
                {row.name}
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="shadows" title="Shadows">
        <div className={styles.shadow}>shadow-sm</div>
      </Block>

      <Block id="buttons" title="Buttons">
        <div className={styles.row}>
          <Button>Primary button</Button>
          <Button variant="outline">Outline button</Button>
          <Button disabled>Disabled button</Button>
          <Button loading>Loading button</Button>
        </div>
        <div className={styles.dark} data-tone="dark">
          <Button variant="light">Light button</Button>
        </div>
      </Block>

      <Block id="forms" title="Form controls">
        <ControlsDemo today={dateKey(new Date())} />
      </Block>

      <Block id="badges" title="Badges and disclosure">
        <div className={styles.row}>
          <Badge>Soft badge</Badge>
          <Badge variant="solid">Solid badge</Badge>
          <Badge variant="outline">Outline badge</Badge>
        </div>
        <Accordion
          name="style-guide"
          items={[
            { id: 'one', title: 'First item', body: 'Opening one item closes the other.' },
            { id: 'two', title: 'Second item', body: 'It works with a keyboard and without JavaScript.' },
          ]}
        />
      </Block>

      <Block id="states" title="Loading, empty and error">
        <LoadingState label="Loading example" />
        <EmptyState title="Nothing here yet" body="Shown when there is no content to list." />
        <ErrorState title="Something went wrong" body="Shown when content cannot be loaded." />
      </Block>

      <Block id="logo" title="Logo">
        <div className={styles.row}>
          <Logo name="Inspire Wellbeing" />
        </div>
        <p>This is a placeholder mark. The official Inspire Wellbeing logo has not been supplied.</p>
      </Block>
    </>
  );
}
