import Image from 'next/image';
import { Logo } from '@/components/common/Logo';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { TitleText } from '@/components/ui/SectionHeading';
import { Icon } from '@/components/ui/Icon';
import type { ChromeContent } from '@/services/content/content.service';
import { Container } from './Container';
import { NavLinkItem } from './NavLinkItem';
import styles from './Footer.module.css';

/** Dark photographic footer: closing call to action, columns and legal bar. */
export function Footer({ chrome }: { chrome: ChromeContent }) {
  const { site, footer } = chrome;
  const media = footer.cta.media;

  return (
    <footer className={styles.footer} data-tone="dark">
      {media && (
        <Image className={styles.media} src={media.src} alt="" fill sizes="100vw" unoptimized={media.src.endsWith('.svg')} />
      )}
      <div className={styles.shade} />
      <Container className={styles.content}>
        <Reveal className={styles.cta}>
          <h2 className={styles.ctaTitle}>
            <TitleText copy={footer.cta} />
          </h2>
          <Button href={footer.cta.primary.href} variant="light">
            {footer.cta.primary.label}
          </Button>
        </Reveal>

        <div className={styles.columns}>
          <div className={styles.column}>
            <Logo name={site.name} />
            <p className={styles.intro}>{footer.intro}</p>
            <h3 className={styles.title}>Open hours</h3>
            <dl className={styles.hours}>
              {footer.hours.map((group) => (
                <div key={group.id}>
                  <dt>{group.label}</dt>
                  {group.rows.map((row) => (
                    <dd key={row.days}>
                      {row.days}, {row.hours}
                    </dd>
                  ))}
                  {group.note && <dd>{group.note}</dd>}
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.navigation}>
            {footer.columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className={styles.column}>
                <h3 className={styles.title}>{column.title}</h3>
                <ul role="list">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <NavLinkItem link={link} className={styles.link}>
                        {link.label}
                      </NavLinkItem>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className={styles.column}>
            <Icon name="pin" size={28} />
            <h3 className={styles.title}>Find us</h3>
            <p>{site.region}</p>
            <h3 className={styles.title}>Social links</h3>
            <ul role="list" className={styles.slashed}>
              {footer.social.map((link) => (
                <li key={link.href}>
                  <NavLinkItem link={link} className={styles.link}>
                    {link.label}
                  </NavLinkItem>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} {site.name}. {footer.notice}
          </p>
          <ul role="list" className={styles.slashed}>
            {footer.legal.map((link) => (
              <li key={link.href}>
                <NavLinkItem link={link} className={styles.link}>
                  {link.label}
                </NavLinkItem>
              </li>
            ))}
          </ul>
          <p className={styles.credit}>
            Powered by{' '}
            <NavLinkItem link={footer.poweredBy} className={styles.link}>
              {footer.poweredBy.label}
            </NavLinkItem>
          </p>
        </div>
      </Container>
    </footer>
  );
}
