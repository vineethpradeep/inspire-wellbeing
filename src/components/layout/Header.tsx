'use client';

import { useEffect, useState } from 'react';
import { Logo } from '@/components/common/Logo';
import { Button } from '@/components/ui/Button';
import { MOTION } from '@/constants/motion';
import type { Link, NavEntry } from '@/types/content.types';
import { MobileNavigation } from './MobileNavigation';
import { Navigation } from './Navigation';
import styles from './Header.module.css';

/** Floating white bar that widens into a full-width bar once the page is scrolled. */
export function Header({ name, navigation, cta, social }: { name: string; navigation: NavEntry[]; cta: Link; social: Link[] }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > MOTION.headerSolidAfterPx);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <div className={styles.bar}>
        <div className={styles.inner}>
          <Logo name={name} />
          <div className={styles.desktop}>
            <Navigation entries={navigation} social={social} />
          </div>
          <div className={styles.actions}>
            <div className={styles.cta}>
              <Button href={cta.href}>{cta.label}</Button>
            </div>
            <MobileNavigation name={name} entries={navigation} cta={cta} social={social} />
          </div>
        </div>
      </div>
    </header>
  );
}
